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

/**
 * Controla el estado visual de carga y bloquea/desbloquea el botón de búsqueda.
 */
export function setLoadingState(isLoading, message = 'Consultando...') {
    elements.searchBtn.disabled = isLoading;
    elements.cityInput.disabled = isLoading;
    elements.searchBtn.textContent = isLoading ? 'Buscando...' : 'Buscar';

    if (isLoading) {
        showStatusMessage(message, 'loading');
    } else {
        clearStatusMessage();
    }
}

/**
 * Muestra mensajes informativos o de error en pantalla.
 */
export function showStatusMessage(message, type = 'error') {
    elements.statusContainer.innerHTML = `<p class="status-msg status-${type}">${message}</p>`;
}

export function clearStatusMessage() {
    elements.statusContainer.innerHTML = '';
}
