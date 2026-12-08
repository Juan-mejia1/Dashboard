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


/**
 * Renderiza la lista de opciones cuando una búsqueda devuelve varias ciudades.
 * Recibe un callback (onSelectCity) que se ejecutará cuando el usuario elija una.
 */
export function renderCityOptions(cities, onSelectCity) {
    elements.cityOptionsList.innerHTML = '';

    cities.forEach((city) => {
        const li = document.createElement('li');
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'city-option-btn';

        const subtitle = [city.admin1, city.country].filter(Boolean).join(', ');
        button.innerHTML = `
        <strong>${city.name}</strong>
        ${subtitle ? `<span>${subtitle}</span>` : ''}
        `;

        button.addEventListener('click', () => onSelectCity(city));
        li.appendChild(button);
        elements.cityOptionsList.appendChild(li);
    });

    elements.cityOptionsContainer.hidden = false;
}

export function hideCityOptions() {
    elements.cityOptionsContainer.hidden = true;
    elements.cityOptionsList.innerHTML = '';
}

/**
 * Dibuja la tarjeta principal con el clima actual de la ciudad seleccionada.
 */
export function renderCurrentWeather(city, weatherData, unit) {
    const { current } = weatherData;
    const unitSymbol = unit === 'fahrenheit' ? '°F' : '°C';
    const regionAndCountry = [city.admin1, city.country].filter(Boolean).join(', ');
    const description = getWeatherDescription(current.weather_code);
    const localTime = formatLocalTime(current.time);

    elements.currentWeatherCard.innerHTML = `
    <div class="weather-header">
        <h2>${city.name}</h2>
        ${regionAndCountry ? `<p class="location-subtitle">${regionAndCountry}</p>` : ''}
    </div>
    <div class="weather-main">
        <p class="temperature">${Math.round(current.temperature_2m)} ${unitSymbol}</p>
        <p class="weather-desc">${description}</p>
    </div>
    <div class="weather-details">
        <p><strong>Viento:</strong> ${current.wind_speed_10m} km/h</p>
        <p><strong>Hora de la medición:</strong> ${localTime}</p>
    </div>
    `;

    elements.currentWeatherCard.hidden = false;
}

/**
 * Reto adicional #2: Renderiza el pronóstico de los próximos 5 días (máxima y mínima).
 */
export function renderForecast5Days(dailyData, unit) {
    if (!dailyData || !dailyData.time) {
    elements.extraFeatureCard.hidden = true;
    return;
    }


    const unitSymbol = unit === 'fahrenheit' ? '°F' : '°C';

  // Construimos cada día recorriendo los arreglos paralelos que entrega Open-Meteo
    const daysHtml = dailyData.time.map((dateStr, index) => {
    const formattedDate = formatForecastDate(dateStr);
    const description = getWeatherDescription(dailyData.weather_code[index]);
    const maxTemp = Math.round(dailyData.temperature_2m_max[index]);
    const minTemp = Math.round(dailyData.temperature_2m_min[index]);

    return `
        <li class="forecast-item">
        <span class="forecast-date">${formattedDate}</span>
        <span class="forecast-desc">${description}</span>
        <span class="forecast-temps">
        <strong>Máx:</strong> ${maxTemp}${unitSymbol} / <strong>Mín:</strong> ${minTemp}${unitSymbol}
        </span>
        </li>
    `;
    }).join('');

    elements.extraFeatureCard.innerHTML = `
    <h3>Pronóstico próximos 5 días</h3>
    <ul class="forecast-list">
        ${daysHtml}
    </ul>
    `;

    elements.extraFeatureCard.hidden = false;
}

/**
 * Renderiza el historial de búsquedas recientes con eventos para consultar y eliminar.
 */
export function renderHistory(historyList, onSelectHistoryCity, onDeleteHistoryCity) {
    elements.historyList.innerHTML = '';

    if (historyList.length === 0) {
    elements.historyList.innerHTML = '<li class="empty-history">No hay búsquedas recientes.</li>';
    return;
    }

    historyList.forEach((city) => {
    const li = document.createElement('li');
    li.className = 'history-item';

    const selectBtn = document.createElement('button');
    selectBtn.type = 'button';
    selectBtn.className = 'history-select-btn';
    selectBtn.textContent = formatLocationLabel({
        name: city.name,
        admin1: city.admin1,
        country: city.country
    });
    selectBtn.addEventListener('click', () => onSelectHistoryCity(city));

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'history-delete-btn';
    deleteBtn.textContent = 'Eliminar';
    deleteBtn.addEventListener('click', () => onDeleteHistoryCity(city.id));

    li.appendChild(selectBtn);
    li.appendChild(deleteBtn);
    elements.historyList.appendChild(li);
    });
}

/**
 * Actualiza el estado visual activo de los botones °C y °F.
 */
export function updateUnitButtons(activeUnit) {
    elements.btnCelsius.classList.toggle('active', activeUnit === 'celsius');
    elements.btnFahrenheit.classList.toggle('active', activeUnit === 'fahrenheit');
}