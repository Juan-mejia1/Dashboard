//Aqui se limpian y se dan forma a los datos antes de mostrarlos en pantalla


// Open-Mateo nos envia texto en Formato ISO "2026-12-03T16:30"
export function horaLocal(isoDateTime){

    /*si el dato vieen vacio o no teien la separación entre la fecha y la hora "T"
        para que el programa no se rompa retornamos "--:--"
    */
    if(!isoDateTime || !isoDateTime.includes('T')){
        return "---:---";
    }
    
    // se crea un arreglo con e texto cortado por la T
    return isoDateTime.split('T')[1]; 
}

export function formatoLocal({name,admin1,country}){

    return [name,admin1,country].filter(Boolean).join(', ')
}