
// Ejemplo de uso de callbacks en JavaScript
// Definimos una función que recibe un nombre y un callback->que es una funcion y la llama despues de saludar

function saludar(nombre, callback) {
    console.log(`Hola, ${nombre}!`);
    // Llamamos a la función callback cuando terminamos de saludar
    callback();
}

function despedirse() {
    console.log("¡Hasta luego!");
}

saludar("Carlos", despedirse);