import type { ForecastData } from '../services/weatherService';
import { Calendar, Droplets, Wind } from 'lucide-react';

interface ForecastCardProps {
  forecast: ForecastData[];
  isLoading?: boolean;
}

export const ForecastCard = ({ forecast, isLoading = false }: ForecastCardProps) => {
  if (isLoading) {
    return (
      <div className="forecast-card">
        <h3 className="forecast-title">
          <Calendar size={18} />
          5-Day Forecast
        </h3>
        <div className="forecast-loading">
          <div className="loading-spinner"></div>
          <p>Loading forecast...</p>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  return (
    <div className="forecast-card">
      <h3 className="forecast-title">
        <Calendar size={18} />
        5-Day Forecast
      </h3>
      
      <div className="forecast-list">
        {forecast.map((day, index) => (
          <div key={index} className="forecast-item">
            <div className="forecast-date">
              {formatDate(day.date)}
            </div>
            
            <div className="forecast-weather">
              <img 
                src={`https://openweathermap.org/img/wn/${day.icon}.png`}
                alt={day.description}
                className="forecast-icon"
              />
              <span className="forecast-description">{day.description}</span>
            </div>
            
            <div className="forecast-temp">
              <span className="temp-high">{day.temperature.max}°</span>
              <span className="temp-low">{day.temperature.min}°</span>
            </div>
            
            <div className="forecast-details">
              <div className="forecast-detail">
                <Droplets size={12} />
                <span>{day.humidity}%</span>
              </div>
              <div className="forecast-detail">
                <Wind size={12} />
                <span>{day.windSpeed}km/h</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};