import React, { useState, useEffect } from 'react';
import CityCard from '../components/CityCard';
import WeatherCharts from '../components/WeatherCharts';
import SummaryCards from '../components/SummaryCards';
import {
  SkeletonCityGrid,
  SkeletonSummaryCards,
  SkeletonCharts,
} from '../components/SkeletonLoader';
import { fetchAllCitiesWeather, transformDataForCharts } from '../services/weatherApi';
import { weatherData as sampleWeather, chartData as sampleCharts } from '../data/mockWeather';
import { RefreshCw, CloudSun, AlertCircle, Info } from 'lucide-react';

const WeatherDashboard = () => {
  const [weatherData, setWeatherData] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [usingSample, setUsingSample] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  const loadData = async (initial = false) => {
    try {
      if (initial) setLoading(true);
      else setRefreshing(true);
      setError(null);
      setUsingSample(false);

      const data = await fetchAllCitiesWeather();
      setWeatherData(data);
      setChartData(transformDataForCharts(data));
      setLastUpdated(new Date());
    } catch (err) {
      console.error(err);
      // Fallback to sample data
      setWeatherData(sampleWeather);
      setChartData(sampleCharts);
      setUsingSample(true);
      setLastUpdated(new Date());
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData(true);
    const id = setInterval(() => loadData(), 600_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>

      {/* ━━━ HEADER ━━━ */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #e2e8f0',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #2563eb, #4f46e5)', display: 'grid', placeItems: 'center' }}>
                <CloudSun style={{ width: 20, height: 20, color: 'white' }} />
              </div>
              <span style={{ fontSize: 18, fontWeight: 600, color: '#0f172a', letterSpacing: '-0.02em' }}>WeatherBase</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              {lastUpdated && (
                <span style={{ fontSize: 13, color: '#64748b', fontWeight: 500 }} className="hidden sm:block">
                  Updated {lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              )}
              <button
                onClick={() => loadData()}
                disabled={refreshing || loading}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  padding: '8px 18px', borderRadius: 10, fontSize: 13, fontWeight: 600,
                  background: '#2563eb', color: 'white', border: 'none', cursor: 'pointer',
                  opacity: (refreshing || loading) ? 0.5 : 1,
                  boxShadow: '0 2px 8px rgba(37,99,235,0.25)',
                  transition: 'all 0.2s',
                }}
              >
                <RefreshCw style={{ width: 15, height: 15 }} className={refreshing ? 'animate-spin' : ''} />
                {refreshing ? 'Syncing…' : 'Sync Data'}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ━━━ MAIN ━━━ */}
      <main style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px 60px' }}>

        {/* Title */}
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 700, color: '#0f172a', letterSpacing: '-0.03em', lineHeight: 1.2, marginBottom: 10 }}>
            Weather Comparison Dashboard
          </h1>
          <p style={{ fontSize: 16, color: '#64748b', lineHeight: 1.6, maxWidth: 520 }}>
            Real-time weather insights across major Indian cities
          </p>
        </div>

        {/* Sample Data Banner */}
        {usingSample && (
          <div
            className="animate-fade-in-up"
            style={{
              marginBottom: 24,
              padding: '14px 20px',
              borderRadius: 12,
              background: '#fffbeb',
              border: '1px solid #fde68a',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <Info style={{ width: 18, height: 18, color: '#d97706', flexShrink: 0 }} />
            <p style={{ fontSize: 14, color: '#92400e', flex: 1 }}>
              <strong>Showing sample data</strong> — Unable to reach the weather API. The data displayed below is for demonstration purposes only.
            </p>
            <button
              onClick={() => loadData(true)}
              style={{
                fontSize: 13, fontWeight: 600, padding: '6px 14px',
                borderRadius: 8, background: '#fef3c7', border: '1px solid #fde68a',
                color: '#92400e', cursor: 'pointer', whiteSpace: 'nowrap',
              }}
            >
              Try Again
            </button>
          </div>
        )}

        {loading ? (
          <>
            <SkeletonSummaryCards />
            <SkeletonCityGrid />
            <SkeletonCharts />
          </>
        ) : (
          <div style={{ opacity: refreshing ? 0.5 : 1, transition: 'opacity 0.3s' }}>

            {/* Highlights */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>Highlights</span>
              <div style={{ flex: 1, height: 1, background: '#e2e8f0' }} />
            </div>
            <SummaryCards data={weatherData} />

            {/* City Conditions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20, marginTop: 48 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>City Conditions</span>
              <div style={{ flex: 1, height: 1, background: '#e2e8f0' }} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" style={{ gap: 24 }}>
              {weatherData.map((city, i) => (
                <CityCard key={city.name} {...city} delay={i * 80} />
              ))}
            </div>

            {/* Analytics */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20, marginTop: 48 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>Analytics</span>
              <div style={{ flex: 1, height: 1, background: '#e2e8f0' }} />
            </div>
            <WeatherCharts data={chartData} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={{ maxWidth: 1200, margin: '0 auto', padding: 24, borderTop: '1px solid #e2e8f0', textAlign: 'center' }}>
        <p style={{ fontSize: 12, color: '#94a3b8' }}>Powered by OpenWeatherMap · React + Tailwind CSS + Recharts</p>
      </footer>
    </div>
  );
};

export default WeatherDashboard;