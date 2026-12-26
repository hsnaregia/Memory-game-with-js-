export function shuffleItems(items, random = Math.random) {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const sample = Number(random());
    const safeSample = Number.isFinite(sample)
      ? Math.max(0, Math.min(0.9999999999999999, sample))
      : 0;
    const randomIndex = Math.floor(safeSample * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled;
}

export function haveSameImage(firstSource, secondSource) {
  const first = typeof firstSource === "string" ? firstSource.trim() : "";
  const second = typeof secondSource === "string" ? secondSource.trim() : "";
  return first.length > 0 && first === second;
}

export function didWinRound(matchedPairs, totalCards) {
  return (
    Number.isInteger(totalCards) &&
    totalCards > 0 &&
    totalCards % 2 === 0 &&
    matchedPairs === totalCards / 2
  );
}

export function addPairScore(currentScore, pointsPerPair = 200) {
  const score = Number.isFinite(currentScore) ? currentScore : 0;
  const points = Number.isFinite(pointsPerPair) ? pointsPerPair : 0;
  return score + points;
}

export function remainingLivesAfterMismatch(currentLives) {
  if (!Number.isFinite(currentLives)) return 0;
  return Math.max(0, Math.trunc(currentLives) - 1);
}
