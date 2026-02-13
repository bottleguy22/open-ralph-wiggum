import fetch from 'node-fetch';
import type { HeadersInit } from 'node-fetch';

export interface AlphaVantageCompanyOverview {
  Symbol: string;
  AssetType: string;
  Name: string;
  Description: string;
  CIK: string;
  Exchange: string;
  Currency: string;
  Country: string;
  Sector: string;
  Industry: string;
  Address: string;
  MarketCapitalization: string;
  EBITDA: string;
  PERatio: string;
  PEGRatio: string;
  BookValue: string;
  DividendPerShare: string;
  DividendYield: string;
  EPS: string;
  RevenueTTM: string;
  GrossProfitTTM: string;
  DilutedEPSTTM: string;
  QuarterlyEarningsGrowthYOY: string;
  QuarterlyRevenueGrowthYOY: string;
  AnalystTargetPrice: string;
  TrailingPE: string;
  ForwardPE: string;
  PriceToSalesRatioTTM: string;
  PriceToBookRatio: string;
  EVToRevenue: string;
  EVToEBITDA: string;
  Beta: string;
  WeekHigh52: string;
  WeekLow52: string;
  Day50MovingAverage: string;
  Day200MovingAverage: string;
  SharesOutstanding: string;
  DividendDate: string;
  ExDividendDate: string;
}

const COMPANY_SYMBOLS: Record<string, string> = {
  'United States': 'XOM',
  'Saudi Arabia': '2222.SR',
  'Russia': 'RNFTF',
  'Brazil': 'PBR',
  'Canada': 'SU',
  'China': 'PTR',
  'Norway': 'EQNR',
  'United Kingdom': 'BP',
  'United Arab Emirates': 'ADNOF',
  'Kuwait': 'KWAIT.KW'
};

let cachedCompanyData: Record<string, AlphaVantageCompanyOverview> = {};
let lastFetch: Date | null = null;

