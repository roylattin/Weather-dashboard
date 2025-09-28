import { useState } from 'react';
import { Search, MapPin, Loader2 } from 'lucide-react';

interface SearchBarProps {
  onSearch: (city: string) => void;
  onLocationSearch: () => void;
  isLoading?: boolean;
}

const POPULAR_CITIES = [
  'New York', 'London', 'Paris', 'Tokyo', 'Sydney', 'Berlin', 
  'Los Angeles', 'Chicago', 'Miami', 'Toronto', 'Rome', 'Madrid'
];

export const SearchBar = ({ 
  onSearch, 
  onLocationSearch, 
  isLoading = false 
}: SearchBarProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim());
      setShowSuggestions(false);
    }
  };

  const handleCityClick = (city: string) => {
    setSearchTerm(city);
    onSearch(city);
    setShowSuggestions(false);
  };

  const filteredCities = POPULAR_CITIES.filter(city =>
    city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-container">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            placeholder="Search for a city..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            className="search-input"
            disabled={isLoading}
          />
          <button 
            type="submit" 
            className="search-submit"
            disabled={isLoading || !searchTerm.trim()}
          >
            {isLoading ? (
              <Loader2 className="loading-icon" size={16} />
            ) : (
              'Search'
            )}
          </button>
        </div>
        
        {showSuggestions && searchTerm && (
          <div className="search-suggestions">
            {filteredCities.slice(0, 6).map((city) => (
              <button
                key={city}
                type="button"
                className="suggestion-item"
                onClick={() => handleCityClick(city)}
              >
                {city}
              </button>
            ))}
          </div>
        )}
      </form>
      
      <button 
        onClick={onLocationSearch}
        className="location-btn"
        disabled={isLoading}
        title="Use current location"
      >
        <MapPin size={18} />
        <span>Current Location</span>
      </button>
      
      <div className="popular-cities">
        <span className="popular-label">Popular:</span>
        {POPULAR_CITIES.slice(0, 4).map((city) => (
          <button
            key={city}
            className="popular-city-btn"
            onClick={() => handleCityClick(city)}
            disabled={isLoading}
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
};