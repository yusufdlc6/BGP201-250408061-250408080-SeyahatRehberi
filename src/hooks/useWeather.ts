import { useCallback } from 'react';
import { useLoad } from './useLoad';
import { fetchWeather } from '../services/api';
import type { City, WeatherReport } from '../types';

interface WeatherState {
  weather: WeatherReport | null;
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
}

export function useWeather(city: City | undefined): WeatherState {
  const load = useCallback(
    () => city ? fetchWeather(city.latitude, city.longitude) : Promise.resolve(null),
    [city],
  );
  const { data: weather, loading, error, reload } = useLoad<WeatherReport | null>(
    load, null, 'Hava durumu alınamadı.',
  );

  return { weather, loading, error, reload };
}
