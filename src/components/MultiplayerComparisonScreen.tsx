import { useEffect, useState } from 'react';
import { initializeRatings, calculateNewRatings } from '../utils';

interface MultiplayerComparisonScreenProps {
  names: string[];
  currentPlayer: { name: string; rankings: string[] };
  playerNumber: number;
  totalPlayers: number;
  onComplete: (rankings: string[]) => void;
  onBack: () => void;
}

type ComparisonHistory = {
  pair: [string, string];
  previousRatings: Map<string, number>;
};

function MultiplayerComparisonScreen({
  names,
  currentPlayer,
  playerNumber,
  totalPlayers,
  onComplete,
  onBack
}: MultiplayerComparisonScreenProps) {
  const [ratings, setRatings] = useState<Map<string, number>>(() =>
    initializeRatings(names)
  );
  const [comparisonsCompleted, setComparisonsCompleted] = useState(0);
  const [currentPair, setCurrentPair] = useState<[string, string] | null>(null);
  const [history, setHistory] = useState<ComparisonHistory[]>([]);
  const [showDebug, setShowDebug] = useState(false);

  const calculateMinComparisons = (names: string[]) => {
    const n = names.length;
    return Math.ceil(n * Math.log2(n));
  };

  const recommendedComparisons = (names: string[]) => {
    const n = names.length;
    return Math.ceil(1.5 * n * Math.log2(n));
  };

  const minComparisons = calculateMinComparisons(names);
  const recComparisons = recommendedComparisons(names);

  const generateRandomPair = (): [string, string] => {
    const idx1 = Math.floor(Math.random() * names.length);
    let idx2 = Math.floor(Math.random() * names.length);

    while (idx2 === idx1) {
      idx2 = Math.floor(Math.random() * names.length);
    }

    return [names[idx1], names[idx2]];
  };

  useEffect(() => {
    if (names.length >= 2) {
      setCurrentPair(generateRandomPair());
    }
  }, [names]);

  const handleChoice = (winner: string, loser: string, isTie = false) => {
    if (!currentPair) return;

    // Save current state to history
    setHistory(prev => [...prev, {
      pair: currentPair,
      previousRatings: new Map(ratings)
    }]);

    const updatedRatings = new Map(ratings);
    const winnerRating = updatedRatings.get(winner) || 1500;
    const loserRating = updatedRatings.get(loser) || 1500;

    const [newWinnerRating, newLoserRating] = calculateNewRatings(
      winnerRating,
      loserRating,
      isTie
    );

    updatedRatings.set(winner, newWinnerRating);
    updatedRatings.set(loser, newLoserRating);

    setRatings(updatedRatings);
    setComparisonsCompleted(prev => prev + 1);

    setCurrentPair(generateRandomPair());
  };

  const handleUndo = () => {
    if (history.length === 0) return;

    const lastEntry = history[history.length - 1];
    setRatings(lastEntry.previousRatings);
    setCurrentPair(lastEntry.pair);
    setComparisonsCompleted(prev => prev - 1);
    setHistory(prev => prev.slice(0, -1));
  };

  const handleFinish = () => {
    const sorted = Array.from(ratings.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name);

    onComplete(sorted);
  };

  const handleReset = () => {
    setRatings(initializeRatings(names));
    setComparisonsCompleted(0);
    setCurrentPair(generateRandomPair());
    setHistory([]);
  };

  const getCurrentRankings = () => {
    return Array.from(ratings.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([name, rating]) => ({ name, rating }));
  };

  if (!currentPair) {
    return null;
  }

  const [option1, option2] = currentPair;

  // Calculate progress percentages relative to the full recommended range
  const totalProgress = (comparisonsCompleted / recComparisons) * 100;
  const minThreshold = (minComparisons / recComparisons) * 100;

  // Split progress into two parts: before min and after min
  const minProgress = Math.min(totalProgress, minThreshold);
  const bonusProgress = Math.max(0, totalProgress - minThreshold);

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
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                    {currentPlayer.name}
                  </h1>
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700
                                   dark:bg-indigo-900/30 dark:text-indigo-300">
                    Player {playerNumber} of {totalPlayers}
                  </span>
                </div>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {canFinish
                    ? 'Keep comparing or finish your ranking'
                    : `${comparisonsCompleted} / ${minComparisons} comparisons`}
                </p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-4">
              <div className="relative h-3 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-white/10">
                {/* Minimum threshold marker */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-gray-400 dark:bg-gray-500 z-10"
                  style={{ left: `${minThreshold}%` }}
                />

                {/* Progress to minimum (indigo) */}
                <div
                  className="absolute top-0 left-0 h-full bg-indigo-600 transition-all duration-300"
                  style={{ width: `${minProgress}%` }}
                />

                {/* Progress beyond minimum (teal) - positioned right after indigo */}
                {bonusProgress > 0 && (
                  <div
                    className="absolute top-0 h-full bg-teal-500 transition-all duration-300"
                    style={{
                      left: `${minProgress}%`,
                      width: `${bonusProgress}%`
                    }}
                  />
                )}
              </div>

              <div className="mt-2 flex justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>0</span>
                <span className="font-medium">Min: {minComparisons}</span>
                <span>Rec: {recComparisons}</span>
              </div>

              {!canFinish && (
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Complete {minComparisons - comparisonsCompleted} more to continue
                </p>
              )}
              {canFinish && comparisonsCompleted < recComparisons && (
                <p className="mt-1 text-xs text-teal-600 dark:text-teal-400">
                  {recComparisons - comparisonsCompleted} more for recommended accuracy
                </p>
              )}
            </div>

            {/* Control buttons */}
            <div className="mt-4 space-y-2">
              <div className="flex gap-2">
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
                    disabled={!canFinish}
                  >
                    {canFinish ? `Pass to Next Player` : 'Finish Early'}
                  </button>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleUndo}
                  disabled={history.length === 0}
                  className="flex-1 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium
                             text-gray-700 hover:bg-gray-50 transition
                             dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:hover:bg-white/10
                             disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ↶ Undo Last
                </button>
                <button
                  onClick={() => setShowDebug(!showDebug)}
                  className="flex-1 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium
                             text-gray-700 hover:bg-gray-50 transition
                             dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:hover:bg-white/10"
                >
                  {showDebug ? 'Hide' : 'Show'} Rankings
                </button>
              </div>
            </div>
          </div>

          {/* Debug rankings */}
          {showDebug && (
            <div className="px-6 py-4 bg-gray-50 dark:bg-gray-900/50">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Current Rankings (Debug)
              </h3>
              <ol className="space-y-1 text-xs">
                {getCurrentRankings().map(({ name, rating }, index) => (
                  <li key={name} className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>{index + 1}. {name}</span>
                    <span className="font-mono">{Math.round(rating)}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Comparison options */}
          <div className="p-6 space-y-4">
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

            {/* Tie button */}
            <button
              onClick={() => handleChoice(option1, option2, true)}
              className="w-full rounded-lg border-2 border-gray-200 bg-gray-50 px-4 py-3 text-center
                         text-sm font-medium text-gray-700 transition-all
                         hover:border-gray-300 hover:bg-gray-100
                         dark:border-white/10 dark:bg-white/5 dark:text-gray-300
                         dark:hover:border-white/20 dark:hover:bg-white/10"
            >
              Can't decide - It's a tie
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MultiplayerComparisonScreen;
