import { Router, Request, Response } from 'express';
import bmkgService from '../services/bmkgService';
import schedulerService from '../services/schedulerService';

const router = Router();

/**
 * GET /api/weather/:regionCode
 * Get weather forecast for a specific region
 */
router.get('/weather/:regionCode', async (req: Request, res: Response) => {
  try {
    const { regionCode } = req.params;
    const data = await bmkgService.getWeatherForecast(regionCode);
    
    if (!data) {
      return res.status(404).json({ 
        error: 'Weather data not found for the specified region' 
      });
    }
    
    res.json(data);
  } catch (error) {
    console.error('Error in /api/weather:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * GET /api/earthquakes/latest
 * Get the latest earthquake data
 */
router.get('/earthquakes/latest', async (req: Request, res: Response) => {
  try {
    const data = await bmkgService.getLatestEarthquake();
    
    if (!data) {
      return res.status(404).json({ error: 'No earthquake data available' });
    }
    
    res.json(data);
  } catch (error) {
    console.error('Error in /api/earthquakes/latest:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * GET /api/earthquakes/recent
 * Get recent earthquakes (M 5.0+)
 */
router.get('/earthquakes/recent', async (req: Request, res: Response) => {
  try {
    const data = await bmkgService.getRecentEarthquakes();
    
    if (!data) {
      return res.status(404).json({ error: 'No earthquake data available' });
    }
    
    res.json(data);
  } catch (error) {
    console.error('Error in /api/earthquakes/recent:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * GET /api/earthquakes/felt
 * Get felt earthquakes
 */
router.get('/earthquakes/felt', async (req: Request, res: Response) => {
  try {
    const data = await bmkgService.getFeltEarthquakes();
    
    if (!data) {
      return res.status(404).json({ error: 'No earthquake data available' });
    }
    
    res.json(data);
  } catch (error) {
    console.error('Error in /api/earthquakes/felt:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * GET /api/earthquakes/all
 * Get all earthquake data combined
 */
router.get('/earthquakes/all', async (req: Request, res: Response) => {
  try {
    const data = await bmkgService.getAllEarthquakeData();
    res.json(data);
  } catch (error) {
    console.error('Error in /api/earthquakes/all:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * GET /api/alerts
 * Get disaster alerts
 */
router.get('/alerts', async (req: Request, res: Response) => {
  try {
    const language = (req.query.lang as 'id' | 'en') || 'id';
    const alerts = await bmkgService.getDisasterAlerts(language);
    res.json(alerts);
  } catch (error) {
    console.error('Error in /api/alerts:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * POST /api/alerts/check
 * Manually trigger alert check
 */
router.post('/alerts/check', async (req: Request, res: Response) => {
  try {
    await schedulerService.manualCheck();
    res.json({ message: 'Alert check triggered successfully' });
  } catch (error) {
    console.error('Error in /api/alerts/check:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * GET /api/health
 * Health check endpoint
 */
router.get('/health', (req: Request, res: Response) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    service: 'BMKG Weather & Disaster Information System'
  });
});

export default router;
