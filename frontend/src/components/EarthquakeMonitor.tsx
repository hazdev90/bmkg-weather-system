import React, { useEffect, useState } from 'react';
import { earthquakeAPI } from '../services/api';
import { Earthquake } from '../types/bmkg.types';

const EarthquakeMonitor: React.FC = () => {
  const [latest, setLatest] = useState<Earthquake | null>(null);
  const [recent, setRecent] = useState<Earthquake[]>([]);
  const [felt, setFelt] = useState<Earthquake[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'latest' | 'recent' | 'felt'>('latest');
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  const fetchEarthquakeData = async () => {
    setLoading(true);
    const data = await earthquakeAPI.getAll();
    if (data) {
      setLatest(data.latest);
      setRecent(data.recent || []);
      setFelt(data.felt || []);
    }
    setLastUpdate(new Date());
    setLoading(false);
  };

  useEffect(() => {
    fetchEarthquakeData();
    const interval = setInterval(fetchEarthquakeData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const getMagnitudeColor = (magnitude: string) => {
    const mag = parseFloat(magnitude);
    if (mag >= 7) return 'text-red-600 bg-red-100';
    if (mag >= 6) return 'text-orange-600 bg-orange-100';
    if (mag >= 5) return 'text-yellow-600 bg-yellow-100';
    return 'text-green-600 bg-green-100';
  };

  const EarthquakeCard: React.FC<{ earthquake: Earthquake; isLatest?: boolean }> = ({ 
    earthquake, 
    isLatest = false 
  }) => (
    <div className={`border rounded-lg p-4 ${isLatest ? 'border-red-500 bg-red-50' : 'border-gray-200'} hover:shadow-lg transition-shadow`}>
      {isLatest && (
        <div className="mb-2">
          <span className="inline-block px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full">
            GEMPA TERKINI
          </span>
        </div>
      )}
      
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-bold text-lg text-gray-800">{earthquake.Wilayah}</h3>
          <p className="text-sm text-gray-600">
            {earthquake.Tanggal} • {earthquake.Jam}
          </p>
        </div>
        <div className={`px-4 py-2 rounded-lg font-bold text-2xl ${getMagnitudeColor(earthquake.Magnitude)}`}>
          M {earthquake.Magnitude}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <span className="font-semibold text-gray-700">Kedalaman:</span>
          <p className="text-gray-600">{earthquake.Kedalaman}</p>
        </div>
        <div>
          <span className="font-semibold text-gray-700">Koordinat:</span>
          <p className="text-gray-600">{earthquake.Lintang}, {earthquake.Bujur}</p>
        </div>
        {earthquake.Potensi && (
          <div className="col-span-2">
            <span className="font-semibold text-gray-700">Potensi:</span>
            <p className={`${earthquake.Potensi.toLowerCase().includes('tsunami') ? 'text-red-600 font-semibold' : 'text-gray-600'}`}>
              {earthquake.Potensi}
            </p>
          </div>
        )}
        {earthquake.Dirasakan && (
          <div className="col-span-2">
            <span className="font-semibold text-gray-700">Dirasakan:</span>
            <p className="text-gray-600">{earthquake.Dirasakan}</p>
          </div>
        )}
      </div>

      {earthquake.Shakemap && (
        <div className="mt-3">
          <img 
            src={`https://data.bmkg.go.id/${earthquake.Shakemap}`} 
            alt="Shakemap"
            className="w-full rounded-lg border border-gray-300"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        </div>
      )}
    </div>
  );

  if (loading && !latest) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Monitoring Gempa Bumi</h2>
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Monitoring Gempa Bumi</h2>
        <button
          onClick={fetchEarthquakeData}
          disabled={loading}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 transition-colors"
        >
          {loading ? 'Memuat...' : 'Refresh'}
        </button>
      </div>

      <p className="text-sm text-gray-500 mb-4">
        Terakhir diperbarui: {lastUpdate.toLocaleString('id-ID')}
      </p>

      <div className="flex space-x-2 mb-6 border-b">
        <button
          onClick={() => setActiveTab('latest')}
          className={`px-4 py-2 font-semibold transition-colors ${
            activeTab === 'latest'
              ? 'text-primary-600 border-b-2 border-primary-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          Gempa Terkini
        </button>
        <button
          onClick={() => setActiveTab('recent')}
          className={`px-4 py-2 font-semibold transition-colors ${
            activeTab === 'recent'
              ? 'text-primary-600 border-b-2 border-primary-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          M 5.0+ ({recent.length})
        </button>
        <button
          onClick={() => setActiveTab('felt')}
          className={`px-4 py-2 font-semibold transition-colors ${
            activeTab === 'felt'
              ? 'text-primary-600 border-b-2 border-primary-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          Dirasakan ({felt.length})
        </button>
      </div>

      <div className="space-y-4">
        {activeTab === 'latest' && latest && (
          <EarthquakeCard earthquake={latest} isLatest={true} />
        )}

        {activeTab === 'recent' && (
          <>
            {recent.length === 0 ? (
              <p className="text-center text-gray-500 py-8">Tidak ada data gempa M 5.0+</p>
            ) : (
              recent.map((eq, index) => (
                <EarthquakeCard key={index} earthquake={eq} />
              ))
            )}
          </>
        )}

        {activeTab === 'felt' && (
          <>
            {felt.length === 0 ? (
              <p className="text-center text-gray-500 py-8">Tidak ada data gempa yang dirasakan</p>
            ) : (
              felt.map((eq, index) => (
                <EarthquakeCard key={index} earthquake={eq} />
              ))
            )}
          </>
        )}
      </div>

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Catatan:</strong> Data gempa bumi diambil dari BMKG (Badan Meteorologi, Klimatologi, dan Geofisika).
          Data diperbarui secara otomatis setiap 5 menit.
        </p>
      </div>
    </div>
  );
};

export default EarthquakeMonitor;
