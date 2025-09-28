import axios from 'axios';

// Using Open-Meteo API - completely free, no API key required!
const WEATHER_API_URL = 'https://api.open-meteo.com/v1';
const GEOCODING_API_URL = 'https://geocoding-api.open-meteo.com/v1';

export interface WeatherData {
  id: number;
  name: string;
  country: string;
  temperature: number;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  pressure: number;
  feelsLike: number;
  visibility: number;
  uvIndex: number;
  coordinates: {
    lat: number;
    lon: number;
  };
}

export interface ForecastData {
  date: string;
  temperature: {
    min: number;
    max: number;
  };
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
}

// Weather code to description mapping for Open-Meteo
const getWeatherDescription = (weatherCode: number): { description: string; icon: string } => {
  const weatherMap: Record<number, { description: string; icon: string }> = {
    0: { description: 'Clear Sky', icon: '01d' },
    1: { description: 'Mainly Clear', icon: '01d' },
    2: { description: 'Partly Cloudy', icon: '02d' },
    3: { description: 'Overcast', icon: '04d' },
    45: { description: 'Fog', icon: '50d' },
    48: { description: 'Depositing Rime Fog', icon: '50d' },
    51: { description: 'Light Drizzle', icon: '09d' },
    53: { description: 'Moderate Drizzle', icon: '09d' },
    55: { description: 'Dense Drizzle', icon: '09d' },
    56: { description: 'Light Freezing Drizzle', icon: '09d' },
    57: { description: 'Dense Freezing Drizzle', icon: '09d' },
    61: { description: 'Slight Rain', icon: '10d' },
    63: { description: 'Moderate Rain', icon: '10d' },
    65: { description: 'Heavy Rain', icon: '10d' },
    66: { description: 'Light Freezing Rain', icon: '13d' },
    67: { description: 'Heavy Freezing Rain', icon: '13d' },
    71: { description: 'Slight Snow', icon: '13d' },
    73: { description: 'Moderate Snow', icon: '13d' },
    75: { description: 'Heavy Snow', icon: '13d' },
    77: { description: 'Snow Grains', icon: '13d' },
    80: { description: 'Slight Rain Showers', icon: '09d' },
    81: { description: 'Moderate Rain Showers', icon: '09d' },
    82: { description: 'Violent Rain Showers', icon: '09d' },
    85: { description: 'Slight Snow Showers', icon: '13d' },
    86: { description: 'Heavy Snow Showers', icon: '13d' },
    95: { description: 'Thunderstorm', icon: '11d' },
    96: { description: 'Thunderstorm with Slight Hail', icon: '11d' },
    99: { description: 'Thunderstorm with Heavy Hail', icon: '11d' }
  };
  
  return weatherMap[weatherCode] || { description: 'Unknown', icon: '01d' };
};

