import React, { useEffect, useState } from 'react';
import { alertAPI } from '../services/api';
import { DisasterAlert } from '../types/bmkg.types';

const DisasterAlerts: React.FC = () => {
  const [alerts, setAlerts] = useState<DisasterAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  const fetchAlerts = async () => {
    setLoading(true);
    const data = await alertAPI.getAlerts('id');
    setAlerts(data);
    setLastUpdate(new Date());
    setLoading(false);
  };

  useEffect(() => {
    fetchAlerts();
    const interval = setInterval(fetchAlerts, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const getSeverityColor = (severity: string) => {
    const colors: { [key: string]: string } = {
      'Extreme': 'bg-red-600',
      'Severe': 'bg-orange-600',
      'Moderate': 'bg-yellow-500',
      'Minor': 'bg-green-600',
    };
    return colors[severity] || 'bg-gray-600';
  };

  const getSeverityTextColor = (severity: string) => {
    const colors: { [key: string]: string } = {
      'Extreme': 'text-red-600',
      'Severe': 'text-orange-600',
      'Moderate': 'text-yellow-600',
      'Minor': 'text-green-600',
    };
    return colors[severity] || 'text-gray-600';
  };

  const getUrgencyText = (urgency: string) => {
    const map: { [key: string]: string } = {
      'Immediate': 'Segera',
      'Expected': 'Diharapkan',
      'Future': 'Masa Depan',
      'Past': 'Masa Lalu',
    };
    return map[urgency] || urgency;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading && alerts.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Peringatan Dini Bencana</h2>
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Peringatan Dini Bencana</h2>
        <button
          onClick={fetchAlerts}
          disabled={loading}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 transition-colors"
        >
          {loading ? 'Memuat...' : 'Refresh'}
        </button>
      </div>

      <p className="text-sm text-gray-500 mb-4">
        Terakhir diperbarui: {lastUpdate.toLocaleString('id-ID')}
      </p>

      {alerts.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">✅</div>
          <p className="text-xl text-gray-600 font-semibold">Tidak Ada Peringatan Aktif</p>
          <p className="text-gray-500 mt-2">Saat ini tidak ada peringatan cuaca atau bencana</p>
        </div>
      ) : (
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div
              key={alert.identifier}
              className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className={`${getSeverityColor(alert.info.severity)} text-white px-4 py-3`}>
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-lg">⚠️ {alert.info.headline}</h3>
                  <span className="text-sm bg-white bg-opacity-20 px-3 py-1 rounded-full">
                    {alert.info.severity}
                  </span>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div className="flex flex-wrap gap-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getSeverityTextColor(alert.info.severity)} bg-gray-100`}>
                    {alert.info.event}
                  </span>
                  <span className="px-3 py-1 rounded-full text-sm font-semibold text-orange-600 bg-orange-50">
                    Urgensi: {getUrgencyText(alert.info.urgency)}
                  </span>
                  <span className="px-3 py-1 rounded-full text-sm font-semibold text-blue-600 bg-blue-50">
                    {alert.info.certainty}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="font-semibold text-gray-700">Wilayah:</span>
                    <p className="text-gray-600">{alert.info.area.areaDesc}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Berlaku:</span>
                    <p className="text-gray-600">{formatDate(alert.info.effective)}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Berakhir:</span>
                    <p className="text-gray-600">{formatDate(alert.info.expires)}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Sumber:</span>
                    <p className="text-gray-600">{alert.info.senderName}</p>
                  </div>
                </div>

                <div className="border-t pt-3">
                  <p className="font-semibold text-gray-700 mb-1">Deskripsi:</p>
                  <p className="text-gray-600 text-sm">{alert.info.description}</p>
                </div>

                {alert.info.instruction && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                    <p className="font-semibold text-yellow-800 mb-1">Instruksi:</p>
                    <p className="text-yellow-700 text-sm">{alert.info.instruction}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Catatan:</strong> Data peringatan dini diambil dari BMKG (Badan Meteorologi, Klimatologi, dan Geofisika).
          Sistem akan memeriksa peringatan baru setiap 5 menit.
        </p>
      </div>
    </div>
  );
};

export default DisasterAlerts;
