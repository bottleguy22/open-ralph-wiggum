ROLE
You are a senior full-stack engineer.

CONTEXT
This project currently is a Vite + React frontend that displays an interactive world map.

GOAL
Add an automated data pipeline for oil-related data using official public APIs.

IMPORTANT CONSTRAINTS
- Do NOT scrape websites
- Use official APIs only
- API keys must never be exposed to the frontend
- Data fetching must be server-side

ARCHITECTURE
- Create a small Node.js backend
- Backend fetches data from external APIs (e.g. TradingEconomics)
- Normalize data into a unified format
- Cache results locally (JSON or in-memory)
- Expose a REST endpoint for the frontend

UPDATE STRATEGY
- Implement a scheduled update (e.g. every 30 or 60 seconds)
- Frontend reads only from backend endpoint

STEP PLAN
Step 1 – Backend setup
- Initialize a simple Node server
- Add environment variable support

Step 2 – API integration
- Integrate TradingEconomics API using an API key
- Fetch crude oil, production, and reserves data

Step 3 – Data normalization
- Convert external API responses into a clean internal format

Step 4 – Frontend integration
- Replace static mock data with backend endpoint
- Handle loading and error states gracefully

SECURITY
- API keys must be stored in environment variables
- Never commit secrets

OUTPUT
A working frontend consuming live oil data from a secure backend.

DATA INTEGRATION
- Use Alpha Vantage official API
- Fetch company overview data (market cap, description)
- Implement server-side caching to respect rate limits
- Never expose API keys to frontend
- Store keys in environment variables

UPDATE STRATEGY
- Refresh data at most once every 12 hours