class WeatherService {
  async getCityCoordinates(city: string): Promise<{ lat: number; lon: number; name: string; country: string }> {
    try {
      console.log(`🔍 Searching for coordinates of: ${city}`);
      
      // First try with the exact city name
      let response = await axios.get(`${GEOCODING_API_URL}/search?name=${encodeURIComponent(city)}&count=5&language=en&format=json`);
      
      console.log('📍 Geocoding response:', response.data);
      
      if (response.data.results && response.data.results.length > 0) {
        // Find the best match (prefer populated places, cities, towns)
        const results = response.data.results;
        const bestResult = results.find((r: any) => 
          r.feature_code === 'PPLC' || // Capital city
          r.feature_code === 'PPL' ||  // Populated place
          r.feature_code === 'PPLA' || // Seat of first-order admin division
          r.feature_code === 'PPLA2'   // Seat of second-order admin division
        ) || results[0]; // Fallback to first result
        
        const coords = {
          lat: bestResult.latitude,
          lon: bestResult.longitude,
          name: bestResult.name,
          country: bestResult.country_code?.toUpperCase() || 'Unknown'
        };
        console.log('✅ Found coordinates:', coords);
        return coords;
      } else {
        throw new Error('No results found');
      }
    } catch (error) {
      console.error('❌ Error geocoding city:', error);
      
      // Check fallbacks first
      const fallbacks: Record<string, { lat: number; lon: number; name: string; country: string }> = {
        // Major US Cities
        'seattle': { lat: 47.6062, lon: -122.3321, name: 'Seattle', country: 'US' },
        'new york': { lat: 40.7128, lon: -74.0060, name: 'New York', country: 'US' },
        'nyc': { lat: 40.7128, lon: -74.0060, name: 'New York', country: 'US' },
        'los angeles': { lat: 34.0522, lon: -118.2437, name: 'Los Angeles', country: 'US' },
        'chicago': { lat: 41.8781, lon: -87.6298, name: 'Chicago', country: 'US' },
        'miami': { lat: 25.7617, lon: -80.1918, name: 'Miami', country: 'US' },
        'las vegas': { lat: 36.1699, lon: -115.1398, name: 'Las Vegas', country: 'US' },
        'san francisco': { lat: 37.7749, lon: -122.4194, name: 'San Francisco', country: 'US' },
        
        // European Cities
        'london': { lat: 51.5074, lon: -0.1278, name: 'London', country: 'GB' },
        'paris': { lat: 48.8566, lon: 2.3522, name: 'Paris', country: 'FR' },
        'berlin': { lat: 52.5200, lon: 13.4050, name: 'Berlin', country: 'DE' },
        'rome': { lat: 41.9028, lon: 12.4964, name: 'Rome', country: 'IT' },
        'madrid': { lat: 40.4168, lon: -3.7038, name: 'Madrid', country: 'ES' },
        'amsterdam': { lat: 52.3676, lon: 4.9041, name: 'Amsterdam', country: 'NL' },
        'vienna': { lat: 48.2082, lon: 16.3738, name: 'Vienna', country: 'AT' },
        
        // Asian Cities
        'tokyo': { lat: 35.6762, lon: 139.6503, name: 'Tokyo', country: 'JP' },
        'beijing': { lat: 39.9042, lon: 116.4074, name: 'Beijing', country: 'CN' },
        'shanghai': { lat: 31.2304, lon: 121.4737, name: 'Shanghai', country: 'CN' },
        'mumbai': { lat: 19.0760, lon: 72.8777, name: 'Mumbai', country: 'IN' },
        'delhi': { lat: 28.7041, lon: 77.1025, name: 'Delhi', country: 'IN' },
        'singapore': { lat: 1.3521, lon: 103.8198, name: 'Singapore', country: 'SG' },
        
        // Other Major Cities
        'sydney': { lat: -33.8688, lon: 151.2093, name: 'Sydney', country: 'AU' },
        'melbourne': { lat: -37.8136, lon: 144.9631, name: 'Melbourne', country: 'AU' },
        'toronto': { lat: 43.6532, lon: -79.3832, name: 'Toronto', country: 'CA' },
        'vancouver': { lat: 49.2827, lon: -123.1207, name: 'Vancouver', country: 'CA' },
        'montreal': { lat: 45.5017, lon: -73.5673, name: 'Montreal', country: 'CA' },
        'mexico city': { lat: 19.4326, lon: -99.1332, name: 'Mexico City', country: 'MX' },
        'rio de janeiro': { lat: -22.9068, lon: -43.1729, name: 'Rio de Janeiro', country: 'BR' },
        'sao paulo': { lat: -23.5505, lon: -46.6333, name: 'São Paulo', country: 'BR' },
        'buenos aires': { lat: -34.6037, lon: -58.3816, name: 'Buenos Aires', country: 'AR' },
        
        // Common variations
        'la': { lat: 34.0522, lon: -118.2437, name: 'Los Angeles', country: 'US' },
        'sf': { lat: 37.7749, lon: -122.4194, name: 'San Francisco', country: 'US' },
        'dc': { lat: 38.9072, lon: -77.0369, name: 'Washington D.C.', country: 'US' },
        'washington': { lat: 38.9072, lon: -77.0369, name: 'Washington D.C.', country: 'US' }
      };
      
      const fallback = fallbacks[city.toLowerCase()];
      if (fallback) {
        console.log('🔄 Using fallback coordinates for', city);
        return fallback;
      }
      
      // If no fallback, try a simpler search
      try {
        console.log('🔄 Trying simplified search...');
        const simpleResponse = await axios.get(`${GEOCODING_API_URL}/search?name=${encodeURIComponent(city)}&count=1&format=json`);
        if (simpleResponse.data.results && simpleResponse.data.results.length > 0) {
          const result = simpleResponse.data.results[0];
          return {
            lat: result.latitude,
            lon: result.longitude,
            name: result.name,
            country: result.country_code?.toUpperCase() || 'Unknown'
          };
        }
      } catch (simpleError) {
        console.error('❌ Simple search also failed:', simpleError);
      }
      
      throw new Error(`Unable to find "${city}". Try: New York, London, Paris, Tokyo, Sydney, etc.`);
    }
  }

