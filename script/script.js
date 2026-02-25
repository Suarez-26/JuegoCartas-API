// ===== VARIABLES GLOBALES =====
let deckId;
let playerScore = 0;
let dealerScore = 0;


// ===== REFERENCIAS DOM =====
const playerCardsDiv = document.getElementById("player-cards");
const dealerCardsDiv = document.getElementById("dealer-cards");
const playerScoreSpan = document.getElementById("player-score");
const dealerScoreSpan = document.getElementById("dealer-score");


// ===== CREAR MAZO =====
async function createDeck() {
    const res = await fetch("https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1");
    const data = await res.json();
    deckId = data.deck_id;
}


// ===== ROBAR CARTAS =====
async function drawCard(count = 1) {
    const res = await fetch(`https://deckofcardsapi.com/api/deck/${deckId}/draw/?count=${count}`);
    return await res.json();
}


// ===== CALCULAR VALOR =====
function calculateValue(card) {
    if (["KING", "QUEEN", "JACK"].includes(card.value)) return 10;
    if (card.value === "ACE") return 11;
    return parseInt(card.value);
}


// ===== ACTUALIZAR PUNTAJE =====
function updateScore(card, player = true) {
    let value = calculateValue(card);

    if (player) {
        playerScore += value;
        playerScoreSpan.textContent = playerScore;
    } else {
        dealerScore += value;
        dealerScoreSpan.textContent = dealerScore;
    }
}


// ===== MOSTRAR CARTA =====
function addCardToScreen(card, player = true) {
    const img = document.createElement("img");
    img.src = card.image;

    if (player) {
        playerCardsDiv.appendChild(img);
    } else {
        dealerCardsDiv.appendChild(img);
    }
}


// ===== INICIAR JUEGO =====
async function startGame() {
    playerScore = 0;
    dealerScore = 0;

    playerCardsDiv.innerHTML = "";
    dealerCardsDiv.innerHTML = "";

    playerScoreSpan.textContent = 0;
    dealerScoreSpan.textContent = 0;

    await createDeck();

    const playerCards = await drawCard(2);
    const dealerCards = await drawCard(2);

    playerCards.cards.forEach(card => {
        addCardToScreen(card, true);
        updateScore(card, true);
    });

    dealerCards.cards.forEach(card => {
        addCardToScreen(card, false);
        updateScore(card, false);
    });
}


// ===== HIT =====
async function hit() {
    const data = await drawCard(1);
    const card = data.cards[0];

    addCardToScreen(card, true);
    updateScore(card, true);

    if (playerScore > 21) {
        alert("Te pasaste. Pierdes.");
    }
}


// ===== STAND =====
async function stand() {
    while (dealerScore < 17) {
        const data = await drawCard(1);
        const card = data.cards[0];

        addCardToScreen(card, false);
        updateScore(card, false);
    }

    if (dealerScore > 21 || playerScore > dealerScore) {
        alert("Ganaste!");
    } else if (playerScore < dealerScore) {
        alert("Pierdes!");
    } else {
        alert("Empate!");
    }
}


// ===== EVENTOS =====
document.getElementById("start").addEventListener("click", startGame);
document.getElementById("hit").addEventListener("click", hit);
document.getElementById("stand").addEventListener("click", stand);