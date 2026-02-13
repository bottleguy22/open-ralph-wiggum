# Oil Data Pipeline

This project implements a complete oil data pipeline with a React frontend consuming data from a secure Node.js backend.

## Architecture

### Backend (Port 3001)
- **Node.js + Express** server with CORS support
- **Environment variables** for secure API key storage
- **TradingEconomics API integration** for live oil data
- **Alpha Vantage API integration** for company overview data
- **Data normalization** into a unified format
- **Scheduled updates** every 60 seconds
- **Caching** with fallback to mock data

### Frontend (Port 5173)
- **Vite + React** with TypeScript
- **Real-time data** from backend endpoint
- **Error handling** with offline fallback
- **Automatic refresh** every 30 seconds
- **Interactive world map** using react-simple-maps

## Security Features

✅ API keys stored in environment variables (never committed)
✅ CORS enabled for development
✅ Server-side API calls (no frontend API exposure)
✅ Error handling with graceful fallbacks
✅ Input validation and sanitization

## Quick Start

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env
    # Edit .env with your TradingEconomics and Alpha Vantage API keys
   ```

4. Start backend server:
   ```bash
   bun run start
   ```

### Frontend Setup

1. Navigate to src directory:
   ```bash
   cd src
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Create environment file:
   ```bash
   cp ../.env.example .env
   # Adjust VITE_API_URL if needed
   ```

4. Start frontend server:
   ```bash
   bun run dev
   ```

## API Endpoints

- `GET /api/oil-data` - Returns normalized oil data for all countries
- `GET /health` - Health check endpoint

## Data Flow

1. **Scheduled updates** (every 60s) fetch data from TradingEconomics
2. **Data normalization** converts API responses to consistent format
3. **Caching** stores results locally for fast access
4. **Frontend polls** (every 30s) the backend for fresh data
5. **Error handling** provides fallback data when API fails

## Development Notes

- The backend automatically falls back to mock data if no valid API key is provided
- Frontend shows connection status and handles offline scenarios gracefully
- Both servers support hot reload during development
- API keys are properly secured through environment variables

## Production Deployment

1. Set up proper environment variables in production
2. Configure reverse proxy (nginx) for production
3. Set up monitoring for API health
4. Configure proper CORS settings for production domain
5. Enable HTTPS and security headers

## Testing

Run the complete pipeline test:
```bash
./test-pipeline.sh
```

This will start both servers and verify all endpoints are working correctly.