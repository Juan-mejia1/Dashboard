// para consumir los datos de Open-Mateo

import { API_CONFIG } from "../config"; // importamos la variable que contiene la Url

/*
    Busca ciudades por nombre en la API de Geocodificación.
    Retorna un arreglo de coincidencias (puede ser vacío si no hay resultados).
 */
export async function buscarSitio(nombreCiudad) {
    //Aqui se obtiene c
    const params = new URLSearchParams({
        name:nombreCiudad,
        count: API_CONFIG.RESULTS_LIMIT,
        language: API_CONFIG.LENGUAGE,
        format:'json' 
    });   
}

const url = `${API_CONFIG.GEOCODING_URL}?${params.toString()}`;

try {
    const response = await fetch(url);

    if (!response.ok){
        throw new Error(`Error HTTP en geocodificación : ${response.status}`)
    }

    const data = await response.json();
    // Si Open-Meteo no encuentra la ciudad, no envía "results", por eso devolvemos []
    return data.results ??[];
} catch(error){
    console.error('Fallo al buscar ciudades:', error);
    throw new Error('No fue posible conectar con el servicio de búsqueda de ciudades.');
    }
