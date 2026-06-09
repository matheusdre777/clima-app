import { useState, useEffect, useCallback } from 'react';
import { getWeatherByCity } from '../services/weatherService';
import { WeatherData } from '../utils/types';

export const useWeather = (city: string) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    
    setError(null);

    try {
      const data = await getWeatherByCity(city);
      setWeather(data);
    } catch (err: any) {
      setError(err.message || 'Erro desconhecido');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [city]);

  // Busca inicial e atualização automática a cada 5 minutos (300000 ms)
  useEffect(() => {
    fetchWeather();
    const interval = setInterval(() => {
      fetchWeather();
    }, 300000);

    return () => clearInterval(interval);
  }, [fetchWeather]);

  return { weather, loading, refreshing, error, refetch: () => fetchWeather(true) };
};