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
    
    if (!apiKey || apiKey === 'your_api_key_here' || apiKey === 'demo_key_for_testing') {
      console.warn('TradingEconomics API key not configured, using normalized mock data');
      // Use the normalizer with empty data to get properly formatted mock data
      const normalizedData = await normalizeOilData([], []);
      cachedData = normalizedData;
      lastUpdate = new Date();
      return normalizedData;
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
    
    // Use normalizer for fallback mock data instead of basic mock data
    console.log('Using normalized mock data as fallback');
    const normalizedData = await normalizeOilData([], []);
    cachedData = normalizedData;
    lastUpdate = new Date();
    return normalizedData;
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

async function getMockData(): Promise<Record<string, any>> {
  // Use same normalization logic to get proper data structure
  return await normalizeOilData([], []);
}

export function getLastUpdateTime(): Date | null {
  return lastUpdate;
}

