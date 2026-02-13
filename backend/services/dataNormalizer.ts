import type { OilInfo } from '../../src/data/oilData';
import type { AlphaVantageCompanyOverview } from './alphaVantageService';
import { fetchCompanyOverview } from './alphaVantageService';

export interface NormalizedOilData {
  [countryName: string]: OilInfo & {
    price?: number;
    reserves?: string;
    companyOverview?: AlphaVantageCompanyOverview;
  };
}

export async function normalizeOilData(crudeOilData: any[], productionData: any[]): Promise<NormalizedOilData> {
  const result: NormalizedOilData = {};
  
  const countryMap = new Map<string, any>();
  
  if (Array.isArray(productionData)) {
    productionData.forEach((item: any) => {
      if (item.Country && item.Commodity && item.Commodity.toLowerCase().includes('oil')) {
        countryMap.set(item.Country, item);
      }
    });
  }
  
  const currentPrice = getCurrentCrudeOilPrice(crudeOilData);
  
  const majorOilCountries = [
    { name: 'United States', company: 'ExxonMobil', reserves: '36.5 billion barrels' },
    { name: 'Saudi Arabia', company: 'Saudi Aramco', reserves: '266 billion barrels' },
    { name: 'Russia', company: 'Rosneft', reserves: '80 billion barrels' },
    { name: 'Brazil', company: 'Petrobras', reserves: '12.7 billion barrels' },
    { name: 'Canada', company: 'Suncor Energy', reserves: '170 billion barrels' },
    { name: 'China', company: 'CNPC', reserves: '26.1 billion barrels' },
    { name: 'Norway', company: 'Equinor', reserves: '8.5 billion barrels' },
    { name: 'United Kingdom', company: 'BP', reserves: '2.5 billion barrels' },
    { name: 'United Arab Emirates', company: 'ADNOC', reserves: '98 billion barrels' },
    { name: 'Kuwait', company: 'Kuwait Petroleum Corp', reserves: '104 billion barrels' }
  ];
  
  // Fetch company overview data for each country
  const companyOverviews: Record<string, AlphaVantageCompanyOverview | null> = {};
  for (const { name } of majorOilCountries) {
    try {
      companyOverviews[name] = await fetchCompanyOverview(name);
    } catch (error) {
      console.warn(`Failed to fetch company overview for ${name}:`, error);
      companyOverviews[name] = null;
    }
  }

  majorOilCountries.forEach(({ name, company, reserves }) => {
    const productionInfo = countryMap.get(name);
    const production = productionInfo ? `${productionInfo.Value || 'N/A'} ${productionInfo.Unit || 'units'}` : 'Data not available';
    
    // Use Alpha Vantage data if available, otherwise fallback to estimated data
    const companyOverview = companyOverviews[name];
    const marketCap = companyOverview && companyOverview.MarketCapitalization 
      ? formatMarketCap(companyOverview.MarketCapitalization)
      : estimateMarketCap(company, currentPrice);
    
    result[name] = {
      company,
      production,
      marketCap,
      historicalNotes: getHistoricalNotes(name, company),
      price: currentPrice,
      reserves,
      companyOverview: companyOverview || undefined
    };
  });
  
  return result;
}

function getCurrentCrudeOilPrice(crudeOilData: any[]): number {
  if (Array.isArray(crudeOilData) && crudeOilData.length > 0) {
    const crudeItem = crudeOilData.find((item: any) => 
      item.Symbol && item.Symbol.toLowerCase().includes('crude')
    );
    
    if (crudeItem && crudeItem.Last) {
      return parseFloat(crudeItem.Last) || 75.50;
    }
  }
  
  return 75.50;
}

function estimateMarketCap(company: string, currentPrice: number): string {
  const marketCapMultipliers: Record<string, number> = {
    'Saudi Aramco': 5000000,
    'ExxonMobil': 5500000,
    'Rosneft': 1100000,
    'Petrobras': 1250000,
    'Suncor Energy': 850000,
    'CNPC': 16000000,
    'Equinor': 1100000,
    'BP': 1450000,
    'ADNOC': 10000000,
    'Kuwait Petroleum Corp': 2000000
  };
  
  const multiplier = marketCapMultipliers[company] || 1000000;
  const marketCap = multiplier * (currentPrice / 75.50);
  
  if (marketCap >= 1000000) {
    return `$${(marketCap / 1000000).toFixed(1)} trillion`;
  } else {
    return `$${(marketCap / 1000).toFixed(0)} billion`;
  }
}

function formatMarketCap(marketCapStr: string): string {
  const marketCap = parseFloat(marketCapStr);
  
  if (marketCap >= 1000000000000) { // Trillion
    return `$${(marketCap / 1000000000000).toFixed(1)} trillion`;
  } else if (marketCap >= 1000000000) { // Billion
    return `$${(marketCap / 1000000000).toFixed(0)} billion`;
  } else if (marketCap >= 1000000) { // Million
    return `$${(marketCap / 1000000).toFixed(0)} million`;
  } else {
    return `$${marketCap.toFixed(0)}`;
  }
}

function getHistoricalNotes(country: string, company: string): string {
  const notes: Record<string, string> = {
    'United States': `The US oil industry began with the discovery of oil in Pennsylvania in 1859. ${company} has been a major player in the global energy market for over a century.`,
    'Saudi Arabia': `${company} was founded in 1933 and has since grown to become the world's largest oil company with vast reserves in the Ghawar field.`,
    'Russia': `Russia's oil industry dates back to the Imperial Russian era. ${company} has been a dominant force in Russia's energy sector since the 1990s.`,
    'Brazil': `${company} was founded in 1953 and transformed Brazil into a major oil producer with the discovery of the pre-salt reserves in 2006.`,
    'Canada': `Canada's oil industry developed primarily around Alberta's oil sands. ${company} has been a pioneer in oil sands extraction technology.`,
    'China': `China's oil industry has grown rapidly over the past decades. ${company} is the country's largest oil and gas producer with expanding international operations.`,
    'Norway': `${company} (formerly Statoil) was founded in 1972 after oil discoveries in the North Sea, creating Norway's sovereign wealth fund.`,
    'United Kingdom': `${company} was founded in 1909 and has grown into one of the world's largest energy companies with significant North Sea operations.`,
    'United Arab Emirates': `${company} was established in 1971 and operates some of the most efficient oil fields in the Middle East with advanced recovery technology.`,
    'Kuwait': `Kuwait's oil industry began with the discovery of the Burgan field in 1934. ${company} was formed in 1980 as the state-owned integrated oil company.`
  };
  
  return notes[country] || `${company} is a major player in the global oil industry with significant operations and reserves.`;
}