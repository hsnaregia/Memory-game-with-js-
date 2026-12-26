const startButton = document.querySelector('.start_game');
const cards = Array.from(document.querySelectorAll('.card'));
const hearts = Array.from(document.querySelectorAll('.health_bar img'));
const gameArea = document.querySelector('.game_place');
const deathScreen = document.querySelector('.lost_screen');
const scoreDisplay = document.querySelector('.score');
const resetButton = document.querySelector('.again_button');
const deathMessage = document.querySelector('.death');

const originalImages = cards.map((card) => card.querySelector('.image img').getAttribute('src'));
let flippedCards = [];
let matchedPairs = 0;
let remainingHearts = hearts.length;
let score = 0;
let locked = false;
let active = false;

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[randomIndex]] = [result[randomIndex], result[index]];
  }
  return result;
}

function updateScore() {
  scoreDisplay.textContent = `${score} score`;
}

function prepareRound() {
  const shuffledImages = shuffle(originalImages);
  cards.forEach((card, index) => {
    const image = card.querySelector('.image img');
    image.src = shuffledImages[index];
    image.style.display = 'none';
    card.classList.remove('card_done');
    card.setAttribute('aria-label', 'Hidden memory card');
  });

  flippedCards = [];
  matchedPairs = 0;
  remainingHearts = hearts.length;
  score = 0;
  locked = false;
  active = true;
  hearts.forEach((heart) => heart.classList.remove('hide'));
  updateScore();
  startButton.style.display = 'none';
  deathScreen.classList.add('hide');
  gameArea.classList.remove('hide');
}

function flipCard(card) {
  const image = card.querySelector('.image img');
  image.style.display = 'block';
  card.setAttribute('aria-label', image.alt || 'Revealed memory card');
}

function hideCard(card) {
  const image = card.querySelector('.image img');
  image.style.display = 'none';
  card.setAttribute('aria-label', 'Hidden memory card');
}

function finishRound(won) {
  active = false;
  locked = true;
  gameArea.classList.add('hide');
  deathScreen.classList.remove('hide');
  deathMessage.textContent = won ? 'you won!' : 'you died!';
}

function loseHeart() {
  remainingHearts -= 1;
  hearts[remainingHearts]?.classList.add('hide');
  if (remainingHearts <= 0) finishRound(false);
}

function handleCardClick(card) {
  if (!active || locked || card.classList.contains('card_done') || flippedCards.includes(card)) {
    return;
  }

  flipCard(card);
  flippedCards.push(card);

  if (flippedCards.length !== 2) return;

  const [firstCard, secondCard] = flippedCards;
  const firstImage = firstCard.querySelector('.image img').getAttribute('src');
  const secondImage = secondCard.querySelector('.image img').getAttribute('src');

  if (firstImage === secondImage) {
    firstCard.classList.add('card_done');
    secondCard.classList.add('card_done');
    flippedCards = [];
    matchedPairs += 1;
    score += 200;
    updateScore();

    if (matchedPairs === cards.length / 2) finishRound(true);
    return;
  }

  locked = true;
  loseHeart();
  window.setTimeout(() => {
    hideCard(firstCard);
    hideCard(secondCard);
    flippedCards = [];
    locked = false;
  }, 900);
}

cards.forEach((card) => {
  card.addEventListener('click', () => handleCardClick(card));
});

startButton.addEventListener('click', prepareRound);
resetButton.addEventListener('click', () => {
  prepareRound();
});
deathScreen.classList.add('hide');
