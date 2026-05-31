const cancionesSucias = [
    "enigma", "rockstar", "enigma", "sky", 
    "thunder", "rockstar", "paradise", "sky"
];

// FASE 1: Limpiar duplicados
function limpiarPlaylist(array) {
    let nuevoArreglo = [];
    for(let i = 0; i < array.length; i++) {
        if(nuevoArreglo.includes(array[i]) === false) {
            nuevoArreglo.push(array[i]);
        }
    }
    return nuevoArreglo;
}

// FASE 2: Formatear mayúsculas selectivas
function formatearCanciones(lista) {
    let listaNueva = [];
    for(let i = 0; i < lista.length; i++) {
        if(lista[i].length < 6) {
            listaNueva.push(lista[i].toUpperCase());
        } else {
            listaNueva.push(lista[i]);
        }
    }
    return listaNueva;
}

// FASE 3: Encontrar el récord de letras
function obtenerCancionMasLarga(lista) {
    let nuevoArreglo = lista[0];
    for(let i = 0; i < lista.length; i++){
        if(lista[i].length > nuevoArreglo.length){
            nuevoArreglo = lista[i];
        }
    }
    return nuevoArreglo;
}





let playlistLimpia = limpiarPlaylist(cancionesSucias);
let playlistFormateada = formatearCanciones(playlistLimpia);
let hitDelAnio = obtenerCancionMasLarga(playlistFormateada);

console.log("Fase 1 (Limpia):", playlistLimpia);
// Muestra: ["enigma", "rockstar", "sky", "thunder", "paradise"]

console.log("Fase 2 (Formateada):", playlistFormateada);
// Muestra: ["ENIGMA", "rockstar", "SKY", "thunder", "paradise"]

console.log("Fase 3 (La más larga):", hitDelAnio);
// Muestra: "rockstar" o "paradise" (ambas tienen el récord de 8 letras)