import { STORAGE_KEYS } from "../config";

//obtenemos el historial de ciudades
// si no existen o el JSON está corrupto se limpia el error
// y retorna un arreglo vacio

export function obtenerHistorial(){
    try {
        const datosCrudos = localStorage.getItem(STORAGE_KEYS.HISTORY)
        if (!datosCrudos) return[];

        const parsed = JSON.parse(datosCrudos)
        
        //verificamos que sea un arreglo antes de devolverlo
        return Array.isArray(parsed)?parsed:[];

    }catch(error){
        console.warn('Datos del historial corruptos en localStorage, reiniciando:', error);
    return [];
    }
    

}

/**
 * Guarda una ciudad en el historial:
 * 1. Elimina cualquier registro previo con el mismo ID de ciudad (evita duplicados).
 * 2. Coloca la ciudad consultada en la primera posición.
 * 3. Recorta la lista al máximo permitido (5 elementos).
 */

export function guardarCiudadHitorial (){
    currentHistory = obtenerHistorial();

    // Filtramos por id único de Open-Meteo 
    const filtered = currentHistory.filter((item) => item.id !== city.id);

    // Guardamos solo los datos necesarios de la ciudad
    const cityEntry = {
    id: city.id,
    name: city.name,
    admin1: city.admin1 || '',
    country: city.country || '',
    latitude: city.latitude,
    longitude: city.longitude
    };

    const updatedHistory = [cityEntry, ...filtered].slice(0, APP_RULES.MAX_HISTORY_ITEMS);

    try {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updatedHistory));
    } catch (error) {
    console.error('No se pudo guardar el historial en localStorage:', error);
    }

    return updatedHistory;

}

/**
 * Elimina una ciudad específica del historial por su ID.
 */
export function removeCityFromHistory(cityId) {
    const currentHistory = getSearchHistory();
    const updatedHistory = currentHistory.filter((item) => item.id !== cityId);

    try {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updatedHistory));
    } catch (error) {
    console.error('No se pudo actualizar el historial tras eliminar:', error);
    }

    return updatedHistory;
}

/**
 * Obtiene la unidad de temperatura guardada ('celsius' o 'fahrenheit').
 */
export function getSavedUnit() {
    try {
    const unit = localStorage.getItem(STORAGE_KEYS.UNIT);
    return unit === 'fahrenheit' ? 'fahrenheit' : APP_RULES.DEFAULT_UNIT;
    } catch {
    return APP_RULES.DEFAULT_UNIT;
    }
}

/**
 * Guarda la preferencia de unidad de temperatura.
 */
export function saveUnit(unit) {
    try {
    localStorage.setItem(STORAGE_KEYS.UNIT, unit);
    } catch (error) {
    console.error('No se pudo guardar la unidad de temperatura:', error);
    }
}
