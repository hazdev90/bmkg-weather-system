import axios from 'axios';
import { parseStringPromise } from 'xml2js';
import { WeatherData, EarthquakeData, DisasterAlert } from '../types/bmkg.types';

const BMKG_BASE_URL = 'https://data.bmkg.go.id';
const BMKG_API_URL = 'https://api.bmkg.go.id/publik';
const BMKG_ALERTS_URL = 'https://www.bmkg.go.id/alerts/nowcast';

export class BMKGService {
  /**
   * Get weather forecast for a specific region
   * @param regionCode - Kode wilayah tingkat IV (desa/kelurahan)
   */
  async getWeatherForecast(regionCode: string): Promise<WeatherData | null> {
    try {
      const response = await axios.get(`${BMKG_API_URL}/prakiraan-cuaca`, {
        params: { adm4: regionCode },
        timeout: 10000
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching weather forecast:', error);
      return null;
    }
  }

  /**
   * Get latest earthquake data (autogempa)
   */
  async getLatestEarthquake(): Promise<EarthquakeData | null> {
    try {
      const response = await axios.get(`${BMKG_BASE_URL}/DataMKG/TEWS/autogempa.json`, {
        timeout: 10000
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching latest earthquake:', error);
      return null;
    }
  }

  /**
   * Get recent earthquakes (M 5.0+)
   */
  async getRecentEarthquakes(): Promise<EarthquakeData | null> {
    try {
      const response = await axios.get(`${BMKG_BASE_URL}/DataMKG/TEWS/gempaterkini.json`, {
        timeout: 10000
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching recent earthquakes:', error);
      return null;
    }
  }

  /**
   * Get felt earthquakes
   */
  async getFeltEarthquakes(): Promise<EarthquakeData | null> {
    try {
      const response = await axios.get(`${BMKG_BASE_URL}/DataMKG/TEWS/gempadirasakan.json`, {
        timeout: 10000
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching felt earthquakes:', error);
      return null;
    }
  }

  /**
   * Get disaster alerts from RSS feed
   */
  async getDisasterAlerts(language: 'id' | 'en' = 'id'): Promise<DisasterAlert[]> {
    try {
      const response = await axios.get(`${BMKG_ALERTS_URL}/${language}`, {
        timeout: 10000,
        headers: {
          'Accept': 'application/xml, text/xml, */*'
        }
      });

      const xmlData = response.data;
      const parsed = await parseStringPromise(xmlData, {
        explicitArray: false,
        mergeAttrs: true
      });

      if (!parsed.feed || !parsed.feed.entry) {
        return [];
      }

      const entries = Array.isArray(parsed.feed.entry) 
        ? parsed.feed.entry 
        : [parsed.feed.entry];

      const alerts: DisasterAlert[] = [];

      for (const entry of entries) {
        try {
          const capUrl = entry.link?.href || entry.link;
          if (capUrl && typeof capUrl === 'string') {
            const capData = await this.fetchCAPData(capUrl);
            if (capData) {
              alerts.push(capData);
            }
          }
        } catch (error) {
          console.error('Error processing alert entry:', error);
        }
      }

      return alerts;
    } catch (error) {
      console.error('Error fetching disaster alerts:', error);
      return [];
    }
  }

  /**
   * Fetch and parse CAP (Common Alerting Protocol) XML data
   */
  private async fetchCAPData(capUrl: string): Promise<DisasterAlert | null> {
    try {
      const response = await axios.get(capUrl, {
        timeout: 10000,
        headers: {
          'Accept': 'application/xml, text/xml, */*'
        }
      });

      const parsed = await parseStringPromise(response.data, {
        explicitArray: false,
        mergeAttrs: true
      });

      if (!parsed.alert) {
        return null;
      }

      const alert = parsed.alert;
      const info = alert.info || {};
      const area = info.area || {};

      return {
        id: alert.identifier || '',
        identifier: alert.identifier || '',
        sender: alert.sender || '',
        sent: alert.sent || '',
        status: alert.status || '',
        msgType: alert.msgType || '',
        scope: alert.scope || '',
        info: {
          language: info.language || 'id-ID',
          category: info.category || '',
          event: info.event || '',
          urgency: info.urgency || '',
          severity: info.severity || '',
          certainty: info.certainty || '',
          effective: info.effective || '',
          onset: info.onset || '',
          expires: info.expires || '',
          senderName: info.senderName || '',
          headline: info.headline || '',
          description: info.description || '',
          instruction: info.instruction || '',
          web: info.web || '',
          area: {
            areaDesc: area.areaDesc || '',
            polygon: area.polygon || '',
            geocode: area.geocode ? (Array.isArray(area.geocode) ? area.geocode : [area.geocode]) : []
          }
        }
      };
    } catch (error) {
      console.error('Error fetching CAP data:', error);
      return null;
    }
  }

  /**
   * Get all earthquake data combined
   */
  async getAllEarthquakeData() {
    const [latest, recent, felt] = await Promise.all([
      this.getLatestEarthquake(),
      this.getRecentEarthquakes(),
      this.getFeltEarthquakes()
    ]);

    return {
      latest: latest?.Infogempa?.gempa?.[0] || null,
      recent: recent?.Infogempa?.gempa || [],
      felt: felt?.Infogempa?.gempa || []
    };
  }
}

export default new BMKGService();
