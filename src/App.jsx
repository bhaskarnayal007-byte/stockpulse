import React from 'react';
import useStockData from './hooks/useStockData';
import MetricCard from './components/MetricCard';
import PriceChart from './components/PriceChart';
import Watchlist from './components/Watchlist';
import Portfolio from './components/Portfolio';
import NewsFeed from './components/NewsFeed';

export default function App() {
  const {
    watchlist, quotes, chartData, loadingChart, isDemo,
    selectedSym, setSelectedSym,
    portfolio, totalValue, totalPnl, totalDayChg,
    topGainer, topLoser,
  } = useStockData();

  const selectedStock = watchlist.find(t => t.sym === selectedSym);
  const selectedQuote = quotes[selectedSym];
  const dayChgUp = totalDayChg >= 0;
  const pnlUp = totalPnl >= 0;

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 20px' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.5px' }}>StockPulse</span>
          <span style={{
            fontSize: 10,
            fontFamily: 'var(--font-mono)',
            padding: '3px 8px',
            borderRadius: 20,
            background: isDemo ? 'rgba(186,117,23,0.12)' : 'rgba(34,197,94,0.1)',
            color: isDemo ? '#BA7517' : '#22c55e',
            border: `1px solid ${isDemo ? 'rgba(186,117,23,0.2)' : 'rgba(34,197,94,0.2)'}`,
          }}>
            {isDemo ? 'demo data' : 'live data'}
          </span>
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
          {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
        </div>
      </div>

      {/* Metric cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10, marginBottom: 20 }}>
        <MetricCard
          label="Portfolio value"
          value={'$' + totalValue.toFixed(2)}
          sub={(dayChgUp ? '+' : '') + '$' + totalDayChg.toFixed(2) + ' today'}
          subColor={dayChgUp ? 'var(--green)' : 'var(--red)'}
        />
        <MetricCard
          label="Total P&L"
          value={(pnlUp ? '+' : '') + '$' + totalPnl.toFixed(2)}
          sub={pnlUp ? 'Unrealised gain' : 'Unrealised loss'}
          subColor={pnlUp ? 'var(--green)' : 'var(--red)'}
        />
        <MetricCard
          label="Top gainer"
          value={topGainer?.sym || '—'}
          sub={topGainer ? '+' + topGainer.q.changePct?.toFixed(2) + '%' : ''}
          subColor="var(--green)"
        />
        <MetricCard
          label="Top loser"
          value={topLoser?.sym || '—'}
          sub={topLoser ? topLoser.q.changePct?.toFixed(2) + '%' : ''}
          subColor="var(--red)"
        />
      </div>

      {/* Main grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 14, marginBottom: 14 }}>
        <PriceChart
          sym={selectedSym}
          name={selectedStock?.name}
          data={chartData}
          loading={loadingChart}
          quote={selectedQuote}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Watchlist
            watchlist={watchlist}
            quotes={quotes}
            selectedSym={selectedSym}
            onSelect={setSelectedSym}
          />
          <Portfolio
            holdings={portfolio}
            totalValue={totalValue}
            totalPnl={totalPnl}
          />
        </div>
      </div>

      {/* News feed */}
      <NewsFeed />

      {/* Footer */}
      <div style={{ marginTop: 24, textAlign: 'center', fontSize: 11, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
        Data provided by Alpha Vantage · Built with React
      </div>
    </div>
  );
}
