export const API_CONFIG={
    GEOCODING_URL: 'https://geocoding-api.open-meteo.com/v1/search', //obtiene las coordenadas (lailud y longitud) de la ciudad
    WEATHER_URL: 'https://api.open-meteo.com/v1/forecast', // Obtiene el clima real usando las coordenadas
    RESULTS_LIMIT: 10,
    LENGUAGE: 'es'
};

export const STORAGE_KEYS= { //Para el local storage
    HISTORY:'weather_dashboard_history', // para guardar el historial de busqueda
    UNIT:'weather_dashboard-unit'// para almacenar la temperatura consultada
};

export const APP_RULES = {
    MIN_SEARCH_LENGTH: 3, //minimo de caractares para la busqueda
    MAX_HISTORY_ITEMS: 5, // maximo de items en el historial
    DEFAULT_UNIT: 'celsius' // unidad por defecto, si el usuario no elige
};