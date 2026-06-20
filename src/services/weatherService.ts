import axios from 'axios';
import { WeatherData } from '../utils/types';

// Utiliza variáveis de ambiente do Expo
const API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export const getWeatherByCity = async (city: string): Promise<WeatherData> => {
  if (!API_KEY) {
    throw new Error('Chave da API não configurada. Verifique o arquivo .env');
  }

  try {
    const response = await axios.get<WeatherData>(BASE_URL, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric', // Retorna temperatura em Celsius
        lang: 'pt_br',   // Retorna descrição em Português
      },
    });
    return response.data;
  } catch (error) {
    throw new Error('Não foi possível obter os dados do clima. Verifique sua conexão ou o nome da cidade.');
  }
};