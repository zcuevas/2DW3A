fetch("https://jsonplaceholder.typicode.com/invalid-endpoint")
  .then(respuesta => respuesta.json()) // convierte la respuesta a JSON
  .then(datos => console.log(datos))    // usa los datos
  .catch(error => console.error("Error capturado:", error)); // maneja errores

