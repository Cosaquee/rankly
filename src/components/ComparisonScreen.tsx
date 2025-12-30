import { useEffect, useState } from 'react';
import { initializeRatings, calculateNewRatings } from '../utils';

interface ComparisonScreenProps {
  names: string[];
  onComplete: (rankings: string[]) => void;
  onBack: () => void;
}

function ComparisonScreen({ names, onComplete, onBack }: ComparisonScreenProps) {
  const [ratings, setRatings] = useState<Map<string, number>>(() =>
    initializeRatings(names)
  );
  const [comparisonsCompleted, setComparisonsCompleted] = useState(0);
  const [currentPair, setCurrentPair] = useState<[string, string] | null>(null);

  // Calculate minimum comparisons needed for reasonable accuracy
  // Using formula: 2 * n (each name gets compared at least twice)
  const minComparisons = Math.min(names.length * 2, names.length * (names.length - 1) / 2);

  // Generate a random pair, avoiding recent repeats
  const generateRandomPair = (): [string, string] => {
    const idx1 = Math.floor(Math.random() * names.length);
    let idx2 = Math.floor(Math.random() * names.length);

    // Ensure different indices
    while (idx2 === idx1) {
      idx2 = Math.floor(Math.random() * names.length);
    }

    return [names[idx1], names[idx2]];
  };

  // Initialize first pair
  useEffect(() => {
    if (names.length >= 2) {
      setCurrentPair(generateRandomPair());
    }
  }, [names]);

  const handleChoice = (winner: string, loser: string) => {
    // Update Elo ratings based on the matchup result
    const updatedRatings = new Map(ratings);
    const winnerRating = updatedRatings.get(winner) || 1500;
    const loserRating = updatedRatings.get(loser) || 1500;

    const [newWinnerRating, newLoserRating] = calculateNewRatings(
      winnerRating,
      loserRating
    );

    updatedRatings.set(winner, newWinnerRating);
    updatedRatings.set(loser, newLoserRating);

    setRatings(updatedRatings);
    setComparisonsCompleted(prev => prev + 1);

    // Generate next random pair
    setCurrentPair(generateRandomPair());
  };

  const handleFinish = () => {
    // Sort names by Elo rating
    const sorted = Array.from(ratings.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name);

    onComplete(sorted);
  };

  const handleReset = () => {
    setRatings(initializeRatings(names));
    setComparisonsCompleted(0);
    setCurrentPair(generateRandomPair());
  };

  if (!currentPair) {
    return null;
  }

  const [option1, option2] = currentPair;
  const progress = Math.min((comparisonsCompleted / minComparisons) * 100, 100);
  const canFinish = comparisonsCompleted >= minComparisons;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 dark:bg-gray-900">
      <div className="w-full max-w-2xl">
        <div className="divide-y divide-gray-200 overflow-hidden rounded-xl bg-white shadow-sm
                        dark:divide-white/10 dark:bg-gray-800/60 dark:shadow-none
                        dark:outline dark:-outline-offset-1 dark:outline-white/10">

          {/* Header */}
          <div className="px-6 py-5">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  Which do you prefer?
                </h1>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {canFinish
                    ? 'Keep comparing or see results'
                    : `${comparisonsCompleted} / ${minComparisons} comparisons`}
                </p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-4">
              <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-white/10">
                <div
                  className="h-full bg-indigo-600 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              {!canFinish && (
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                  Complete {minComparisons - comparisonsCompleted} more to see results
                </p>
              )}
            </div>

            {/* Control buttons */}
            <div className="mt-4 flex gap-2">
              <button
                onClick={onBack}
                className="flex-1 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium
                           text-gray-700 hover:bg-gray-50 transition
                           dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:hover:bg-white/10"
              >
                ← Start Over
              </button>
              <button
                onClick={handleReset}
                className="flex-1 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium
                           text-gray-700 hover:bg-gray-50 transition
                           dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:hover:bg-white/10"
              >
                Reset Comparisons
              </button>
              {comparisonsCompleted > 0 && (
                <button
                  onClick={handleFinish}
                  className="flex-1 rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium
                             text-white hover:bg-indigo-700 transition
                             disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={comparisonsCompleted === 0}
                >
                  Show Results Now
                </button>
              )}
            </div>
          </div>

          {/* Comparison options */}
          <div className="p-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <button
                onClick={() => handleChoice(option1, option2)}
                className="group relative overflow-hidden rounded-lg border-2 border-gray-200
                           bg-white p-8 text-center transition-all
                           hover:border-indigo-600 hover:shadow-md
                           dark:border-white/10 dark:bg-white/5
                           dark:hover:border-indigo-500"
              >
                <div className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {option1}
                </div>
                <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Click to choose
                </div>
              </button>

              <button
                onClick={() => handleChoice(option2, option1)}
                className="group relative overflow-hidden rounded-lg border-2 border-gray-200
                           bg-white p-8 text-center transition-all
                           hover:border-indigo-600 hover:shadow-md
                           dark:border-white/10 dark:bg-white/5
                           dark:hover:border-indigo-500"
              >
                <div className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {option2}
                </div>
                <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Click to choose
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ComparisonScreen;