export async function fetchCompanyOverview(countryName: string): Promise<AlphaVantageCompanyOverview | null> {
  try {
    const apiKey = process.env.ALPHA_VANTAGE_API_KEY;
    
    if (!apiKey || apiKey === 'demo_key_for_testing') {
      console.warn('Alpha Vantage API key not configured, returning mock company data');
      return getMockCompanyData(countryName);
    }

    const symbol = COMPANY_SYMBOLS[countryName];
    if (!symbol) {
      console.warn(`No symbol mapping found for country: ${countryName}`);
      return null;
    }

    // Check cache first (respecting rate limits)
    const twelveHours = 12 * 60 * 60 * 1000; // 43200000 milliseconds
    if (cachedCompanyData[countryName] && lastFetch && 
        (Date.now() - lastFetch.getTime()) < twelveHours) { // 12 hours
      return cachedCompanyData[countryName];
    }

    const url = `https://www.alphavantage.co/query?function=OVERVIEW&symbol=${symbol}&apikey=${apiKey}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json() as any;
    
    // Alpha Vantage returns error messages in the 'Error Message' or 'Note' fields
    if (data['Error Message'] || data['Note'] || !data.Symbol) {
      console.warn(`Alpha Vantage API error for ${symbol}:`, data['Error Message'] || data['Note'] || 'Invalid response');
      return getMockCompanyData(countryName);
    }
    
    // Cache the successful response
    cachedCompanyData[countryName] = data;
    lastFetch = new Date();
    
    return data;
    
  } catch (error) {
    console.error(`Error fetching company overview for ${countryName}:`, error);
    
    // Return cached data if available and recent enough
    const twentyFourHours = 24 * 60 * 60 * 1000; // 86400000 milliseconds
    if (cachedCompanyData[countryName] && lastFetch && 
        (Date.now() - lastFetch.getTime()) < twentyFourHours) { // 24 hours
      return cachedCompanyData[countryName];
    }
    
    return getMockCompanyData(countryName);
  }
}

function getMockCompanyData(countryName: string): AlphaVantageCompanyOverview {
  const mockData: Record<string, AlphaVantageCompanyOverview> = {
    'United States': {
      Symbol: 'XOM',
      AssetType: 'Common Stock',
      Name: 'Exxon Mobil Corporation',
      Description: 'Exxon Mobil Corporation explores for and produces crude oil and natural gas in the United States and internationally. It operates through Upstream, Downstream, and Chemical segments.',
      CIK: '0000034088',
      Exchange: 'NYSE',
      Currency: 'USD',
      Country: 'USA',
      Sector: 'Energy',
      Industry: 'Oil & Gas Integrated',
      Address: '5959 Las Colinas Boulevard, Irving, TX, United States',
      MarketCapitalization: '420000000000',
      EBITDA: '85000000000',
      PERatio: '11.5',
      PEGRatio: '1.2',
      BookValue: '45.32',
      DividendPerShare: '3.52',
      DividendYield: '3.8',
      EPS: '8.65',
      RevenueTTM: '425000000000',
      GrossProfitTTM: '125000000000',
      DilutedEPSTTM: '8.65',
      QuarterlyEarningsGrowthYOY: '2.5',
      QuarterlyRevenueGrowthYOY: '1.8',
      AnalystTargetPrice: '115.50',
      TrailingPE: '11.5',
      ForwardPE: '12.1',
      PriceToSalesRatioTTM: '1.1',
      PriceToBookRatio: '1.8',
      EVToRevenue: '1.3',
      EVToEBITDA: '6.2',
      Beta: '1.05',
      WeekHigh52: '110.25',
      WeekLow52: '85.40',
      Day50MovingAverage: '98.50',
      Day200MovingAverage: '92.75',
      SharesOutstanding: '4250000000',
      DividendDate: '2024-03-10',
      ExDividendDate: '2024-02-29'
    },
    'Saudi Arabia': {
      Symbol: '2222.SR',
      AssetType: 'Common Stock',
      Name: 'Saudi Arabian Oil Company (Saudi Aramco)',
      Description: 'Saudi Arabian Oil Company, together with its subsidiaries, engages in the exploration, production, transportation, and sale of crude oil and natural gas in the Kingdom of Saudi Arabia and internationally.',
      CIK: '0001801969',
      Exchange: 'TADAWUL',
      Currency: 'SAR',
      Country: 'Saudi Arabia',
      Sector: 'Energy',
      Industry: 'Oil & Gas Integrated',
      Address: 'Dhahran 31311, Saudi Arabia',
      MarketCapitalization: '2000000000000',
      EBITDA: '400000000000',
      PERatio: '15.2',
      PEGRatio: '1.8',
      BookValue: '125.45',
      DividendPerShare: '8.92',
      DividendYield: '4.2',
      EPS: '25.65',
      RevenueTTM: '550000000000',
      GrossProfitTTM: '275000000000',
      DilutedEPSTTM: '25.65',
      QuarterlyEarningsGrowthYOY: '5.2',
      QuarterlyRevenueGrowthYOY: '3.8',
      AnalystTargetPrice: '35.50',
      TrailingPE: '15.2',
      ForwardPE: '14.8',
      PriceToSalesRatioTTM: '3.6',
      PriceToBookRatio: '1.6',
      EVToRevenue: '4.1',
      EVToEBITDA: '7.8',
      Beta: '1.25',
      WeekHigh52: '38.25',
      WeekLow52: '28.40',
      Day50MovingAverage: '32.50',
      Day200MovingAverage: '30.75',
      SharesOutstanding: '200000000000',
      DividendDate: '2024-03-15',
      ExDividendDate: '2024-03-01'
    }
  };

  const result = mockData[countryName] || mockData['United States'];
  return result as AlphaVantageCompanyOverview;
}

export function getLastFetchTime(): Date | null {
  return lastFetch;
}

export function clearCache(): void {
  cachedCompanyData = {};
  lastFetch = null;
}