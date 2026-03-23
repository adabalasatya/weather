// OpenWeatherMap API Configuration
// Note: In production, use environment variables for API keys
const API_KEY = '99eb1a4515c980edd5fb02cfac271fda'; // Demo API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Cities to fetch weather data for
const CITIES = ['Hyderabad', 'Mumbai', 'Delhi', 'Bangalore', 'Chennai'];

/**
 * Fetch weather data for a single city
 * @param {string} city - City name
 * @returns {Promise<Object>} - Normalized weather data
 */
const fetchWeatherByCity = async (city) => {
  try {
    const response = await fetch(
      `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch weather for ${city}: ${response.statusText}`);
    }

    const data = await response.json();

    // Normalize and transform the API response
    return normalizeWeatherData(data, city);
  } catch (error) {
    console.error(`Error fetching weather for ${city}:`, error);
    // Return a fallback structure with error info
    return {
      name: city,
      temp: null,
      feelsLike: null,
      humidity: null,
      wind: null,
      description: 'Error fetching data',
      icon: null,
      sunrise: null,
      error: error.message
    };
  }
};

/**
 * Normalize the API response into a clean format
 * @param {Object} data - Raw API response
 * @param {string} cityName - Original city name
 * @returns {Object} - Normalized weather data
 */
const normalizeWeatherData = (data, cityName) => {
  // Convert sunrise timestamp to readable time
  const sunriseTimestamp = data?.sys?.sunrise;
  const sunriseTime = sunriseTimestamp 
    ? new Date(sunriseTimestamp * 1000).toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      })
    : 'N/A';

  return {
    name: data?.name || cityName,
    temp: data?.main?.temp ?? null,
    feelsLike: data?.main?.feels_like ?? null,
    humidity: data?.main?.humidity ?? null,
    wind: data?.wind?.speed ?? null,
    description: data?.weather?.[0]?.description ?? 'No description',
    icon: data?.weather?.[0]?.icon ?? null,
    sunrise: sunriseTime
  };
};

/**
 * Fetch weather data for all cities in parallel using Promise.all
 * @returns {Promise<Array>} - Array of normalized weather data
 */
const fetchAllCitiesWeather = async () => {
  try {
    // Fetch all cities in parallel
    const weatherPromises = CITIES.map(city => fetchWeatherByCity(city));
    const results = await Promise.all(weatherPromises);
    
    // Filter out failed requests if needed, or return all results
    return results;
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
};

/**
 * Transform data for charts
 * @param {Array} weatherData - Array of normalized weather data
 * @returns {Array} - Chart-friendly array
 */
const transformDataForCharts = (weatherData) => {
  return weatherData.map(city => ({
    name: city.name,
    temp: city.temp,
    humidity: city.humidity,
    feelsLike: city.feelsLike,
    wind: city.wind
  }));
};

export {
  fetchWeatherByCity,
  fetchAllCitiesWeather,
  normalizeWeatherData,
  transformDataForCharts,
  CITIES
};

export default {
  fetchWeatherByCity,
  fetchAllCitiesWeather,
  normalizeWeatherData,
  transformDataForCharts,
  CITIES
};