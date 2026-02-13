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
    res.json(oilData);
  } catch (error) {
    console.error('Error fetching oil data:', error);
    res.status(500).json({ error: 'Failed to fetch oil data' });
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