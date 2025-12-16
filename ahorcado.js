let nombre = "";
let puntaje = 0;
let participantes = JSON.parse(localStorage.getItem("participantes")) || [];

const palabras = [
  { 
    clave: "WMI", 
    pista: "9GAMM6100AB200464 es un VIN de un vehículo, así las cosas los dígitos 9GA se le denomina: ____"
  },
  { 
    clave: "Digito de verificacion", 
    pista: "9GAMM6100AB200464 es un VIN de un vehículo, así las cosas el noveno dígito se le denomina: ____"
  },
  { 
    clave: "Atributos del vehiculo", 
    pista: "9GAMM6100AB200464 es un VIN de un vehículo, así las cosas los dígitos MM610 se le denomina: ____"
  },
  { 
    clave: "Decimo digito", 
    pista: "9GAMM6100AB200464 es un VIN de un vehículo, así las cosas el año de fabricación es el que está ubicado como: ____"
  },
  { 
    clave: "Automovil antiguo", 
    pista: "Automotor que haya cumplido 35 años y que conserve sus especificaciones y características originales de fábrica, presentación y funcionamiento."
  },
  { 
    clave: "Camion tractor", 
    pista: "Vehículo automotor destinado a arrastrar uno o varios semirremolques o remolques, equipado con acople adecuado para tal fin."
  },
  { 
    clave: "Carroceria", 
    pista: "Estructura del vehículo instalada sobre un chasis, destinada al transporte de personas o de carga."
  },
  { 
    clave: "Chasis", 
    pista: "Conjunto de elementos que proporcionan soporte a todas las partes del vehículo mediante un bastidor."
  },
  { 
    clave: "Hatchback", 
    pista: "Hace referencia a un tipo de carrocería."
  },
  { 
    clave: "Homologacion", 
    pista: "Es la confrontación de las especificaciones técnico-mecánicas, ambientales, de pesos, dimensiones, comodidad y seguridad con las normas legales vigentes para su respectiva aprobación."
  }
];

let indice = 0;
let errores = 0;
let aciertos = 0;
let intentosRestantes = 4;

function iniciarJuego() {
  const input = document.getElementById("nombreJugador");
  nombre = input.value.trim();
  if (nombre === "") {
    alert("Por favor ingresa tu nombre.");
    return;
  }
  document.getElementById("pantalla-inicio").style.display = "none";
  document.getElementById("juego").style.display = "block";
  document.getElementById("btnSiguiente").style.display = "none";
  document.getElementById("nombreVisible").innerText = `👤 Participante: ${nombre}`;
  mostrarPalabra();
}

function mostrarPalabra() {
  const palabra = palabras[indice].clave.toUpperCase();
  const pista = palabras[indice].pista;
  intentosRestantes = 4;
  document.getElementById("pista").innerText = `Pista: ${pista}`;

  const palabraMostrada = palabra.split("").map(caracter => {
    return caracter === " " ? " " : "_";
  });

  document.getElementById("palabra").innerText = palabraMostrada.join("");
  document.getElementById("intentos").innerText = `Intentos restantes: ${intentosRestantes}`;
  document.getElementById("resultado").innerText = "";
  document.getElementById("btnSiguiente").style.display = "none";
  document.getElementById("imagenAhorcado").src = "ahorcado0.png";
  generarTeclado(palabra);
}

function generarTeclado(palabra) {
  const teclado = document.getElementById("teclado");
  teclado.innerHTML = "";

  const letras = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
  const numeros = "0123456789";

  const filaLetras = document.createElement("div");
  filaLetras.className = "fila-teclado";

  letras.split("").forEach(letra => {
    const btn = document.createElement("button");
    btn.innerText = letra;
    btn.classList.add("tecla");
    btn.onclick = () => verificarLetra(letra, palabra, btn);
    filaLetras.appendChild(btn);
  });

  const filaNumeros = document.createElement("div");
  filaNumeros.className = "fila-teclado";

  numeros.split("").forEach(letra => {
    const btn = document.createElement("button");
    btn.innerText = letra;
    btn.classList.add("tecla");
    btn.onclick = () => verificarLetra(letra, palabra, btn);
    filaNumeros.appendChild(btn);
  });

  teclado.appendChild(filaLetras);
  teclado.appendChild(filaNumeros);
}

function desactivarTeclado() {
  const botones = document.querySelectorAll("#teclado button.tecla");
  botones.forEach(btn => btn.disabled = true);
}

