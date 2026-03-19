# StockPulse — Stock Market Dashboard

A React stock market dashboard built with Alpha Vantage API.

## Features
- Real-time stock quotes (Watchlist)
- Interactive price chart with 1W / 1M / 3M / All ranges
- Portfolio tracker with P&L calculations
- Market news feed with sentiment tags
- Automatic demo mode fallback when API is unavailable

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Add your API key
Get a free key at: https://www.alphavantage.co/support/#api-key

Create a `.env` file in the root:
```
REACT_APP_ALPHA_VANTAGE_KEY=your_key_here
```

### 3. Run the app
```bash
npm start
```
Opens at http://localhost:3000

## Project Structure
```
src/
  components/
    MetricCard.jsx     # Summary stat cards
    PriceChart.jsx     # Chart.js line chart
    Watchlist.jsx      # Stock watchlist
    Portfolio.jsx      # Holdings + P&L
    NewsFeed.jsx       # Market news
  hooks/
    useStockData.js    # All data fetching logic
  utils/
    api.js             # Alpha Vantage API calls
  App.jsx              # Root layout
  index.css            # Global styles
```

## Notes
- Free Alpha Vantage tier: 25 requests/day, 5/minute
- The app staggers requests to avoid rate limiting
- Falls back to demo data automatically if API is unavailable

## Tech Stack
- React 18
- Chart.js + react-chartjs-2
- Alpha Vantage API (free tier)
