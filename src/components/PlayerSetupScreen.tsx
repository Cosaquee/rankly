import { useState } from 'react';
import { useLocale } from '../locales';

interface PlayerSetupScreenProps {
  onComplete: (playerNames: string[]) => void;
  onBack: () => void;
}

function PlayerSetupScreen({ onComplete, onBack }: PlayerSetupScreenProps) {
  const { t } = useLocale();
  const [playerCount, setPlayerCount] = useState<number | null>(null);
  const [playerNames, setPlayerNames] = useState<string[]>([]);

  const handlePlayerCountSelect = (count: number) => {
    setPlayerCount(count);
    setPlayerNames(Array(count).fill('').map((_, i) => t.player(i + 1)));
  };

  const handleNameChange = (index: number, name: string) => {
    const updated = [...playerNames];
    updated[index] = name;
    setPlayerNames(updated);
  };

  const handleStart = () => {
    const validNames = playerNames.filter(n => n.trim());
    if (validNames.length === playerCount) {
      onComplete(validNames);
    }
  };

  const allNamesValid = playerNames.every(n => n.trim().length > 0);

  if (playerCount === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 dark:bg-gray-900">
        <div className="w-full max-w-lg">
          <div className="divide-y divide-gray-200 overflow-hidden rounded-xl bg-white shadow-sm
                          dark:divide-white/10 dark:bg-gray-800/60 dark:shadow-none
                          dark:outline dark:-outline-offset-1 dark:outline-white/10">

            <div className="px-6 py-5">
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                {t.howManyPlayers}
              </h1>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {t.choosePlayerCount}
              </p>
            </div>

            <div className="px-6 py-6 space-y-3">
              <div className="grid grid-cols-3 gap-3">
                {[2, 3, 4, 5, 6, 7].map(count => (
                  <button
                    key={count}
                    onClick={() => handlePlayerCountSelect(count)}
                    className="rounded-lg border-2 border-gray-200 bg-white p-6 text-center
                               hover:border-indigo-600 hover:shadow-md transition
                               dark:border-white/10 dark:bg-white/5 dark:hover:border-indigo-500"
                  >
                    <div className="text-3xl font-bold text-gray-900 dark:text-white">
                      {count}
                    </div>
                  </button>
                ))}
              </div>

              <button
                onClick={onBack}
                className="w-full mt-4 text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                {t.back}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 dark:bg-gray-900">
      <div className="w-full max-w-lg">
        <div className="divide-y divide-gray-200 overflow-hidden rounded-xl bg-white shadow-sm
                        dark:divide-white/10 dark:bg-gray-800/60 dark:shadow-none
                        dark:outline dark:-outline-offset-1 dark:outline-white/10">

          <div className="px-6 py-5">
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
              {t.enterPlayerNames}
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {t.players(playerCount!)}
            </p>
          </div>

          <div className="px-6 py-6 space-y-4">
            {playerNames.map((name, index) => (
              <div key={index}>
                <label
                  htmlFor={`player-${index}`}
                  className="block text-sm font-medium text-gray-900 dark:text-white mb-2"
                >
                  {t.player(index + 1)}
                </label>
                <input
                  id={`player-${index}`}
                  type="text"
                  value={name}
                  onChange={e => handleNameChange(index, e.target.value)}
                  placeholder={t.player(index + 1)}
                  className="block w-full rounded-lg border border-gray-300
                             bg-white px-3 py-2 text-sm text-gray-900
                             placeholder:text-gray-400
                             focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20
                             transition
                             dark:border-white/10 dark:bg-white/5 dark:text-white
                             dark:placeholder:text-gray-500"
                />
              </div>
            ))}

            <div className="flex gap-2 pt-4">
              <button
                onClick={() => setPlayerCount(null)}
                className="flex-1 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium
                           text-gray-700 hover:bg-gray-50 transition
                           dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:hover:bg-white/10"
              >
                {t.back}
              </button>
              <button
                onClick={handleStart}
                disabled={!allNamesValid}
                className="flex-1 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium
                           text-white hover:bg-indigo-700 transition
                           disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {t.startRankingButton}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlayerSetupScreen;
