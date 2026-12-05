import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingKrishiChat from './components/FloatingKrishiChat';
import { LanguageProvider } from './utils/LanguageContext';

const HomePage = lazy(() => import('./pages/HomePage'));
const ResultsPage = lazy(() => import('./pages/ResultsPage'));
const AskAiPage = lazy(() => import('./pages/AskAiPage'));
const TechniquesPage = lazy(() => import('./pages/TechniquesPage'));
const TechniqueDetailPage = lazy(() => import('./pages/TechniqueDetailPage'));
const CalculatorPage = lazy(() => import('./pages/CalculatorPage'));
const SavedPlansPage = lazy(() => import('./pages/SavedPlansPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));

function PageSkeleton() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-4" aria-busy="true" aria-label="Loading page">
      <div className="h-8 w-64 bg-gray-200 rounded-xl animate-pulse" />
      <div className="h-4 w-96 max-w-full bg-gray-200 rounded-lg animate-pulse" />
      <div className="h-48 w-full bg-gray-100 rounded-2xl border border-gray-200 animate-pulse" />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-[#F3FAF5] text-[#1F2937]">
          <Navbar />
          <main id="main-content" className="flex-1">
            <Suspense fallback={<PageSkeleton />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/planner" element={<AskAiPage />} />
                <Route path="/results" element={<ResultsPage />} />
                <Route path="/ask-ai" element={<AskAiPage />} />
                <Route path="/techniques" element={<TechniquesPage />} />
                <Route path="/techniques/:id" element={<TechniqueDetailPage />} />
                <Route path="/calculator" element={<CalculatorPage />} />
                <Route path="/saved-plans" element={<SavedPlansPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <FloatingKrishiChat />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
