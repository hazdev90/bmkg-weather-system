export interface WeatherData {
  lokasi: {
    provinsi: string;
    kota: string;
    kecamatan: string;
    desa: string;
    lat: string;
    lon: string;
  };
  data: WeatherForecast[];
}

export interface WeatherForecast {
  datetime: string;
  t: number;
  hu: number;
  weather: string;
  weather_desc: string;
  weather_desc_en: string;
  ws: number;
  wd: string;
  wd_deg: number;
  tcc: number;
  vs: number;
}

export interface EarthquakeData {
  Infogempa: {
    gempa: Earthquake[];
  };
}

export interface Earthquake {
  Tanggal: string;
  Jam: string;
  DateTime: string;
  Coordinates: string;
  Lintang: string;
  Bujur: string;
  Magnitude: string;
  Kedalaman: string;
  Wilayah: string;
  Potensi: string;
  Dirasakan?: string;
  Shakemap?: string;
}

export interface DisasterAlert {
  id: string;
  identifier: string;
  sender: string;
  sent: string;
  status: string;
  msgType: string;
  scope: string;
  info: AlertInfo;
}

export interface AlertInfo {
  language: string;
  category: string;
  event: string;
  urgency: string;
  severity: string;
  certainty: string;
  effective: string;
  onset: string;
  expires: string;
  senderName: string;
  headline: string;
  description: string;
  instruction: string;
  web: string;
  area: AlertArea;
}

export interface AlertArea {
  areaDesc: string;
  polygon?: string;
  geocode?: {
    valueName: string;
    value: string;
  }[];
}
