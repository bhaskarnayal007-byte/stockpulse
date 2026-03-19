import React, { useState, useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement,
  LineElement, Filler, Tooltip,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip);

const RANGES = ['1W', '1M', '3M', 'All'];
const RANGE_DAYS = { '1W': 7, '1M': 30, '3M': 60, 'All': 9999 };

export default function PriceChart({ sym, name, data, loading }) {
  const [range, setRange] = useState('1M');

  const sliced = useMemo(() => {
    if (!data) return [];
    const days = RANGE_DAYS[range];
    return data.slice(-days);
  }, [data, range]);

  const prices = sliced.map(d => d.close);
  const labels = sliced.map(d => {
    const dt = new Date(d.date);
    return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  });

  const first = prices[0] || 0;
  const last = prices[prices.length - 1] || 0;
  const isUp = last >= first;
  const lineColor = isUp ? '#22c55e' : '#ef4444';
  const fillColor = isUp ? 'rgba(34,197,94,0.06)' : 'rgba(239,68,68,0.06)';
  const chg = (last - first).toFixed(2);
  const chgPct = first ? ((last - first) / first * 100).toFixed(2) : '0.00';

  const chartData = {
    labels,
    datasets: [{
      data: prices,
      borderColor: lineColor,
      backgroundColor: fillColor,
      fill: true,
      tension: 0.35,
      pointRadius: 0,
      pointHoverRadius: 5,
      pointHoverBackgroundColor: lineColor,
      borderWidth: 1.5,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#111113',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        titleColor: '#666',
        bodyColor: '#f0f0f0',
        bodyFont: { family: "'DM Mono', monospace", size: 13 },
        titleFont: { family: "'DM Mono', monospace", size: 11 },
        padding: 10,
        callbacks: { label: ctx => ' $' + ctx.parsed.y.toFixed(2) },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: {
          color: '#444',
          font: { family: "'DM Mono', monospace", size: 10 },
          maxTicksLimit: 6,
          autoSkip: true,
        },
      },
      y: {
        position: 'right',
        grid: { color: 'rgba(255,255,255,0.04)' },
        border: { display: false },
        ticks: {
          color: '#444',
          font: { family: "'DM Mono', monospace", size: 10 },
          callback: v => '$' + v.toFixed(0),
        },
      },
    },
  };

  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: '20px 22px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 18, flexWrap: 'wrap', gap: 10 }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text)' }}>{sym}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{name}</div>
          {!loading && prices.length > 0 && (
            <div style={{ marginTop: 6, display: 'flex', gap: 12, alignItems: 'baseline' }}>
              <span style={{ fontSize: 24, fontWeight: 600, fontFamily: 'var(--font-mono)' }}>${last.toFixed(2)}</span>
              <span style={{ fontSize: 13, fontFamily: 'var(--font-mono)', color: isUp ? 'var(--green)' : 'var(--red)' }}>
                {isUp ? '+' : ''}{chg} ({isUp ? '+' : ''}{chgPct}%)
              </span>
            </div>
          )}
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {RANGES.map(r => (
            <button
              key={r}
              onClick={() => setRange(r)}
              style={{
                fontSize: 12,
                padding: '4px 10px',
                border: '1px solid ' + (r === range ? 'rgba(255,255,255,0.2)' : 'var(--border)'),
                borderRadius: 6,
                cursor: 'pointer',
                background: r === range ? 'rgba(255,255,255,0.08)' : 'transparent',
                color: r === range ? 'var(--text)' : 'var(--text-muted)',
                fontFamily: 'var(--font-mono)',
                transition: 'all 0.15s',
              }}
            >{r}</button>
          ))}
        </div>
      </div>

      {loading ? (
        <div style={{ height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
          loading data...
        </div>
      ) : (
        <div style={{ position: 'relative', height: 260 }}>
          <Line data={chartData} options={options} />
        </div>
      )}
    </div>
  );
}
