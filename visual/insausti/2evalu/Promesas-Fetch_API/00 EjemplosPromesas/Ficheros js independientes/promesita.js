function obtenerMensaje() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Datos disponibles");
    }, 1500);
  });
}

console.log("Antes de pedir los datos");

const promesa = obtenerMensaje();
console.log(promesa);

promesa.then((mensaje) => {
  console.log(mensaje);
});

console.log("El programa sigue ejecutándose");