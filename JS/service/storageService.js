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