import { fetchOilData } from './oilService';

let updateInterval: NodeJS.Timeout | null = null;

export function scheduleDataUpdates(): void {
  const intervalMs = parseInt(process.env.UPDATE_INTERVAL || '60000');
  
  console.log(`Scheduling oil data updates every ${intervalMs / 1000} seconds`);
  
  fetchOilData()
    .then(() => {
      console.log('Initial oil data fetch completed');
    })
    .catch(error => {
      console.error('Initial oil data fetch failed:', error);
    });
  
  updateInterval = setInterval(async () => {
    try {
      console.log('Updating oil data...');
      await fetchOilData();
      console.log('Oil data updated successfully');
    } catch (error) {
      console.error('Failed to update oil data:', error);
    }
  }, intervalMs);
}

export function stopDataUpdates(): void {
  if (updateInterval) {
    clearInterval(updateInterval);
    updateInterval = null;
    console.log('Stopped oil data updates');
  }
}

export function isSchedulerRunning(): boolean {
  return updateInterval !== null;
}