import axios from 'axios';
import { WeatherData, EarthquakeData, DisasterAlert } from '../types/bmkg.types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

export const weatherAPI = {
  getWeatherForecast: async (regionCode: string): Promise<WeatherData | null> => {
    try {
      const response = await api.get(`/weather/${regionCode}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching weather forecast:', error);
      return null;
    }
  },
};

export const earthquakeAPI = {
  getLatest: async (): Promise<EarthquakeData | null> => {
    try {
      const response = await api.get('/earthquakes/latest');
      return response.data;
    } catch (error) {
      console.error('Error fetching latest earthquake:', error);
      return null;
    }
  },

  getRecent: async (): Promise<EarthquakeData | null> => {
    try {
      const response = await api.get('/earthquakes/recent');
      return response.data;
    } catch (error) {
      console.error('Error fetching recent earthquakes:', error);
      return null;
    }
  },

  getFelt: async (): Promise<EarthquakeData | null> => {
    try {
      const response = await api.get('/earthquakes/felt');
      return response.data;
    } catch (error) {
      console.error('Error fetching felt earthquakes:', error);
      return null;
    }
  },

  getAll: async () => {
    try {
      const response = await api.get('/earthquakes/all');
      return response.data;
    } catch (error) {
      console.error('Error fetching all earthquake data:', error);
      return null;
    }
  },
};

export const alertAPI = {
  getAlerts: async (language: 'id' | 'en' = 'id'): Promise<DisasterAlert[]> => {
    try {
      const response = await api.get('/alerts', { params: { lang: language } });
      return response.data;
    } catch (error) {
      console.error('Error fetching disaster alerts:', error);
      return [];
    }
  },

  triggerManualCheck: async (): Promise<boolean> => {
    try {
      await api.post('/alerts/check');
      return true;
    } catch (error) {
      console.error('Error triggering manual check:', error);
      return false;
    }
  },
};

export const healthAPI = {
  check: async () => {
    try {
      const response = await api.get('/health');
      return response.data;
    } catch (error) {
      console.error('Error checking health:', error);
      return null;
    }
  },
};

export default api;
