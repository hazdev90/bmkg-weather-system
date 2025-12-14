import express, { Application } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRoutes from './routes/api';
import schedulerService from './services/schedulerService';

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', apiRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'BMKG Weather & Disaster Information System API',
    version: '1.0.0',
    endpoints: {
      weather: '/api/weather/:regionCode',
      earthquakes: {
        latest: '/api/earthquakes/latest',
        recent: '/api/earthquakes/recent',
        felt: '/api/earthquakes/felt',
        all: '/api/earthquakes/all'
      },
      alerts: '/api/alerts?lang=id|en',
      manualCheck: 'POST /api/alerts/check',
      health: '/api/health'
    },
    documentation: 'https://data.bmkg.go.id',
    credit: 'Data dari Badan Meteorologi, Klimatologi, dan Geofisika (BMKG)'
  });
});

const server = app.listen(PORT, () => {
  console.log('='.repeat(60));
  console.log('🌤️  BMKG Weather & Disaster Information System');
  console.log('='.repeat(60));
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log('='.repeat(60));
  
  schedulerService.startScheduler();
});

process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  schedulerService.stopScheduler();
  server.close(() => {
    console.log('HTTP server closed');
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT signal received: closing HTTP server');
  schedulerService.stopScheduler();
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

export default app;
