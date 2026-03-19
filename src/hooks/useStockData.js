import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchDailyPrices, fetchQuote } from '../utils/api';

const WATCHLIST = [
  { sym: 'AAPL', name: 'Apple Inc.' },
  { sym: 'MSFT', name: 'Microsoft' },
  { sym: 'GOOGL', name: 'Alphabet' },
  { sym: 'NVDA', name: 'NVIDIA' },
  { sym: 'TSLA', name: 'Tesla' },
  { sym: 'AMZN', name: 'Amazon' },
];

const PORTFOLIO = [
  { sym: 'AAPL', shares: 10, avgCost: 170 },
  { sym: 'MSFT', shares: 5, avgCost: 380 },
  { sym: 'NVDA', shares: 3, avgCost: 750 },
];

export default function useStockData() {
  const [selectedSym, setSelectedSym] = useState('AAPL');
  const [quotes, setQuotes] = useState({});
  const [chartData, setChartData] = useState(null);
  const [loadingChart, setLoadingChart] = useState(false);
  const [isDemo, setIsDemo] = useState(true);
  const cache = useRef({});

  // Fetch quotes for all watchlist symbols
  const loadQuotes = useCallback(async () => {
    const results = {};
    // Stagger requests to avoid rate limiting (free tier = 5 calls/min)
    for (let i = 0; i < WATCHLIST.length; i++) {
      const { sym } = WATCHLIST[i];
      if (i > 0) await new Promise(r => setTimeout(r, 300));
      const q = await fetchQuote(sym);
      results[sym] = q;
      if (!q.isDemo) setIsDemo(false);
    }
    setQuotes(results);
  }, []);

  // Fetch price history for a symbol
  const loadChart = useCallback(async (sym) => {
    if (cache.current[sym]) {
      setChartData(cache.current[sym]);
      return;
    }
    setLoadingChart(true);
    const { data, isDemo: demo } = await fetchDailyPrices(sym);
    cache.current[sym] = data;
    setChartData(data);
    if (!demo) setIsDemo(false);
    setLoadingChart(false);
  }, []);

  useEffect(() => { loadQuotes(); }, [loadQuotes]);
  useEffect(() => { loadChart(selectedSym); }, [selectedSym, loadChart]);

  // Portfolio computed values
  const portfolio = PORTFOLIO.map(h => {
    const q = quotes[h.sym];
    const price = q ? q.price : h.avgCost;
    const value = price * h.shares;
    const cost = h.avgCost * h.shares;
    const pnl = value - cost;
    const pnlPct = ((pnl / cost) * 100).toFixed(2);
    const dayChg = q ? q.change * h.shares : 0;
    return { ...h, price, value, pnl, pnlPct, dayChg };
  });

  const totalValue = portfolio.reduce((s, h) => s + h.value, 0);
  const totalPnl = portfolio.reduce((s, h) => s + h.pnl, 0);
  const totalDayChg = portfolio.reduce((s, h) => s + h.dayChg, 0);

  // Top gainer/loser from watchlist
  const quotedList = WATCHLIST.map(t => ({ ...t, q: quotes[t.sym] })).filter(t => t.q);
  const topGainer = quotedList.sort((a, b) => (b.q.changePct || 0) - (a.q.changePct || 0))[0];
  const topLoser = [...quotedList].sort((a, b) => (a.q.changePct || 0) - (b.q.changePct || 0))[0];

  return {
    watchlist: WATCHLIST,
    quotes,
    chartData,
    loadingChart,
    isDemo,
    selectedSym,
    setSelectedSym,
    portfolio,
    totalValue,
    totalPnl,
    totalDayChg,
    topGainer,
    topLoser,
  };
}
