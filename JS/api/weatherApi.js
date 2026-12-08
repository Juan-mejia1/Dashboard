// para consumir los datos de Open-Mateo

import { API_CONFIG } from "../config.js"; // importamos la variable que contiene la Url

/*
    Busca ciudades por nombre en la API de Geocodificación.
    Retorna un arreglo de coincidencias (puede ser vacío si no hay resultados).
 */
export async function searchCities(nombreCiudad){
        const params = new URLSearchParams({ //parametros para la API 
            //le pasamos los parametros para el arreglo que nos regresa a API
            name:nombreCiudad, 
            count: API_CONFIG.RESULTS_LIMIT,
            language: API_CONFIG.LANGUAGE,
            format:'json' 
        });   


    /*Aqui se une la direccon que obtiene las coordenas 
        * con los parametros de arriba
        despues del signo ? se lle indica al servidor los datos adicionales de la petición
    */
    const url = `${API_CONFIG.GEOCODING_URL}?${params.toString()}`;

    try {
        const response = await fetch(url);//buscamos los datos

        //segun el resultado de la consulta
        if (!response.ok){
            //excepcion por si ocurre un error para saltar al catch
            throw new Error(`Error HTTP en geocodificación : ${response.status}`)
        }

        //Convertimos los datos obtenidos en un objeto
        const data = await response.json();

        //results es donde Open-Mateo guarda las ciudades
        // Si Open-Meteo no encuentra la ciudad, no envía "results", por eso devolvemos []
        return data.results ??[];
    } catch(error){
        throw new Error('No fue posible conectar con el servicio de búsqueda de ciudades.');
        }
}

    // aqui se obtiene el clima utilizando las coordenadas( latitud y longitud)
export async function fetchCurrentWeather(latitude,longitude, unit = "celsius"){
    const params = new URLSearchParams({
        latitude,
        longitude,
        current: "temperature_2m,wind_speed_10m,weather_code",
        daily: "weather_code,temperature_2m_max,temperature_2m_min",
        forecast_days:5,
        temperature_unit:unit,
        wind_speed_unit:"kmh",
        timezone:"auto"
    });

    const url = `${API_CONFIG.WEATHER_URL}?${params.toString()}`;

    try{
        const response = await fetch(url);
        if (!response.ok){
            throw new Error(`Error al consultar clima: ${response.status}`);
        }

        //Como los datos vienen curdos los convertimos a un objeto
        const data = await response.json();
        
        return data;
    }catch(Error){
        throw new Error("No fue posible obtener el clima, intenta de nuevo o más tarde")
    }
    
}

