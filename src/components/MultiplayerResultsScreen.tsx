interface MultiplayerResultsScreenProps {
  names: string[];
  players: { name: string; rankings: string[] }[];
  onReset: () => void;
}

function MultiplayerResultsScreen({ names, players, onReset }: MultiplayerResultsScreenProps) {
  // Calculate consensus using Borda count
  // Each position gives points: 1st = n points, 2nd = n-1 points, etc.
  const calculateConsensus = (): string[] => {
    const scores = new Map<string, number>();

    // Initialize all names with 0 score
    names.forEach(name => scores.set(name, 0));

    // Add points from each player's ranking
    players.forEach(player => {
      player.rankings.forEach((name, index) => {
        const points = player.rankings.length - index;
        scores.set(name, (scores.get(name) || 0) + points);
      });
    });

    // Sort by total score
    return Array.from(scores.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name);
  };

  const consensusRanking = calculateConsensus();
  const topN = 3; // Number of top items to show from each player

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 py-8 dark:bg-gray-900">
      <div className="w-full max-w-4xl space-y-6">
        {/* Consensus Results */}
        <div className="divide-y divide-gray-200 overflow-hidden rounded-xl bg-white shadow-sm
                        dark:divide-white/10 dark:bg-gray-800/60 dark:shadow-none
                        dark:outline dark:-outline-offset-1 dark:outline-white/10">

          <div className="px-6 py-5">
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Group Consensus
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Based on all {players.length} players' rankings
            </p>
          </div>

          <div className="px-6 py-6">
            <ol className="space-y-3">
              {consensusRanking.slice(0, topN).map((name, index) => (
                <li
                  key={name}
                  className="flex items-center gap-4 rounded-lg border border-gray-200
                             bg-white px-4 py-3
                             dark:border-white/10 dark:bg-white/5"
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center
                                  rounded-full bg-indigo-600 text-sm font-bold text-white">
                    {index + 1}
                  </div>
                  <div className="flex-1 text-lg font-medium text-gray-900 dark:text-white">
                    {name}
                  </div>
                </li>
              ))}
            </ol>

            {consensusRanking.length > topN && (
              <details className="mt-4">
                <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                  Show all {consensusRanking.length} items
                </summary>
                <ol className="mt-3 space-y-2">
                  {consensusRanking.slice(topN).map((name, index) => (
                    <li
                      key={name}
                      className="flex items-center gap-4 rounded-lg border px-4 py-2 transition
                                 border-gray-100 bg-gray-50 opacity-50
                                 dark:border-white/5 dark:bg-white/[0.02]"
                    >
                      <div className="w-8 text-center text-sm font-medium text-gray-500 dark:text-gray-500">
                        {topN + index + 1}
                      </div>
                      <div className="flex-1 text-gray-500 dark:text-gray-500">
                        {name}
                      </div>
                    </li>
                  ))}
                </ol>
              </details>
            )}
          </div>
        </div>

        {/* Individual Player Rankings */}
        <div className="divide-y divide-gray-200 overflow-hidden rounded-xl bg-white shadow-sm
                        dark:divide-white/10 dark:bg-gray-800/60 dark:shadow-none
                        dark:outline dark:-outline-offset-1 dark:outline-white/10">

          <div className="px-6 py-5">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Individual Rankings
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Top {topN} from each player
            </p>
          </div>

          <div className="px-6 py-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {players.map((player, playerIndex) => (
                <div key={playerIndex}>
                  <h3 className="mb-3 font-semibold text-gray-900 dark:text-white">
                    {player.name}
                  </h3>
                  <ol className="space-y-2">
                    {player.rankings.slice(0, topN).map((name, rankIndex) => (
                      <li
                        key={rankIndex}
                        className="flex items-center gap-3 rounded-lg border border-gray-200
                                   bg-white px-3 py-2 text-sm
                                   dark:border-white/10 dark:bg-white/5"
                      >
                        <span className="font-medium text-gray-500 dark:text-gray-400">
                          {rankIndex + 1}.
                        </span>
                        <span className="flex-1 text-gray-900 dark:text-white">
                          {name}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>

            <button
              onClick={onReset}
              className="mt-6 w-full inline-flex items-center justify-center rounded-md
                         bg-indigo-600 px-4 py-2 text-sm font-medium text-white
                         hover:bg-indigo-700 transition"
            >
              Start over
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MultiplayerResultsScreen;
