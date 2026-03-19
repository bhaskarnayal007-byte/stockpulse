import React from 'react';

const s = {
  card: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 10,
    padding: '16px 18px',
  },
  label: {
    fontSize: 11,
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    marginBottom: 6,
    fontFamily: 'var(--font-mono)',
  },
  value: {
    fontSize: 22,
    fontWeight: 600,
    color: 'var(--text)',
    lineHeight: 1.2,
    fontFamily: 'var(--font-mono)',
  },
  sub: {
    fontSize: 12,
    marginTop: 4,
    fontFamily: 'var(--font-mono)',
  },
};

export default function MetricCard({ label, value, sub, subColor }) {
  return (
    <div style={s.card}>
      <div style={s.label}>{label}</div>
      <div style={s.value}>{value}</div>
      {sub && <div style={{ ...s.sub, color: subColor || 'var(--text-muted)' }}>{sub}</div>}
    </div>
  );
}
