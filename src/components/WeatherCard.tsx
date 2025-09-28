import type { WeatherData } from '../services/weatherService';
import { 
  Droplets, 
  Wind, 
  Gauge, 
  Eye, 
  MapPin,
  Heart,
  HeartOff
} from 'lucide-react';

interface WeatherCardProps {
  weather: WeatherData;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
}

export const WeatherCard = ({ 
  weather, 
  isFavorite = false,
  onToggleFavorite 
}: WeatherCardProps) => {
  return (
    <div className="weather-card">
      <div className="weather-card-header">
        <div className="location-info">
          <div className="location-name">
            <MapPin className="location-icon" size={16} />
            <h2>{weather.name}, {weather.country}</h2>
          </div>
          {onToggleFavorite && (
            <button 
              className="favorite-btn"
              onClick={onToggleFavorite}
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              {isFavorite ? 
                <Heart className="favorite-icon active" size={20} /> : 
                <HeartOff className="favorite-icon" size={20} />
              }
            </button>
          )}
        </div>
      </div>

      <div className="weather-main">
        <div className="temperature-section">
          <img 
            src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
            alt={weather.description}
            className="weather-icon"
          />
          <div className="temperature-info">
            <span className="temperature">{weather.temperature}°C</span>
            <span className="description">{weather.description}</span>
            <span className="feels-like">Feels like {weather.feelsLike}°C</span>
          </div>
        </div>
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <Droplets className="detail-icon" size={18} />
          <div className="detail-content">
            <span className="detail-label">Humidity</span>
            <span className="detail-value">{weather.humidity}%</span>
          </div>
        </div>

        <div className="detail-item">
          <Wind className="detail-icon" size={18} />
          <div className="detail-content">
            <span className="detail-label">Wind Speed</span>
            <span className="detail-value">{weather.windSpeed} km/h</span>
          </div>
        </div>

        <div className="detail-item">
          <Gauge className="detail-icon" size={18} />
          <div className="detail-content">
            <span className="detail-label">Pressure</span>
            <span className="detail-value">{weather.pressure} hPa</span>
          </div>
        </div>

        <div className="detail-item">
          <Eye className="detail-icon" size={18} />
          <div className="detail-content">
            <span className="detail-label">Visibility</span>
            <span className="detail-value">{weather.visibility} km</span>
          </div>
        </div>
      </div>
    </div>
  );
};