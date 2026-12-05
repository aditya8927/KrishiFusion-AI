import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { validateFarmerInput } from './validation.js';
import { getWeatherContext } from './weatherService.js';
import { generateGeminiRecommendations, chatWithKrishiAI } from './geminiService.js';
import { generateRuleBasedRecommendation } from './fallbackEngine.js';

dotenv.config({ override: true });

const app = express();

app.set('trust proxy', 1);
app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);

const allowedOrigin = process.env.ALLOWED_ORIGIN;
app.use(
  cors({
    origin: allowedOrigin ? allowedOrigin.split(',').map((s) => s.trim()) : true,
    methods: ['GET', 'POST'],
  })
);
app.use(express.json({ limit: '100kb' }));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many requests from this device. Please wait a few minutes and try again.',
  },
});

const aiLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'AI request limit reached temporarily. Please wait a few minutes or use your saved plans.',
  },
});

app.use('/api', apiLimiter);

app.get('/api/health', (_req, res) => {
  const hasGeminiKey = Boolean(
    process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here'
  );
  res.json({
    ok: true,
    service: 'KrishiFusion AI API',
    geminiConfigured: hasGeminiKey,
    model: process.env.GEMINI_MODEL || 'gemini-3.8-flash',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/weather', async (req, res) => {
  const { district, lat, lon } = req.query;
  const weather = await getWeatherContext({ district, lat, lon });
  res.json(weather);
});

app.post('/api/recommend', aiLimiter, async (req, res) => {
  const validation = validateFarmerInput(req.body);
  if (!validation.valid) {
    return res.status(400).json({
      error: 'Please check your farm details.',
      details: validation.errors,
    });
  }

  const farmer = validation.data;
  const weather = await getWeatherContext({
    district: farmer.district,
    lat: farmer.lat,
    lon: farmer.lon,
  });

  try {
    const aiPlan = await generateGeminiRecommendations(farmer, weather);
    return res.json({
      ...aiPlan,
      normalizedInput: farmer,
      weather,
      generatedAt: new Date().toISOString(),
    });
  } catch (err) {
    const isMissingKey = err.message === 'GEMINI_API_KEY_MISSING';
    const userReason = isMissingKey
      ? 'Gemini API key is not configured on the server.'
      : `Live Gemini AI could not complete the request (${err.message}).`;

    const fallbackPlan = generateRuleBasedRecommendation(farmer, weather, userReason);
    return res.status(200).json({
      ...fallbackPlan,
      normalizedInput: farmer,
      weather,
      generatedAt: new Date().toISOString(),
    });
  }
});

app.post('/api/chat', aiLimiter, async (req, res) => {
  const { message, history, language, farmerProfile, planSummary, selectedRecommendation } = req.body || {};
  if (!message || typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ error: 'Please enter a question for Ask Krishi AI.' });
  }

  try {
    const result = await chatWithKrishiAI({
      message,
      history,
      language,
      farmerProfile,
      planSummary,
      selectedRecommendation,
    });
    return res.json(result);
  } catch (err) {
    const isMissingKey = err.message === 'GEMINI_API_KEY_MISSING';
    return res.status(503).json({
      error: isMissingKey
        ? 'Ask Krishi AI requires a valid GEMINI_API_KEY configured on the server.'
        : 'Ask Krishi AI is temporarily unavailable. Please review the risk & steps cards or try again shortly.',
      isAiGenerated: false,
    });
  }
});

app.use('/api/*', (_req, res) => {
  res.status(404).json({ error: 'API route not found.' });
});

export default app;
