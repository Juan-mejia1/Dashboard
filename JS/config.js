export const API_CONFIG={
    GEOCODING_URL: 'https://geocoding-api.open-meteo.com/v1/search', //obtiene las coordenadas (lailud y longitud) de la ciudad
    WEATHER_URL: 'https://api.open-meteo.com/v1/forecast', // Obtiene el clima real usando las coordenadas
    RESULTS_LIMIT: 10,
    LENGUAGE: 'es'
};

export const STORAGE_KEYS= {
    HISTORY:'weather_dashboard_history',
    UNIT:'weather_dashboard-unit'
};

export const APP_RULES = {
    MIN_SEARCH_LENGTH: 2,
    MAX_HISTORY_ITEMS: 5,
    DEFAULT_UNIT: 'celsius'
};