interface ResultsScreenProps {
  rankings: string[];
  onReset: () => void;
}

function ResultsScreen({ rankings, onReset }: ResultsScreenProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 dark:bg-gray-900">
      <div className="w-full max-w-lg">
        <div className="divide-y divide-gray-200 overflow-hidden rounded-xl bg-white shadow-sm
                        dark:divide-white/10 dark:bg-gray-800/60 dark:shadow-none
                        dark:outline dark:-outline-offset-1 dark:outline-white/10">

          {/* Header */}
          <div className="px-6 py-5">
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Your Rankings
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Based on your comparisons
            </p>
          </div>

          {/* Rankings list */}
          <div className="px-6 py-6">
            <ol className="space-y-3">
              {rankings.map((name, index) => (
                <li
                  key={name}
                  className={`flex items-center gap-4 rounded-lg border px-4 py-3 transition
                             ${
                               index < 3
                                 ? 'border-gray-200 bg-white dark:border-white/10 dark:bg-white/5'
                                 : 'border-gray-100 bg-gray-50 opacity-50 dark:border-white/5 dark:bg-white/[0.02]'
                             }`}
                >
                  <div
                    className={`flex-1 text-lg font-medium ${
                      index < 3
                        ? 'text-gray-900 dark:text-white'
                        : 'text-gray-500 dark:text-gray-500'
                    }`}
                  >
                    {name}
                  </div>
                </li>
              ))}
            </ol>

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

export default ResultsScreen;
