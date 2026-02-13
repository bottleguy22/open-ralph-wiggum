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

STEP PLAN
Step 1 – Backend setup
- Initialize a simple Node server
- Add environment variable support

Step 2 – API integration
- Integrate TradingEconomics API using an API key
- Fetch crude oil, production, and reserves data

Step 3 – Data normalization
DATA DETAILS
- Use Alpha Vantage OVERVIEW endpoint
- Fetch data for oil-related companies (e.g. XOM, CVX, BP, SHEL, PTR)
- Normalize the response into a clean internal format:
  {
    symbol,
    companyName,
    marketCap,
    description,
    sector,
    industry,
    lastUpdated
  }
- When clicking the map, it must show the informations about that country (data)
UPDATE STRATEGY
- Implement a scheduled job that refreshes data every 12 hours
- Do not re-fetch data on every frontend request
- If cache exists and is fresh, serve cached data

FRONTEND INTEGRATION
- Expose a REST endpoint like /api/oil-data
- Frontend consumes this endpoint
- Handle loading and error states gracefully

SECURITY
- Provide a .env.example file
- Actual API key must be read from process.env
- Do not commit secrets

WORK STYLE
- Work incrementally
- Do not break existing frontend
- Keep code readable and commented