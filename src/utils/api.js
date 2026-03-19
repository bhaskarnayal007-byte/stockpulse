const BASE = 'https://www.alphavantage.co/query';
const KEY = process.env.REACT_APP_ALPHA_VANTAGE_KEY;

// Demo data fallback when API key not set or rate limited
const DEMO_BASES = { AAPL: 189, MSFT: 415, GOOGL: 175, NVDA: 890, TSLA: 172, AMZN: 185 };

function genDemoSeries(base, len, vol = 0.018) {
  const arr = [base];
  for (let i = 1; i < len; i++) {
    arr.push(parseFloat((arr[i - 1] * (1 + (Math.random() - 0.48) * vol)).toFixed(2)));
  }
  return arr;
}

function genDemoLabels(len) {
  const labels = [];
  const now = new Date();
  for (let i = len - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    labels.push(d.toISOString().slice(0, 10));
  }
  return labels;
}

export function getDemoData(sym, days = 30) {
  const base = DEMO_BASES[sym] || 100;
  const prices = genDemoSeries(base, days);
  const labels = genDemoLabels(days);
  return labels.map((date, i) => ({ date, close: prices[i] }));
}

export async function fetchDailyPrices(sym) {
  if (!KEY || KEY === 'your_api_key_here') {
    return { data: getDemoData(sym, 60), isDemo: true };
  }
  try {
    const url = `${BASE}?function=TIME_SERIES_DAILY&symbol=${sym}&outputsize=compact&apikey=${KEY}`;
    const res = await fetch(url);
    const json = await res.json();
    const series = json['Time Series (Daily)'];
    if (!series) throw new Error('No data');
    const data = Object.entries(series)
      .slice(0, 60)
      .reverse()
      .map(([date, val]) => ({ date, close: parseFloat(val['4. close']) }));
    return { data, isDemo: false };
  } catch {
    return { data: getDemoData(sym, 60), isDemo: true };
  }
}

export async function fetchQuote(sym) {
  if (!KEY || KEY === 'your_api_key_here') {
    const base = DEMO_BASES[sym] || 100;
    const price = parseFloat((base * (0.97 + Math.random() * 0.06)).toFixed(2));
    const prev = parseFloat((price * (0.98 + Math.random() * 0.04)).toFixed(2));
    return { price, prev, change: parseFloat((price - prev).toFixed(2)), changePct: parseFloat(((price - prev) / prev * 100).toFixed(2)), isDemo: true };
  }
  try {
    const url = `${BASE}?function=GLOBAL_QUOTE&symbol=${sym}&apikey=${KEY}`;
    const res = await fetch(url);
    const json = await res.json();
    const q = json['Global Quote'];
    if (!q || !q['05. price']) throw new Error('No quote');
    return {
      price: parseFloat(q['05. price']),
      prev: parseFloat(q['08. previous close']),
      change: parseFloat(q['09. change']),
      changePct: parseFloat(q['10. change percent']),
      isDemo: false,
    };
  } catch {
    const base = DEMO_BASES[sym] || 100;
    const price = parseFloat((base * (0.97 + Math.random() * 0.06)).toFixed(2));
    const prev = parseFloat((price * (0.99 + Math.random() * 0.02)).toFixed(2));
    return { price, prev, change: parseFloat((price - prev).toFixed(2)), changePct: parseFloat(((price - prev) / prev * 100).toFixed(2)), isDemo: true };
  }
}
