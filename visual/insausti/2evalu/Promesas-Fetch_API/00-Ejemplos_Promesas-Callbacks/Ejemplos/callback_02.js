
//Supongamos que estamos simulando una operación de base de datos que toma tiempo
// y luego ejecuta una función callback con el resultado:
function obtenerDatos(callback) {
    // Simulamos un retardo (como si estuviéramos haciendo una consulta a una base de datos)
    setTimeout(function() {
        const datos = { id: 1, nombre: "Juan", edad: 30 };
        callback(datos); // Pasamos los datos a la función callback
    }, 2000);
}

function procesarDatos(datos) {
    console.log(`ID: ${datos.id}, Nombre: ${datos.nombre}, Edad: ${datos.edad}`);
}

obtenerDatos(procesarDatos);

/* Explicación:

obtenerDatos simula obtener datos de una base de datos y luego pasa esos datos a la función callback procesarDatos.
setTimeout se usa para simular un retraso en la obtención de los datos. */

