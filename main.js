const btnNo = document.getElementById("btn-no");
const btnSi = document.getElementById("btn-si");

// Función para mover el botón "No"
function moverBotonNo() {
  // En cuanto se le pasa el mouse por encima, cambia a 'fixed' para poder escapar por toda la pantalla
  if (btnNo.style.position !== "fixed") {
    btnNo.style.position = "fixed";
  }

  // Calculamos límites restando el tamaño del botón y un margen seguro para que no se salga de la pantalla
  const x = Math.random() * (window.innerWidth - btnNo.offsetWidth - 40);
  const y = Math.random() * (window.innerHeight - btnNo.offsetHeight - 40);
  
  // Aplicamos la nueva posición asegurando un mínimo de 20px de los bordes izquierdo/superior
  btnNo.style.left = `${Math.max(20, x)}px`;
  btnNo.style.top = `${Math.max(20, y)}px`;
}

// Se activa al pasar el mouse (PC) o tocarlo (Móvil)
btnNo.addEventListener("mouseenter", moverBotonNo);
btnNo.addEventListener("touchstart", (e) => {
  e.preventDefault(); // Evita el clic accidental en móviles
  moverBotonNo();
});

// Redirección al WhatsApp de Perú
btnSi.addEventListener("click", () => {
  const telefono = "51928075384"; 
  const mensaje = encodeURIComponent("¡Hola! Esta bien Hablemos. 😊");
  const urlWhatsapp = `https://api.whatsapp.com/send?phone=${telefono}&text=${mensaje}`;
  window.open(urlWhatsapp, "_blank");
});

const musica = document.getElementById("musica-fondo");

// Función para arrancar la música de forma segura
function iniciarMusica() {
  // Bajamos un poquito el volumen para que no asuste (0.5 es 50%)
  musica.volume = 0.4; 
  
  musica.play().then(() => {
    // Si la música arranca con éxito, removemos los detectores para que no se reinicie la canción
    document.removeEventListener("click", iniciarMusica);
    document.removeEventListener("mouseenter", iniciarMusica);
    document.removeEventListener("touchstart", iniciarMusica);
  }).catch(error => {
    console.log("El navegador bloqueó el autoplay temporalmente:", error);
  });
}

// Escuchamos cualquier acción en la pantalla para activar el audio al instante
document.addEventListener("click", iniciarMusica);
document.addEventListener("mouseenter", iniciarMusica);
document.addEventListener("touchstart", iniciarMusica);