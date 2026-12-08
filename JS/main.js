import { APP_RULES } from './config.js';
import { searchCities, fetchCurrentWeather } from './api/weatherApi.js';
import {
    getSearchHistory,
    saveCityToHistory,
    removeCityFromHistory,
    getSavedUnit,
    saveUnit
} from './service/storageService.js';
import {
    setLoadingState,
    showStatusMessage,
    clearStatusMessage,
    renderCityOptions,
    hideCityOptions,
    renderCurrentWeather,
    renderForecast5Days,
    renderHistory,
    updateUnitButtons
} from './ui/weatherUI.js';

// Estado en memoria (RAM) de la aplicación
const state = {
    currentCity: null,
    currentUnit: getSavedUnit()
};

// Elementos que disparan eventos principales
const searchForm = document.getElementById('search-form');
const cityInput = document.getElementById('city-input');
const btnCelsius = document.getElementById('btn-celsius');
const btnFahrenheit = document.getElementById('btn-fahrenheit');

/**
 * Inicializa la aplicación al cargar la página:
 * - Marca la unidad guardada (°C o °F)
 * - Dibuja el historial guardado en localStorage
 */
function initApp() {
    updateUnitButtons(state.currentUnit);
    refreshHistoryUI();
}

/**
 * Lee el historial actualizado y lo vuelve a pintar conectando sus eventos.
 */
function refreshHistoryUI() {
    const history = getSearchHistory();
    renderHistory(history, handleSelectCity, handleDeleteHistoryItem);
}

/**
 * Maneja el envío del formulario de búsqueda.
 */
async function handleSearchSubmit(event) {
  event.preventDefault(); // Evita que la página se recargue al enviar el formulario

    const query = cityInput.value.trim();

  // Validación Requisito 1: no vacío, no solo espacios, mínimo 2 caracteres
    if (query.length < APP_RULES.MIN_SEARCH_LENGTH) {
        showStatusMessage(`Escribe al menos ${APP_RULES.MIN_SEARCH_LENGTH} caracteres.`, 'error');
        return;
    }

    hideCityOptions();
    setLoadingState(true, 'Buscando ciudades...');

    try {
        const cities = await searchCities(query);

        if (cities.length === 0) {
        setLoadingState(false);
        showStatusMessage('No se encontró ninguna ciudad con ese nombre.', 'error');
        return;
        }

        // Si solo hay una coincidencia exacta, consultamos su clima directamente
        if (cities.length === 1) {
        await loadWeatherForCity(cities[0]);
        return;
        }

        // Requisito 2: Si hay varios resultados, dejamos que el usuario elija
        setLoadingState(false);
        renderCityOptions(cities, handleSelectCity);
    } catch (error) {
        setLoadingState(false);
        showStatusMessage(error.message, 'error');
    }
}

/**
 * Se ejecuta cuando el usuario elige una ciudad (de la lista de opciones o del historial).
 */
async function handleSelectCity(city) {
    hideCityOptions();
    await loadWeatherForCity(city);
}

/**
 * Consulta el clima actual y el pronóstico de 5 días para una ciudad específica,
 * guarda en el historial y actualiza toda la interfaz.
 */
async function loadWeatherForCity(city) {
    setLoadingState(true, 'Cargando información del clima...');

    try {
        const weatherData = await fetchCurrentWeather(
        city.latitude,
        city.longitude,
        state.currentUnit
    );

    // Guardamos la ciudad activa en RAM (útil si el usuario cambia luego entre °C y °F)
    state.currentCity = city;

    // Guardamos en localStorage y refrescamos la lista visual del historial
    saveCityToHistory(city);
    refreshHistoryUI();

    // Renderizamos clima actual y el pronóstico de 5 días (Reto #2)
    renderCurrentWeather(city, weatherData, state.currentUnit);
    renderForecast5Days(weatherData.daily, state.currentUnit);

    setLoadingState(false);
    } catch (error) {
        setLoadingState(false);
        showStatusMessage(error.message, 'error');
    } 
}

/**
 * Elimina un elemento individual del historial.
 */
function handleDeleteHistoryItem(cityId) {
    removeCityFromHistory(cityId);
    refreshHistoryUI();
}

/**
 * Cambia la unidad de temperatura (°C / °F), la guarda en localStorage
 * y si ya hay una ciudad cargada en pantalla, vuelve a consultar con la nueva unidad.
 */
async function handleUnitChange(newUnit) {
    if (state.currentUnit === newUnit) return;

    state.currentUnit = newUnit;
    saveUnit(newUnit);
    updateUnitButtons(newUnit);

  // Si ya estamos viendo el clima de una ciudad, actualizamos sus valores inmediatamente
    if (state.currentCity) {
        await loadWeatherForCity(state.currentCity);
    }
}

// Registro de eventos (Listeners)
searchForm.addEventListener('submit', handleSearchSubmit);
btnCelsius.addEventListener('click', () => handleUnitChange('celsius'));
btnFahrenheit.addEventListener('click', () => handleUnitChange('fahrenheit'));

// Arranque de la aplicación
initApp();