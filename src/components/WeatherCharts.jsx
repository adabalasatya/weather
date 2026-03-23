import React from 'react';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import ChartCard from './ChartCard';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 10, padding: 14, boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}>
      <p style={{ color: '#0f172a', fontWeight: 600, fontSize: 14, marginBottom: 8 }}>{label}</p>
      {payload.map((entry, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, marginBottom: 4 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: entry.color, display: 'inline-block' }} />
            <span style={{ fontSize: 12, color: '#64748b' }}>{entry.name}</span>
          </span>
          <span style={{ fontSize: 13, fontWeight: 600, color: '#0f172a' }}>
            {Math.round(entry.value)}{entry.name === 'Humidity' ? '%' : '°C'}
          </span>
        </div>
      ))}
    </div>
  );
};

const axisStyle = {
  stroke: '#cbd5e1',
  tick: { fill: '#94a3b8', fontSize: 12, fontWeight: 500 },
  tickLine: false,
  axisLine: false,
};

const WeatherCharts = ({ data = [] }) => {
  const valid = (data || []).filter((d) => d.temp !== null);
  if (!valid.length) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2" style={{ gap: 24 }}>

      <ChartCard title="Temperature Comparison" subtitle="Across major Indian cities" delay={80}>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={valid} margin={{ top: 12, right: 16, left: -16, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="name" {...axisStyle} dy={10} />
            <YAxis {...axisStyle} dx={-8} />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#e2e8f0' }} />
            <Line
              type="monotone" dataKey="temp" name="Temperature"
              stroke="#2563eb" strokeWidth={3}
              dot={{ fill: 'white', stroke: '#2563eb', strokeWidth: 2, r: 5 }}
              activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2, fill: '#2563eb' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Humidity Levels" subtitle="Relative humidity %" delay={160}>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={valid} margin={{ top: 12, right: 16, left: -16, bottom: 4 }} barSize={36}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="name" {...axisStyle} dy={10} />
            <YAxis {...axisStyle} dx={-8} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} />
            <Bar dataKey="humidity" name="Humidity" fill="#0891b2" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="lg:col-span-2">
        <ChartCard title="Feels Like vs Actual" subtitle="Perceived vs measured temperature" delay={240}>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={valid} margin={{ top: 12, right: 16, left: -16, bottom: 4 }}>
              <defs>
                <linearGradient id="gTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gFeels" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#7c3aed" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="name" {...axisStyle} dy={10} />
              <YAxis {...axisStyle} dx={-8} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="temp" name="Actual" stroke="#2563eb" fill="url(#gTemp)" strokeWidth={3} />
              <Area type="monotone" dataKey="feelsLike" name="Feels Like" stroke="#7c3aed" fill="url(#gFeels)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
};

export default WeatherCharts;