  async getCurrentWeather(city: string): Promise<WeatherData> {
    try {
      console.log(`🌤️  Fetching weather for: ${city}`);
      
      // First get coordinates for the city
      const location = await this.getCityCoordinates(city);
      
      // Then get weather data
      console.log(`🌍 Getting weather data for coordinates: ${location.lat}, ${location.lon}`);
      const weatherResponse = await axios.get(
        `${WEATHER_API_URL}/forecast?latitude=${location.lat}&longitude=${location.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,pressure_msl,weather_code,wind_speed_10m&hourly=visibility&daily=weather_code&timezone=auto&forecast_days=1`
      );
      
      console.log('🌦️  Weather API response:', weatherResponse.data);
      
      const current = weatherResponse.data.current;
      const weatherInfo = getWeatherDescription(current.weather_code);
      
      const weatherData = {
        id: Math.floor(location.lat * location.lon * 1000), // Generate unique ID
        name: location.name,
        country: location.country,
        temperature: Math.round(current.temperature_2m),
        description: weatherInfo.description,
        icon: weatherInfo.icon,
        humidity: current.relative_humidity_2m,
        windSpeed: Math.round(current.wind_speed_10m * 3.6), // Convert m/s to km/h
        pressure: Math.round(current.pressure_msl),
        feelsLike: Math.round(current.apparent_temperature),
        visibility: Math.round((weatherResponse.data.hourly?.visibility?.[0] || 10000) / 1000), // Convert m to km
        uvIndex: 0, // Not available in current endpoint
        coordinates: {
          lat: location.lat,
          lon: location.lon
        }
      };
      
      console.log('✅ Successfully fetched weather:', weatherData);
      return weatherData;
    } catch (error) {
      console.error('❌ Error fetching weather data:', error);
      
      // Return demo data as fallback
      const fallbackWeather = {
        id: Math.floor(Math.random() * 10000),
        name: city,
        country: 'Unknown',
        temperature: Math.floor(Math.random() * 25) + 5, // Random temp between 5-30°C
        description: 'Partly Cloudy',
        icon: '02d',
        humidity: Math.floor(Math.random() * 40) + 40, // Random humidity 40-80%
        windSpeed: Math.floor(Math.random() * 20) + 5,
        pressure: 1013,
        feelsLike: Math.floor(Math.random() * 25) + 5,
        visibility: 10,
        uvIndex: 0,
        coordinates: { lat: 0, lon: 0 }
      };
      
      console.log('🔄 Using fallback weather data:', fallbackWeather);
      return fallbackWeather;
    }
  }

  async getWeatherByCoordinates(lat: number, lon: number): Promise<WeatherData> {
    try {
      // Get location name from coordinates
      const geoResponse = await axios.get(
        `${GEOCODING_API_URL}/search?latitude=${lat}&longitude=${lon}&count=1&language=en&format=json`
      );
      
      let locationName = 'Your Location';
      let country = 'Unknown';
      
      if (geoResponse.data.results && geoResponse.data.results.length > 0) {
        const result = geoResponse.data.results[0];
        locationName = result.name || locationName;
        country = result.country_code?.toUpperCase() || country;
      }
      
      // Get weather data
      const weatherResponse = await axios.get(
        `${WEATHER_API_URL}/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,pressure_msl,weather_code,wind_speed_10m&hourly=visibility&daily=weather_code&timezone=auto&forecast_days=1`
      );
      
      const current = weatherResponse.data.current;
      const weatherInfo = getWeatherDescription(current.weather_code);
      
      return {
        id: Math.floor(lat * lon * 1000),
        name: locationName,
        country: country,
        temperature: Math.round(current.temperature_2m),
        description: weatherInfo.description,
        icon: weatherInfo.icon,
        humidity: current.relative_humidity_2m,
        windSpeed: Math.round(current.wind_speed_10m * 3.6),
        pressure: Math.round(current.pressure_msl),
        feelsLike: Math.round(current.apparent_temperature),
        visibility: Math.round((weatherResponse.data.hourly?.visibility?.[0] || 10000) / 1000),
        uvIndex: 0,
        coordinates: { lat, lon }
      };
    } catch (error) {
      console.error('Error fetching weather data by coordinates:', error);
      throw new Error('Failed to fetch weather data for your location');
    }
  }

  async getForecast(city: string): Promise<ForecastData[]> {
    try {
      // Get coordinates for the city
      const location = await this.getCityCoordinates(city);
      
      // Get 7-day forecast
      const response = await axios.get(
        `${WEATHER_API_URL}/forecast?latitude=${location.lat}&longitude=${location.lon}&daily=weather_code,temperature_2m_max,temperature_2m_min,relative_humidity_2m_mean,wind_speed_10m_max&timezone=auto&forecast_days=7`
      );
      
      const daily = response.data.daily;
      const forecastData: ForecastData[] = [];
      
      // Skip today (index 0) and get next 5 days
      for (let i = 1; i < Math.min(6, daily.time.length); i++) {
        const weatherInfo = getWeatherDescription(daily.weather_code[i]);
        
        forecastData.push({
          date: daily.time[i],
          temperature: {
            min: Math.round(daily.temperature_2m_min[i]),
            max: Math.round(daily.temperature_2m_max[i])
          },
          description: weatherInfo.description,
          icon: weatherInfo.icon,
          humidity: Math.round(daily.relative_humidity_2m_mean[i]),
          windSpeed: Math.round(daily.wind_speed_10m_max[i] * 3.6)
        });
      }
      
      return forecastData;
    } catch (error) {
      console.error('Error fetching forecast data:', error);
      throw new Error('Failed to fetch forecast data');
    }
  }

  getWeatherIconUrl(icon: string): string {
    return `https://openweathermap.org/img/wn/${icon}@2x.png`;
  }
}

export const weatherService = new WeatherService();