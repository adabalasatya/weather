import React from 'react';

const Bone = ({ style = {} }) => (
  <div className="animate-shimmer" style={{ borderRadius: 8, ...style }} />
);

export const SkeletonSummaryCards = () => (
  <div className="grid grid-cols-1 sm:grid-cols-3" style={{ gap: 20, marginBottom: 48 }}>
    {[1, 2, 3].map((i) => (
      <div key={i} style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 16, padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 16, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <Bone style={{ width: 48, height: 48, borderRadius: 14, flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          <Bone style={{ height: 12, width: 96, marginBottom: 8 }} />
          <Bone style={{ height: 24, width: 128 }} />
        </div>
      </div>
    ))}
  </div>
);

export const SkeletonCityGrid = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" style={{ gap: 24, marginBottom: 48 }}>
    {[1, 2, 3, 4, 5].map((i) => (
      <div key={i} style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 16, padding: 24, display: 'flex', flexDirection: 'column', height: 300, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
          <Bone style={{ height: 22, width: 100 }} />
          <Bone style={{ height: 48, width: 48, borderRadius: 12 }} />
        </div>
        <Bone style={{ height: 48, width: 80, marginBottom: 8 }} />
        <Bone style={{ height: 14, width: 140, marginBottom: 8 }} />
        <Bone style={{ height: 14, width: 100 }} />
        <div style={{ marginTop: 'auto', borderTop: '1px solid #f1f5f9', paddingTop: 16, display: 'flex', justifyContent: 'space-between' }}>
          <Bone style={{ height: 16, width: 64 }} />
          <Bone style={{ height: 16, width: 80 }} />
        </div>
      </div>
    ))}
  </div>
);

export const SkeletonCharts = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2" style={{ gap: 24 }}>
    {[1, 2].map((i) => (
      <div key={i} style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 16, padding: 24, height: 380, display: 'flex', flexDirection: 'column', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <Bone style={{ height: 20, width: 180, marginBottom: 8 }} />
        <Bone style={{ height: 14, width: 220, marginBottom: 24 }} />
        <Bone style={{ flex: 1, width: '100%', borderRadius: 12 }} />
      </div>
    ))}
    <div className="lg:col-span-2" style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 16, padding: 24, height: 400, display: 'flex', flexDirection: 'column', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
      <Bone style={{ height: 20, width: 180, marginBottom: 8 }} />
      <Bone style={{ height: 14, width: 220, marginBottom: 24 }} />
      <Bone style={{ flex: 1, width: '100%', borderRadius: 12 }} />
    </div>
  </div>
);
