//Aqui se limpian y se dan forma a los datos antes de mostrarlos en pantalla

export function horaLocal(isoDateTime){
    if(!isoDateTime || !isoDateTime.includes('T')){
        return "---:---";
    }
    
    return isoDateTime.split('T')[1];
}

export function formatoLocal({name,admin1,country}){

    return [name,admin1,country].filter(Boolean).join(', ')
}