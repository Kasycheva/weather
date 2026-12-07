// Додавання бібліотеки Axios
import axios from 'axios';

axios.defaults.baseURL = 'https://api.openweathermap.org';
// Ключ береться з src/.env.local (не потрапляє в Git)
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

// Запит до OpenWeather API
export async function getWeather(city) {
  const response = await axios.get('/data/2.5/weather', {
    params: {
      q: city,
      appid: API_KEY,
      units: 'metric',
      lang: 'ua',
    },
  });
  return response.data;
}