import { useState } from 'react';
import ComparisonScreen from './ComparisonScreen';
import ResultsScreen from './ResultsScreen';

type Screen = 'input' | 'comparison' | 'results';

function App() {
  const [input, setInput] = useState('');
  const [screen, setScreen] = useState<Screen>('input');
  const [rankings, setRankings] = useState<string[]>([]);

  const names = input
    .split('\n')
    .map(n => n.trim())
    .filter(Boolean);

  const handleStartRanking = () => {
    setScreen('comparison');
  };

  const handleComplete = (finalRankings: string[]) => {
    setRankings(finalRankings);
    setScreen('results');
  };

  const handleReset = () => {
    setScreen('input');
    setInput('');
    setRankings([]);
  };

  const handleBack = () => {
    setScreen('input');
  };

  if (screen === 'comparison') {
    return (
      <ComparisonScreen
        names={names}
        onComplete={handleComplete}
        onBack={handleBack}
      />
    );
  }

  if (screen === 'results') {
    return (
      <ResultsScreen
        rankings={rankings}
        onReset={handleReset}
      />
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 dark:bg-gray-900">
      <div className="w-full max-w-lg">
        <div className="divide-y divide-gray-200 overflow-hidden rounded-xl bg-white shadow-sm
                        dark:divide-white/10 dark:bg-gray-800/60 dark:shadow-none
                        dark:outline dark:-outline-offset-1 dark:outline-white/10">

          {/* Header */}
          <div className="px-6 py-5">
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Name Ranker
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Decide by comparison, not debate
            </p>
          </div>

          {/* Content */}
          <div className="px-6 py-6 space-y-4">
            <div>
              <label
                htmlFor="names"
                className="block text-sm font-medium text-gray-900 dark:text-white"
              >
                Enter names (one per line)
              </label>

              <textarea
                id="names"
                rows={6}
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder={`Emma\nOlivia\nLiam\nNoah\nAva`}
                className="mt-2 block w-full rounded-lg border border-gray-300
                           bg-white px-3 py-2 text-sm text-gray-900
                           placeholder:text-gray-400
                           focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20
                           transition
                           dark:border-white/10 dark:bg-white/5 dark:text-white
                           dark:placeholder:text-gray-500"
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">
                {names.length} name{names.length === 1 ? '' : 's'}
              </span>

              <button
                onClick={handleStartRanking}
                disabled={names.length < 2}
                className="inline-flex items-center rounded-md
                           bg-indigo-600 px-4 py-2 text-sm font-medium text-white
                           hover:bg-indigo-700 transition
                           disabled:cursor-not-allowed disabled:opacity-50"
              >
                Start ranking
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
