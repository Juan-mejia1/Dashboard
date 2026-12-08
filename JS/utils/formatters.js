//Aqui se limpian y se dan forma a los datos antes de mostrarlos en pantalla


// Open-Mateo nos envia texto en Formato ISO "2026-12-03T16:30"
export function formatLocalTime(isoDateTime){

    /*si el dato vieen vacio o no teien la separación entre la fecha y la hora "T"
        para que el programa no se rompa retornamos "--:--"
    */
    if(!isoDateTime || !isoDateTime.includes('T')){
        return "---:---";
    }
    
    // se crea un arreglo con e texto cortado por la T
    return isoDateTime.split('T')[1]; 
}

//Desesturcturación, Le pasamos propiedades como parametros
export function formatLocationLabel({name,admin1,country}){

    //.filtrer(Boleean) recorre el arreglo y elimina cualquier espacio vacio
    //el .join toma los elementos que fueron validos y los ppega en un solo texto para separarlos por una comma (,)
    return [name,admin1,country].filter(Boolean).join(', ')
}

// convertir la fecha en formato Día y mes
export function formatForecastDate(isoDate) {
    if (!isoDate) return '';
  // Agregamos 'T00:00:00' para evitar que JavaScript reste un día por diferencia horaria UTC
    const date = new Date(`${isoDate}T00:00:00`);
    return date.toLocaleDateString('es-ES',{
    weekday: 'short',
    day: 'numeric',
    month: 'short'
    });
}