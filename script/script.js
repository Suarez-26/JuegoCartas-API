// -------------------------------
// Juego de Cartas Mejorado - Carta más alta
// -------------------------------

// Variables globales para el marcador
let puntosJugador = 0;
let puntosCPU = 0;

// Función para crear una nueva baraja mezclada
async function crearBaraja() {
  const res = await fetch("https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1");
  const data = await res.json();
  return data.deck_id;
}

// Función para robar cartas de la baraja
async function robarCartas(deckId, cantidad) {
  const res = await fetch(`https://deckofcardsapi.com/api/deck/${deckId}/draw/?count=${cantidad}`);
  const data = await res.json();
  return data.cards;
}

// Convertir valor de carta a número
function valorNumerico(carta) {
  switch (carta.value) {
    case "ACE": return 14;
    case "KING": return 13;
    case "QUEEN": return 12;
    case "JACK": return 11;
    default: return parseInt(carta.value);
  }
}

// Función principal del juego
async function jugar() {
  // 1. Crear baraja nueva
  const deckId = await crearBaraja();

  // 2. Robar 2 cartas para cada jugador
  const cartasJugador = await robarCartas(deckId, 2);
  const cartasCPU = await robarCartas(deckId, 2);

  // 3. Mostrar cartas
  document.getElementById("jugador").innerHTML =
    cartasJugador.map(c => `<img src="${c.image}" alt="${c.code}">`).join("");
  document.getElementById("cpu").innerHTML =
    cartasCPU.map(c => `<img src="${c.image}" alt="${c.code}">`).join("");

  // 4. Calcular valor total de cada jugador
  const valorJ = cartasJugador.reduce((sum, c) => sum + valorNumerico(c), 0);
  const valorC = cartasCPU.reduce((sum, c) => sum + valorNumerico(c), 0);

  // 5. Comparar y actualizar marcador
  let resultado = "";
  if (valorJ > valorC) {
    resultado = "¡Ganaste esta ronda!";
    puntosJugador++;
  } else if (valorJ < valorC) {
    resultado = "La CPU gana esta ronda...";
    puntosCPU++;
  } else {
    resultado = "Empate.";
  }

  // 6. Mostrar resultado y marcador
  document.getElementById("resultado").innerText = resultado;
  document.getElementById("marcador").innerText = `Jugador: ${puntosJugador} | CPU: ${puntosCPU}`;
}