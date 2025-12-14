import React, { useState } from 'react';
import { weatherAPI } from '../services/api';
import { WeatherData, WeatherForecast } from '../types/bmkg.types';

const WeatherDashboard: React.FC = () => {
  const [regionCode, setRegionCode] = useState('');
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regionCode.trim()) {
      setError('Masukkan kode wilayah');
      return;
    }

    setLoading(true);
    setError('');
    const data = await weatherAPI.getWeatherForecast(regionCode);
    
    if (data) {
      setWeatherData(data);
    } else {
      setError('Data cuaca tidak ditemukan untuk kode wilayah tersebut');
      setWeatherData(null);
    }
    setLoading(false);
  };

  const getWeatherIcon = (weather: string) => {
    const weatherLower = weather.toLowerCase();
    if (weatherLower.includes('cerah')) return '☀️';
    if (weatherLower.includes('berawan')) return '☁️';
    if (weatherLower.includes('hujan')) return '🌧️';
    if (weatherLower.includes('petir')) return '⛈️';
    if (weatherLower.includes('kabut')) return '🌫️';
    return '🌤️';
  };

  const groupByDay = (forecasts: WeatherForecast[]) => {
    const grouped: { [key: string]: WeatherForecast[] } = {};
    forecasts.forEach(forecast => {
      const date = forecast.datetime.split(' ')[0];
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(forecast);
    });
    return grouped;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const formatTime = (datetime: string) => {
    const time = datetime.split(' ')[1];
    return time ? time.substring(0, 5) : '';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Prakiraan Cuaca</h2>

      <form onSubmit={handleSearch} className="mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={regionCode}
            onChange={(e) => setRegionCode(e.target.value)}
            placeholder="Masukkan kode wilayah (contoh: 3171010001)"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 transition-colors font-semibold"
          >
            {loading ? 'Mencari...' : 'Cari'}
          </button>
        </div>
        {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
      </form>

      <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-sm text-yellow-800">
          <strong>Info:</strong> Kode wilayah adalah kode tingkat desa/kelurahan (13 digit).
          Contoh: 3171010001 untuk Jakarta Pusat. Anda dapat mencari kode wilayah di{' '}
          <a 
            href="https://data.bmkg.go.id/prakiraan-cuaca/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="underline font-semibold"
          >
            website BMKG
          </a>.
        </p>
      </div>

      {weatherData && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-primary-500 to-primary-700 text-white rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-2">{weatherData.lokasi.desa}</h3>
            <p className="text-lg opacity-90">
              {weatherData.lokasi.kecamatan}, {weatherData.lokasi.kota}
            </p>
            <p className="text-sm opacity-75">{weatherData.lokasi.provinsi}</p>
            <p className="text-xs opacity-75 mt-2">
              Koordinat: {weatherData.lokasi.lat}, {weatherData.lokasi.lon}
            </p>
          </div>

          {Object.entries(groupByDay(weatherData.data)).map(([date, forecasts]) => (
            <div key={date} className="border border-gray-200 rounded-lg p-4">
              <h4 className="text-xl font-bold text-gray-800 mb-4">
                {formatDate(date)}
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {forecasts.map((forecast, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors"
                  >
                    <div className="text-center mb-3">
                      <p className="text-sm font-semibold text-gray-600">
                        {formatTime(forecast.datetime)}
                      </p>
                      <div className="text-5xl my-2">
                        {getWeatherIcon(forecast.weather)}
                      </div>
                      <p className="text-sm text-gray-700 font-medium">
                        {forecast.weather_desc}
                      </p>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Suhu:</span>
                        <span className="font-semibold text-gray-800">{forecast.t}°C</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Kelembaban:</span>
                        <span className="font-semibold text-gray-800">{forecast.hu}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Angin:</span>
                        <span className="font-semibold text-gray-800">
                          {forecast.ws} km/h {forecast.wd}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Awan:</span>
                        <span className="font-semibold text-gray-800">{forecast.tcc}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Jarak Pandang:</span>
                        <span className="font-semibold text-gray-800">{forecast.vs} km</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Catatan:</strong> Data prakiraan cuaca diambil dari BMKG (Badan Meteorologi, Klimatologi, dan Geofisika).
              Prakiraan cuaca untuk 3 hari ke depan dengan interval 3 jam.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherDashboard;
