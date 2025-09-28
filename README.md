# 🌤️ Weather Dashboard# React + TypeScript + Vite



A modern, responsive weather application built with React, TypeScript, and Vite. Get real-time weather data for cities worldwide with a beautiful, intuitive interface.This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.



![Weather Dashboard](https://img.shields.io/badge/React-19.1.1-blue?logo=react)Currently, two official plugins are available:

![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue?logo=typescript)

![Vite](https://img.shields.io/badge/Vite-7.1.7-purple?logo=vite)- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh

- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## ✨ Features

## React Compiler

- 🌍 **Real-time Weather Data** - Powered by Open-Meteo API (completely free!)

- 🔍 **Smart City Search** - Search any city worldwide with autocomplete suggestionsThe React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

- 📍 **Geolocation Support** - Get weather for your current location instantly

- ⭐ **Favorites System** - Save your favorite cities for quick access## Expanding the ESLint configuration

- 📊 **5-Day Forecast** - Detailed weather predictions with charts

- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobileIf you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

- 🎨 **Modern UI** - Beautiful glassmorphism design with smooth animations

- ⚡ **Lightning Fast** - Built with Vite for optimal performance```js

- 🔄 **Smart Fallbacks** - Works even when APIs are slow or unavailableexport default defineConfig([

  globalIgnores(['dist']),

## 🚀 Quick Start  {

    files: ['**/*.{ts,tsx}'],

### Prerequisites    extends: [

- Node.js (v18+ recommended)      // Other configs...

- npm or yarn

      // Remove tseslint.configs.recommended and replace with this

### Installation      tseslint.configs.recommendedTypeChecked,

      // Alternatively, use this for stricter rules

1. **Clone the repository**      tseslint.configs.strictTypeChecked,

   ```bash      // Optionally, add this for stylistic rules

   git clone https://github.com/YOUR_USERNAME/weather-dashboard.git      tseslint.configs.stylisticTypeChecked,

   cd weather-dashboard

   ```      // Other configs...

    ],

2. **Install dependencies**    languageOptions: {

   ```bash      parserOptions: {

   npm install        project: ['./tsconfig.node.json', './tsconfig.app.json'],

   ```        tsconfigRootDir: import.meta.dirname,

      },

3. **Start development server**      // other options...

   ```bash    },

   npm run dev  },

   ```])

```

4. **Open your browser**

   Navigate to `http://localhost:5173`You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:



## 🛠️ Available Scripts```js

// eslint.config.js

- `npm run dev` - Start development serverimport reactX from 'eslint-plugin-react-x'

- `npm run build` - Build for productionimport reactDom from 'eslint-plugin-react-dom'

- `npm run preview` - Preview production build locally

- `npm run lint` - Run ESLintexport default defineConfig([

  globalIgnores(['dist']),

## 🏗️ Tech Stack  {

    files: ['**/*.{ts,tsx}'],

- **Frontend Framework:** React 19.1.1    extends: [

- **Language:** TypeScript 5.8.3      // Other configs...

- **Build Tool:** Vite 7.1.7      // Enable lint rules for React

- **Styling:** CSS3 with CSS Variables      reactX.configs['recommended-typescript'],

- **HTTP Client:** Axios      // Enable lint rules for React DOM

- **Icons:** Lucide React      reactDom.configs.recommended,

- **Weather API:** Open-Meteo (free, no API key required)    ],

- **Geocoding:** Open-Meteo Geocoding API    languageOptions: {

      parserOptions: {

## 🌍 API Usage        project: ['./tsconfig.node.json', './tsconfig.app.json'],

        tsconfigRootDir: import.meta.dirname,

This app uses the **Open-Meteo API**, which is:      },

- ✅ **Completely free**      // other options...

- ✅ **No API key required**    },

- ✅ **No rate limits**  },

- ✅ **High-quality weather data**])

- ✅ **Global coverage**```


### Supported Features
- Current weather conditions
- 7-day weather forecasts
- Hourly forecasts
- Multiple weather parameters (temperature, humidity, wind, pressure)
- Global city search and geocoding

## 📱 Usage

### Search for Weather
1. Type a city name in the search bar
2. Select from autocomplete suggestions
3. Click search or press Enter

### Use Current Location
1. Click the "Current Location" button
2. Allow location access when prompted
3. Get instant weather for your area

### Manage Favorites
1. Click the heart icon on any weather card
2. Access favorites from the favorites section
3. Remove by clicking the heart again

### Popular Cities
Quick access buttons for major cities:
- New York, London, Paris, Tokyo

## 🎨 Features in Detail

### 🔍 Smart Search
- Real-time search suggestions
- Handles city name variations (NYC → New York)
- 40+ built-in fallback cities for reliability
- Intelligent result filtering (prioritizes populated places)

### 📊 Weather Data
- **Current Conditions:** Temperature, humidity, wind speed, pressure
- **Extended Forecasts:** 5-day detailed predictions
- **Visual Elements:** Weather icons, condition descriptions
- **Units:** Metric system (Celsius, km/h, hPa)

### 💾 Data Persistence
- Favorites saved to localStorage
- Survives browser restarts
- No account required

### 🎯 Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interface
- Optimized for all screen sizes

## 🔧 Customization

### Adding New Cities
Edit `src/services/weatherService.ts` to add more fallback cities:

```typescript
const fallbacks = {
  'your-city': { lat: 0.0, lon: 0.0, name: 'Your City', country: 'XX' }
};
```

### Styling
Main styles are in `src/App.css`. The app uses CSS custom properties for easy theming.

### API Configuration
The app uses Open-Meteo by default. To use different APIs, modify `src/services/weatherService.ts`.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Open-Meteo](https://open-meteo.com/) for providing free weather data
- [Lucide](https://lucide.dev/) for beautiful icons
- [Vite](https://vitejs.dev/) for blazing fast development experience

## 📧 Contact

Feel free to reach out if you have questions or suggestions!

---

**Built with ❤️ using React + TypeScript + Vite**