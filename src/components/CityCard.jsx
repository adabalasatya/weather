import React from 'react';
import {
  Sun, Cloud, CloudRain, CloudLightning, Haze,
  Droplets, Wind, Sunrise, MapPin
} from 'lucide-react';

const getWeatherIcon = (description = '') => {
  const c = description.toLowerCase();
  if (c.includes('rain') || c.includes('drizzle')) return <CloudRain style={{ width: 28, height: 28, color: '#3b82f6' }} />;
  if (c.includes('cloud') || c.includes('overcast')) return <Cloud style={{ width: 28, height: 28, color: '#64748b' }} />;
  if (c.includes('storm') || c.includes('thunder')) return <CloudLightning style={{ width: 28, height: 28, color: '#7c3aed' }} />;
  if (c.includes('haze') || c.includes('mist') || c.includes('fog') || c.includes('smoke')) return <Haze style={{ width: 28, height: 28, color: '#94a3b8' }} />;
  return <Sun style={{ width: 28, height: 28, color: '#f59e0b' }} />;
};

const CityCard = ({ name, temp, feelsLike, description, humidity, wind, sunrise, delay = 0 }) => {
  const isError = temp === null;

  return (
    <div
      className="card-hover animate-fade-in-up"
      style={{
        background: 'white',
        border: '1px solid #e2e8f0',
        borderRadius: 16,
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        animationDelay: `${delay}ms`,
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
          <MapPin style={{ width: 14, height: 14, color: '#94a3b8', flexShrink: 0 }} />
          <h3 style={{ fontSize: 18, fontWeight: 600, color: '#0f172a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</h3>
        </div>
        <div style={{ flexShrink: 0, padding: 10, borderRadius: 12, background: '#f1f5f9', marginLeft: 12 }}>
          {getWeatherIcon(description)}
        </div>
      </div>

      {isError ? (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ fontSize: 14, color: '#94a3b8', fontStyle: 'italic' }}>Data unavailable</p>
        </div>
      ) : (
        <>
          {/* Temperature */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
              <span style={{ fontSize: 48, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.04em', lineHeight: 1 }}>
                {Math.round(temp)}
              </span>
              <span style={{ fontSize: 18, fontWeight: 700, color: '#2563eb' }}>°C</span>
            </div>
            <p style={{ fontSize: 14, color: '#7c3aed', marginTop: 8, fontWeight: 500 }}>
              Feels like {Math.round(feelsLike)}°C
            </p>
            <p style={{ fontSize: 14, color: '#64748b', marginTop: 4, textTransform: 'capitalize' }}>
              {description}
            </p>
          </div>

          {/* Stats */}
          <div style={{ marginTop: 'auto', paddingTop: 16, borderTop: '1px solid #f1f5f9' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Droplets style={{ width: 16, height: 16, color: '#0891b2' }} />
                <span style={{ fontSize: 14, color: '#334155', fontWeight: 500 }}>{humidity}%</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Wind style={{ width: 16, height: 16, color: '#2563eb' }} />
                <span style={{ fontSize: 14, color: '#334155', fontWeight: 500 }}>{wind} km/h</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingTop: 12, borderTop: '1px solid #f1f5f9' }}>
              <Sunrise style={{ width: 14, height: 14, color: '#d97706' }} />
              <span style={{ fontSize: 12, color: '#94a3b8', fontWeight: 500 }}>
                Sunrise <span style={{ color: '#334155', marginLeft: 4 }}>{sunrise}</span>
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CityCard;
