import fetch from 'node-fetch';
import { normalizeOilData } from './dataNormalizer';
import { fetchCompanyOverview } from './alphaVantageService';
import type { HeadersInit } from 'node-fetch';

interface OilDataResponse {
  country: string;
  company?: string;
  production?: number;
  reserves?: number;
  marketCap?: number;
  price?: number;
}

let cachedData: Record<string, any> = {};
let lastUpdate: Date | null = null;

export async function fetchOilData(): Promise<Record<string, any>> {
  try {
    const apiKey = process.env.TRADING_ECONOMICS_API_KEY;
    
    if (!apiKey || apiKey === 'your_api_key_here') {
      console.warn('TradingEconomics API key not configured, returning mock data');
      return getMockData();
    }

    const headers = {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    };

    const [crudeOilData, productionData] = await Promise.all([
      fetchCrudeOilData(headers),
      fetchProductionData(headers)
    ]);

    const normalizedData = await normalizeOilData(crudeOilData, productionData);
    
    cachedData = normalizedData;
    lastUpdate = new Date();
    
    return normalizedData;
  } catch (error) {
    console.error('Error fetching oil data:', error);
    
    if (cachedData && lastUpdate && (Date.now() - lastUpdate.getTime()) < 3600000) {
      console.log('Returning cached data due to fetch error');
      return cachedData;
    }
    
    return getMockData();
  }
}

async function fetchCrudeOilData(headers: HeadersInit): Promise<any[]> {
  const response = await fetch('https://api.tradingeconomics.com/commodities', {
    headers
  });
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  const data = await response.json() as any[];
  return data.filter((item: any) => 
    item.Symbol && item.Symbol.toLowerCase().includes('crude')
  );
}

async function fetchProductionData(headers: HeadersInit): Promise<any[]> {
  const response = await fetch('https://api.tradingeconomics.com/country/commodity', {
    headers
  });
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  const data = await response.json();
  return Array.isArray(data) ? data : [];
}

function getMockData(): Record<string, any> {
  return {
    "United States": {
      company: "ExxonMobil",
      production: "12.1 million barrels/day",
      marketCap: "$420 billion",
      price: 75.50,
      reserves: "36.5 billion barrels"
    },
    "Saudi Arabia": {
      company: "Saudi Aramco", 
      production: "10.5 million barrels/day",
      marketCap: "$2.0 trillion",
      price: 75.50,
      reserves: "266 billion barrels"
    },
    "Russia": {
      company: "Rosneft",
      production: "10.8 million barrels/day", 
      marketCap: "$85 billion",
      price: 75.50,
      reserves: "80 billion barrels"
    },
    "Brazil": {
      company: "Petrobras",
      production: "3.4 million barrels/day",
      marketCap: "$95 billion", 
      price: 75.50,
      reserves: "12.7 billion barrels"
    },
    "Canada": {
      company: "Suncor Energy",
      production: "2.3 million barrels/day",
      marketCap: "$65 billion",
      price: 75.50,
      reserves: "170 billion barrels"
    }
  };
}

export function getLastUpdateTime(): Date | null {
  return lastUpdate;
}