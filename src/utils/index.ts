export function classNames(...classes: unknown[]): string {
  return classes.filter(Boolean).join(' ')
}

// Elo rating system utilities
const K_FACTOR = 32; // Determines how much ratings change per game
const INITIAL_RATING = 1500; // Standard starting Elo rating

/**
 * Calculate expected score for a player given two ratings
 * Returns probability (0-1) that player A will win
 */
export function getExpectedScore(ratingA: number, ratingB: number): number {
  return 1 / (1 + Math.pow(10, (ratingB - ratingA) / 400));
}

/**
 * Calculate new Elo ratings after a match
 * @param winnerRating - Current rating of the winner
 * @param loserRating - Current rating of the loser
 * @returns Updated ratings for [winner, loser]
 */
export function calculateNewRatings(
  winnerRating: number,
  loserRating: number
): [number, number] {
  const expectedWinner = getExpectedScore(winnerRating, loserRating);
  const expectedLoser = getExpectedScore(loserRating, winnerRating);

  // Winner gets 1 point, loser gets 0
  const newWinnerRating = winnerRating + K_FACTOR * (1 - expectedWinner);
  const newLoserRating = loserRating + K_FACTOR * (0 - expectedLoser);

  return [newWinnerRating, newLoserRating];
}

/**
 * Initialize Elo ratings for a list of names
 */
export function initializeRatings(names: string[]): Map<string, number> {
  return new Map(names.map(name => [name, INITIAL_RATING]));
}
