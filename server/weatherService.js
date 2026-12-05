import { findDistrict } from '../shared/biharDistricts.js';

const WMO_CODES = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Foggy',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  71: 'Slight snow',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with hail',
  99: 'Heavy thunderstorm with hail',
};

/**
 * Fetches current weather and 7-day forecast from Open-Meteo (free, no key needed).
 * Never throws: returns { available: false, reason } if network/API fails.
 */
export async function getWeatherContext({ district, lat, lon }) {
  let resolvedLat = Number(lat);
  let resolvedLon = Number(lon);
  let locationSource = 'gps';

  if (!Number.isFinite(resolvedLat) || !Number.isFinite(resolvedLon)) {
    const matched = findDistrict(district);
    if (!matched) {
      return {
        available: false,
        reason: 'Location coordinates unavailable for weather lookup.',
        fetchedAt: null,
      };
    }
    resolvedLat = matched.lat;
    resolvedLon = matched.lon;
    locationSource = `district_hq:${matched.name}`;
  }

  const url = new URL('https://api.open-meteo.com/v1/forecast');
  url.searchParams.set('latitude', String(resolvedLat));
  url.searchParams.set('longitude', String(resolvedLon));
  url.searchParams.set('current', 'temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m');
  url.searchParams.set('daily', 'temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,weather_code');
  url.searchParams.set('timezone', 'Asia/Kolkata');
  url.searchParams.set('forecast_days', '7');

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch(url.toString(), { signal: controller.signal });
    if (!res.ok) {
      return {
        available: false,
        reason: `Open-Meteo returned HTTP ${res.status}`,
        fetchedAt: null,
      };
    }

    const data = await res.json();
    const current = data.current || {};
    const daily = data.daily || {};
    const precipList = Array.isArray(daily.precipitation_sum) ? daily.precipitation_sum : [];
    const total7DayRainMm = precipList.reduce((acc, v) => acc + (Number(v) || 0), 0);
    const maxTemps = Array.isArray(daily.temperature_2m_max) ? daily.temperature_2m_max : [];
    const minTemps = Array.isArray(daily.temperature_2m_min) ? daily.temperature_2m_min : [];

    const avgMaxTemp = maxTemps.length
      ? Number((maxTemps.reduce((a, b) => a + b, 0) / maxTemps.length).toFixed(1))
      : null;
    const avgMinTemp = minTemps.length
      ? Number((minTemps.reduce((a, b) => a + b, 0) / minTemps.length).toFixed(1))
      : null;

    const code = Number(current.weather_code);
    const condition = WMO_CODES[code] || 'Variable sky';

    let outlook = 'Mild dry conditions expected over the next 7 days.';
    if (total7DayRainMm >= 60) {
      outlook = `Heavy 7-day rainfall expected (${total7DayRainMm.toFixed(1)} mm). Watch field drainage and bund stability.`;
    } else if (total7DayRainMm >= 15) {
      outlook = `Moderate rainfall forecast over next 7 days (${total7DayRainMm.toFixed(1)} mm total). Plan sowing and fertilizer timing carefully.`;
    } else if (total7DayRainMm > 0) {
      outlook = `Light showers possible over next 7 days (${total7DayRainMm.toFixed(1)} mm total).`;
    }

    return {
      available: true,
      locationSource,
      latitude: resolvedLat,
      longitude: resolvedLon,
      currentTemperatureC: current.temperature_2m ?? null,
      humidityPercent: current.relative_humidity_2m ?? null,
      windSpeedKmh: current.wind_speed_10m ?? null,
      currentPrecipitationMm: current.precipitation ?? 0,
      condition,
      forecast7DayRainMm: Number(total7DayRainMm.toFixed(1)),
      avgMaxTempC: avgMaxTemp,
      avgMinTempC: avgMinTemp,
      outlook,
      dailyForecast: (daily.time || []).map((date, idx) => ({
        date,
        maxTempC: maxTemps[idx] ?? null,
        minTempC: minTemps[idx] ?? null,
        rainMm: precipList[idx] ?? 0,
        rainChancePercent: daily.precipitation_probability_max?.[idx] ?? null,
        condition: WMO_CODES[Number(daily.weather_code?.[idx])] || 'Clear/Variable',
      })),
      fetchedAt: new Date().toISOString(),
      note: 'Short-term 7-day forecast only; seasonal climate depends on Bihar monsoon/winter norms.',
    };
  } catch (err) {
    return {
      available: false,
      reason: err.name === 'AbortError' ? 'Weather API request timed out' : 'Weather service temporarily unreachable',
      fetchedAt: null,
    };
  } finally {
    clearTimeout(timeout);
  }
}
