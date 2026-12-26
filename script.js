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
let mismatchTimeout = null;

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
  if (mismatchTimeout !== null) {
    window.clearTimeout(mismatchTimeout);
    mismatchTimeout = null;
  }

  const shuffledImages = shuffle(originalImages);
  cards.forEach((card, index) => {
    const image = card.querySelector('.image img');
    image.src = shuffledImages[index];
    image.style.display = 'none';
    card.classList.remove('card_done');
    const animalName = image.src.split('/').pop().replace(/\.[^.]+$/, '');
    image.alt = animalName;
    card.setAttribute('aria-label', 'Hidden memory card');
    card.setAttribute('aria-pressed', 'false');
    card.setAttribute('aria-disabled', 'false');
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
  card.setAttribute('aria-pressed', 'true');
}

function hideCard(card) {
  const image = card.querySelector('.image img');
  image.style.display = 'none';
  card.setAttribute('aria-label', 'Hidden memory card');
  card.setAttribute('aria-pressed', 'false');
}

function finishRound(won) {
  active = false;
  locked = true;
  if (mismatchTimeout !== null) {
    window.clearTimeout(mismatchTimeout);
    mismatchTimeout = null;
  }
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
    firstCard.setAttribute('aria-disabled', 'true');
    secondCard.setAttribute('aria-disabled', 'true');
    flippedCards = [];
    matchedPairs += 1;
    score += 200;
    updateScore();

    if (matchedPairs === cards.length / 2) finishRound(true);
    return;
  }

  locked = true;
  loseHeart();
  if (!active) return;
  mismatchTimeout = window.setTimeout(() => {
    hideCard(firstCard);
    hideCard(secondCard);
    flippedCards = [];
    locked = false;
    mismatchTimeout = null;
  }, 900);
}

cards.forEach((card) => {
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-pressed', 'false');
  card.setAttribute('aria-disabled', 'false');
  card.addEventListener('click', () => handleCardClick(card));
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleCardClick(card);
    }
  });
});

startButton.addEventListener('click', prepareRound);
resetButton.addEventListener('click', () => {
  prepareRound();
});
deathScreen.classList.add('hide');
