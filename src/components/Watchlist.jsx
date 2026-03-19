import React from 'react';

export default function Watchlist({ watchlist, quotes, selectedSym, onSelect }) {
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: '18px 20px' }}>
      <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14, fontFamily: 'var(--font-mono)' }}>
        Watchlist
      </div>
      {watchlist.map(({ sym, name }) => {
        const q = quotes[sym];
        const isActive = sym === selectedSym;
        const isUp = q && q.changePct >= 0;

        return (
          <div
            key={sym}
            onClick={() => onSelect(sym)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 0',
              borderBottom: '1px solid var(--border)',
              cursor: 'pointer',
              opacity: isActive ? 1 : 0.75,
              transition: 'opacity 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '1'}
            onMouseLeave={e => e.currentTarget.style.opacity = isActive ? '1' : '0.75'}
          >
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: isActive ? 'var(--text)' : 'var(--text)', fontFamily: 'var(--font-mono)' }}>
                {isActive && <span style={{ color: 'var(--green)', marginRight: 5 }}>›</span>}
                {sym}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>{name}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              {q ? (
                <>
                  <div style={{ fontSize: 13, fontFamily: 'var(--font-mono)', fontWeight: 500 }}>${q.price.toFixed(2)}</div>
                  <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: isUp ? 'var(--green)' : 'var(--red)', marginTop: 1 }}>
                    {isUp ? '+' : ''}{q.changePct?.toFixed(2)}%
                  </div>
                </>
              ) : (
                <div style={{ fontSize: 11, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>loading...</div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
