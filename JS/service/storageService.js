import { STORAGE_KEYS, APP_RULES } from "../config.js";

//obtenemos el historial de ciudades
// si no existen o el JSON está corrupto se limpia el error
// y retorna un arreglo vacio

export function getSearchHistory(){
    try {
        const datosCrudos = localStorage.getItem(STORAGE_KEYS.HISTORY)//Aqui nos dirigimos al local storage del navegador 
        //y obtenemos el historial de busqueda
        //local estorage solo guarda texto, por lo que datosCrudos es un string, por eso lo convertimos a un arreglo con JSON.parse
        if (!datosCrudos) return[];

        //aqui convertimos el string a un arreglo
        // si alguien daña manualmente el texto pasa al catch y se limpia el historial
        const parsed = JSON.parse(datosCrudos)
        
        //verificamos que sea un arreglo antes de devolverlo
        // se usa el operador ternario, true o false, si es true devuelve parsed, si es false devuelve un arreglo vacio
        return Array.isArray(parsed)?parsed:[];

    }catch(error){
        //se lanza este error por consola para no frenar el sistema 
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

export function saveCityToHistory(city) {
    const currentHistory = getSearchHistory();//primero se lee el historial actual

    /* aqui filtramos el historial y solo dejamos pasar 
    ***las ciudades que no tengan el mismo id de la ciudad que se esta guardando, para evitar duplicados
    */
    const filtered = currentHistory.filter((item) => item.id !== city.id);

    // Guardamos solo los datos necesarios de la ciudad para cuando el usuario quiera ver el historial y consultar el clima de nuevo
    const cityEntry = {
        id: city.id,
        name: city.name,
        admin1: city.admin1 || '',
        country: city.country || '',
        latitude: city.latitude,
        longitude: city.longitude
    };


    /*
    **Aqui se crea un nuevo arreglo donde cityentry es la ciudad recien buscada y queda de primera
    **Luego el operador ...(spread) toma los elementos del arreglo filtered y los agrega al nuevo arreglo
    ** el operador slice corta el arreglo desde 0 hasta 5(asegurando que solo se guarden 5 elementos)
    */
    const updatedHistory = [cityEntry, ...filtered].slice(0, APP_RULES.MAX_HISTORY_ITEMS);

    try {
        //convierte el arreglo a un tecto utilizando JSON.stingFly y lo guarda en el local storage
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updatedHistory));
    } catch (error) {
    console.error('No se pudo guardar el historial en localStorage:', error);
    }

    return updatedHistory;//devuelve la lista nueva para mostrarla en pantalla sin tener que leer el local storage de nuevo

}

/**
 * Elimina una ciudad específica del historial por su ID.
 */
export function removeCityFromHistory(cityId) {
    // primero se lee el historial actual
    const currentHistory = getSearchHistory();
    //se filtra dejando pasar solo las ciudades que no tengan el mismo id de la ciudad que se quiere eliminar
    const updatedHistory = currentHistory.filter((item) => item.id !== cityId);


    try {
    //vuelve a guardar el historial actualizado en el local storage
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updatedHistory));
    } catch (error) {
    console.error('No se pudo actualizar el historial tras eliminar:', error);
    }

    return updatedHistory;//devuelve la lista nueva para mostrarla en pantalla sin tener que leer el local storage de nuevo
}

/**
 * Funciones de preferencias
 * Obtiene la unidad de temperatura guardada ('celsius' o 'fahrenheit').
*/
export function getSavedUnit() {

    try {
        //lee la unidad de temperatura guardada en el local storage
        const unit = localStorage.getItem(STORAGE_KEYS.UNIT);
        //si la unidad es 'fahrenheit' la devuelve, sino devuelve la unidad por defecto (celsius)
        return unit === 'fahrenheit' ? 'fahrenheit' : APP_RULES.DEFAULT_UNIT;
    } catch {
        // en caso de error al leer el local storage, devuelve la unidad por defecto
        return APP_RULES.DEFAULT_UNIT;
    }
}

/**
 * Guarda la preferencia de unidad de temperatura en el local storage.
 */
export function saveUnit(unit) {
    try {
    localStorage.setItem(STORAGE_KEYS.UNIT, unit);
    } catch (error) {
    console.error('No se pudo guardar la unidad de temperatura:', error);
    }
}