function verificarLetra(letra, palabra, boton) {
  const palabraActual = palabras[indice].clave.toUpperCase();
  let palabraMostrada = document.getElementById("palabra").innerText.split("");
  let acierto = false;

  palabraActual.split("").forEach((l, i) => {
    if (l === letra) {
      palabraMostrada[i] = letra;
      acierto = true;
    }
  });

  document.getElementById("palabra").innerText = palabraMostrada.join("");

  if (boton.classList.contains("tecla")) {
    boton.disabled = true;
    boton.classList.add(acierto ? "letra-correcta" : "letra-errada");
  }

  if (!acierto && intentosRestantes > 0) {
    intentosRestantes--;
    document.getElementById("intentos").innerText = `Intentos restantes: ${intentosRestantes}`;
    actualizarFiguraAhorcado();
  }

  // ✅ MENSAJE DE VICTORIA (ACIERTO TOTAL)
  if (palabraMostrada.join("") === palabraActual) {
    aciertos++;
    const fallos = 4 - intentosRestantes;
    const puntos = fallos === 0 ? 5 : 4;
    puntaje += puntos;

    document.getElementById("resultado").innerHTML =
      `<span class="mensaje-victoria">¡Felicidades! Completaste la palabra.</span>`;  // ✅ AJUSTADO

    desactivarTeclado();
    document.getElementById("btnSiguiente").style.display = "block";

  // ✅ MENSAJE DE FALLO
  } else if (intentosRestantes === 0) {
    errores++;
    const letrasAdivinadas = palabraMostrada.filter(l => l !== "_").length;
    if (letrasAdivinadas >= 3) {
      puntaje += 2;
    }

    document.getElementById("resultado").innerHTML =
      `Fallaste. La palabra era: <span class="palabra-correcta-resaltada">${palabraActual}</span>`; // ✅ AJUSTADO

    desactivarTeclado();
    document.getElementById("btnSiguiente").style.display = "block";
    actualizarFiguraAhorcado();
  }
}

function siguientePalabra() {
  indice++;
  if (indice < palabras.length) {
    mostrarPalabra();
  } else {

    enviarResultado(nombre, puntaje);

    participantes.push({ nombre, puntaje });
    localStorage.setItem("participantes", JSON.stringify(participantes));

    const ranking = participantes.sort((a, b) => b.puntaje - a.puntaje);

    let tabla = "<h3>🏆 Récord de participantes</h3><table border='1' style='margin:auto'><tr><th>Posición</th><th>Nombre</th><th>Puntaje</th></tr>";
    ranking.forEach((p, i) => {
      tabla += `<tr><td>${i + 1}</td><td>${p.nombre}</td><td>${p.puntaje}</td></tr>`;
    });
    tabla += "</table>";

    document.getElementById("pista").innerText = "";
    document.getElementById("palabra").innerText = "";
    document.getElementById("teclado").innerHTML = "";
    document.getElementById("intentos").innerText = "";
    document.getElementById("resultado").innerHTML = `
      <h2>✅ Juego terminado</h2>
      <p><strong>Participante:</strong> ${nombre}</p>
      <p><strong>Aciertos:</strong> ${aciertos} de ${palabras.length}</p>
      <p><strong>Puntaje total:</strong> ${puntaje} puntos</p>
      <p>📘 <em>Recuerda que el conocimiento normativo fortalece la cultura de la prevención en la Seguirdad Vial y procesos de movilidad.</em></p>
      <p>🛡️ Sigue explorando la identificación de automotores y  su marco legal para tomar decisiones informadas y seguras.</p>
      ${tabla}
    `;

    document.getElementById("btnSiguiente").style.display = "none";
  }
}

function actualizarFiguraAhorcado() {
  const imagen = document.getElementById("imagenAhorcado");
  const nivel = 4 - intentosRestantes;
  imagen.src = `ahorcado${nivel}.png`;
}

function enviarResultado(nombre, puntaje) {
  console.log("ENVIANDO:", nombre, puntaje);
  const url = "https://docs.google.com/forms/u/0/d/e/1FAIpQLSdZwMQXOv1K-jRye6CMQloArSR45znAgX7Ntw-fb1K_lquKEQ/formResponse";

  const formData = new FormData();
  formData.append("entry.631452373", nombre);
  formData.append("entry.904238338", puntaje);

  fetch(url, {
    method: "POST",
    body: formData,
    mode: "no-cors"
  });
}
