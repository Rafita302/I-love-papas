const titulo = document.querySelector("#titulo");
const salida = document.querySelector("#salida");
const boton = document.querySelector("#boton");

let clicks = 0;

boton.addEventListener("click", () => {
 clicks++;
 titulo.textContent = "¡Gracias! Ahora me debés: ";
 salida.textContent = `${clicks} papa${clicks === 1 ? "" : "s"}.`;
 console.log("Número de papas", clicks);
});


