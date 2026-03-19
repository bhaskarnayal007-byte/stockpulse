import React from 'react';

const NEWS = [
  { headline: 'Fed holds rates steady amid mixed inflation signals', src: 'Reuters', time: '2h ago', sent: 'neu', sym: 'SPY' },
  { headline: 'Apple Vision Pro sales exceed analyst forecasts in Q1', src: 'Bloomberg', time: '4h ago', sent: 'pos', sym: 'AAPL' },
  { headline: 'NVIDIA announces next-gen Blackwell Ultra GPU lineup', src: 'CNBC', time: '5h ago', sent: 'pos', sym: 'NVDA' },
  { headline: 'Tesla delivery miss sparks analyst downgrades', src: 'WSJ', time: '7h ago', sent: 'neg', sym: 'TSLA' },
  { headline: 'Microsoft Azure revenue grows 28% YoY in latest quarter', src: 'FT', time: '1d ago', sent: 'pos', sym: 'MSFT' },
  { headline: 'Alphabet beats Q4 estimates on strong Search and Cloud growth', src: 'CNBC', time: '1d ago', sent: 'pos', sym: 'GOOGL' },
];

const SENT_STYLES = {
  pos: { bg: 'rgba(34,197,94,0.1)', color: '#22c55e', label: 'Bullish' },
  neg: { bg: 'rgba(239,68,68,0.1)', color: '#ef4444', label: 'Bearish' },
  neu: { bg: 'rgba(255,255,255,0.06)', color: '#666', label: 'Neutral' },
};

export default function NewsFeed() {
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: '18px 20px' }}>
      <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14, fontFamily: 'var(--font-mono)' }}>
        Market News
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 0 }}>
        {NEWS.map((n, i) => {
          const st = SENT_STYLES[n.sent];
          return (
            <div
              key={i}
              style={{
                padding: '12px 0',
                borderBottom: '1px solid var(--border)',
                cursor: 'pointer',
                transition: 'opacity 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.4, marginBottom: 6 }}>{n.headline}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{n.src}</span>
                <span style={{ fontSize: 11, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>{n.time}</span>
                <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', padding: '2px 7px', borderRadius: 20, background: st.bg, color: st.color }}>
                  {st.label}
                </span>
                <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>{n.sym}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
