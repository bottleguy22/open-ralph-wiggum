import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fetchOilData } from './services/oilService';
import { scheduleDataUpdates } from './services/scheduler';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/oil-data', async (req, res) => {
  try {
    const oilData = await fetchOilData();
    console.log(`API endpoint returning ${Object.keys(oilData).length} countries:`, Object.keys(oilData));
    res.json(oilData);
  } catch (error) {
    console.error('Error fetching oil data:', error);
    res.status(500).json({ error: 'Failed to fetch oil data' });
  }
});

app.get('/api/oil-data-debug', async (req, res) => {
  try {
    const oilData = await fetchOilData();
    const usData = oilData['United States'];
    res.json({ 
      debug: true,
      keys: Object.keys(usData),
      hasCompanyOverview: !!usData.companyOverview,
      hasHistoricalNotes: !!usData.historicalNotes,
      data: usData
    });
  } catch (error) {
    console.error('Error fetching oil data debug:', error);
    res.status(500).json({ error: 'Failed to fetch oil data debug' });
  }
});



app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Oil data API server running on port ${PORT}`);
  
  scheduleDataUpdates();
});

export default app;