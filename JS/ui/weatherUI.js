import { getWeatherDescription } from '../utils/weatherCodes.js';
import { formatLocalTime, formatLocationLabel, formatForecastDate } from '../utils/formatters.js';

// Referencias a los elementos principales del DOM
const elements = {
    searchBtn: document.getElementById('search-btn'),
    cityInput: document.getElementById('city-input'),
    statusContainer: document.getElementById('status-container'),
    cityOptionsContainer: document.getElementById('city-options-container'),
    cityOptionsList: document.getElementById('city-options-list'),
    currentWeatherCard: document.getElementById('current-weather-card'),
    extraFeatureCard: document.getElementById('extra-feature-card'),
    historyList: document.getElementById('history-list'),
    btnCelsius: document.getElementById('btn-celsius'),
    btnFahrenheit: document.getElementById('btn-fahrenheit')
};

