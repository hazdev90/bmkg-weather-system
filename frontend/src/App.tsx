import React, { useState } from 'react';
import WeatherDashboard from './components/WeatherDashboard';
import EarthquakeMonitor from './components/EarthquakeMonitor';
import DisasterAlerts from './components/DisasterAlerts';

function App() {
  const [activeTab, setActiveTab] = useState<'weather' | 'earthquake' | 'alerts'>('alerts');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <header className="bg-gradient-to-r from-primary-600 to-primary-800 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Sistem Informasi Cuaca & Bencana</h1>
              <p className="text-blue-100 mt-1">Data dari BMKG Indonesia</p>
            </div>
            <div className="text-right">
              <div className="text-4xl mb-2">🌤️</div>
              <p className="text-sm text-blue-100">Real-time Monitoring</p>
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-white shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4">
          <div className="flex space-x-1">
            <button
              onClick={() => setActiveTab('alerts')}
              className={`px-6 py-4 font-semibold transition-colors ${
                activeTab === 'alerts'
                  ? 'text-primary-600 border-b-4 border-primary-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              ⚠️ Peringatan Dini
            </button>
            <button
              onClick={() => setActiveTab('earthquake')}
              className={`px-6 py-4 font-semibold transition-colors ${
                activeTab === 'earthquake'
                  ? 'text-primary-600 border-b-4 border-primary-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              🌍 Gempa Bumi
            </button>
            <button
              onClick={() => setActiveTab('weather')}
              className={`px-6 py-4 font-semibold transition-colors ${
                activeTab === 'weather'
                  ? 'text-primary-600 border-b-4 border-primary-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              ☀️ Prakiraan Cuaca
            </button>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">
        {activeTab === 'alerts' && <DisasterAlerts />}
        {activeTab === 'earthquake' && <EarthquakeMonitor />}
        {activeTab === 'weather' && <WeatherDashboard />}
      </main>

      <footer className="bg-gray-800 text-white mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-3">Tentang Sistem</h3>
              <p className="text-gray-300 text-sm">
                Sistem informasi cuaca dan peringatan bencana yang mengambil data real-time
                dari BMKG (Badan Meteorologi, Klimatologi, dan Geofisika) Indonesia.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-3">Fitur</h3>
              <ul className="text-gray-300 text-sm space-y-1">
                <li>✓ Peringatan dini bencana cuaca</li>
                <li>✓ Monitoring gempa bumi real-time</li>
                <li>✓ Prakiraan cuaca 3 hari</li>
                <li>✓ Notifikasi email otomatis</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-3">Sumber Data</h3>
              <p className="text-gray-300 text-sm mb-2">
                Data diambil dari API publik BMKG:
              </p>
              <a
                href="https://data.bmkg.go.id"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-400 hover:text-primary-300 text-sm underline"
              >
                data.bmkg.go.id
              </a>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400 text-sm">
            <p>© 2024 Sistem Informasi Cuaca & Bencana BMKG</p>
            <p className="mt-1">
              Data dari Badan Meteorologi, Klimatologi, dan Geofisika (BMKG)
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
