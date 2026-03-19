import React from 'react';

export default function Portfolio({ holdings, totalValue, totalPnl }) {
  const isUp = totalPnl >= 0;

  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: '18px 20px' }}>
      <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14, fontFamily: 'var(--font-mono)' }}>
        Portfolio
      </div>

      {holdings.map(h => {
        const pnlUp = h.pnl >= 0;
        return (
          <div
            key={h.sym}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: '1px solid var(--border)' }}
          >
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, fontFamily: 'var(--font-mono)' }}>{h.sym}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>{h.shares} shares @ ${h.avgCost}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 13, fontFamily: 'var(--font-mono)', fontWeight: 500 }}>${h.value.toFixed(2)}</div>
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: pnlUp ? 'var(--green)' : 'var(--red)', marginTop: 1 }}>
                {pnlUp ? '+' : ''}${h.pnl.toFixed(2)} ({pnlUp ? '+' : ''}{h.pnlPct}%)
              </div>
            </div>
          </div>
        );
      })}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, paddingTop: 10, borderTop: '1px solid var(--border-strong)' }}>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Total value</div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 15, fontWeight: 600, fontFamily: 'var(--font-mono)' }}>${totalValue.toFixed(2)}</div>
          <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: isUp ? 'var(--green)' : 'var(--red)' }}>
            {isUp ? '+' : ''}${totalPnl.toFixed(2)} total P&L
          </div>
        </div>
      </div>
    </div>
  );
}
