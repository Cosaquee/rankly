import { useState } from 'react';
import ComparisonScreen from './ComparisonScreen';
import ResultsScreen from './ResultsScreen';
import PlayerSetupScreen from './PlayerSetupScreen';
import MultiplayerComparisonScreen from './MultiplayerComparisonScreen';
import MultiplayerResultsScreen from './MultiplayerResultsScreen';
import LanguageSwitcher from './LanguageSwitcher';
import { useLocale } from '../locales';

type Screen = 'input' | 'mode-select' | 'player-setup' | 'comparison' | 'multiplayer-comparison' | 'results' | 'multiplayer-results';
type Player = { name: string; rankings: string[] };

function App() {
  const { t } = useLocale();
  const [input, setInput] = useState('');
  const [screen, setScreen] = useState<Screen>('input');
  const [rankings, setRankings] = useState<string[]>([]);
  const [players, setPlayers] = useState<Player[]>([]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);

  const names = input
    .split('\n')
    .map(n => n.trim())
    .filter(Boolean);

  const handleModeSelect = (mode: 'single' | 'multiplayer') => {
    if (mode === 'single') {
      setScreen('comparison');
    } else {
      setScreen('player-setup');
    }
  };

  const handlePlayersSetup = (playerNames: string[]) => {
    setPlayers(playerNames.map(name => ({ name, rankings: [] })));
    setCurrentPlayerIndex(0);
    setScreen('multiplayer-comparison');
  };

  const handlePlayerComplete = (finalRankings: string[]) => {
    const updatedPlayers = [...players];
    updatedPlayers[currentPlayerIndex].rankings = finalRankings;
    setPlayers(updatedPlayers);

    if (currentPlayerIndex < players.length - 1) {
      setCurrentPlayerIndex(currentPlayerIndex + 1);
    } else {
      setScreen('multiplayer-results');
    }
  };

  const handleComplete = (finalRankings: string[]) => {
    setRankings(finalRankings);
    setScreen('results');
  };

  const handleReset = () => {
    setScreen('input');
    setInput('');
    setRankings([]);
    setPlayers([]);
    setCurrentPlayerIndex(0);
  };

  const handleBack = () => {
    setScreen('input');
  };

  if (screen === 'player-setup') {
    return (
      <PlayerSetupScreen
        onComplete={handlePlayersSetup}
        onBack={handleBack}
      />
    );
  }

  if (screen === 'multiplayer-comparison') {
    return (
      <MultiplayerComparisonScreen
        names={names}
        currentPlayer={players[currentPlayerIndex]}
        playerNumber={currentPlayerIndex + 1}
        totalPlayers={players.length}
        onComplete={handlePlayerComplete}
        onBack={handleBack}
      />
    );
  }

  if (screen === 'multiplayer-results') {
    return (
      <MultiplayerResultsScreen
        names={names}
        players={players}
        onReset={handleReset}
      />
    );
  }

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

  if (screen === 'mode-select') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 dark:bg-gray-900">
        <div className="w-full max-w-lg">
          <div className="divide-y divide-gray-200 overflow-hidden rounded-xl bg-white shadow-sm
                          dark:divide-white/10 dark:bg-gray-800/60 dark:shadow-none
                          dark:outline dark:-outline-offset-1 dark:outline-white/10">

            <div className="px-6 py-5">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {t.chooseMode}
                </h1>
                <LanguageSwitcher />
              </div>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {t.namesReady(names.length)}
              </p>
            </div>

            <div className="px-6 py-6 space-y-3">
              <button
                onClick={() => handleModeSelect('single')}
                className="w-full rounded-lg border-2 border-gray-200 bg-white p-6 text-left
                           hover:border-indigo-600 hover:shadow-md transition
                           dark:border-white/10 dark:bg-white/5 dark:hover:border-indigo-500"
              >
                <div className="text-xl font-semibold text-gray-900 dark:text-white">
                  {t.singlePlayer}
                </div>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {t.singlePlayerDesc}
                </p>
              </button>

              <button
                onClick={() => handleModeSelect('multiplayer')}
                className="w-full rounded-lg border-2 border-gray-200 bg-white p-6 text-left
                           hover:border-indigo-600 hover:shadow-md transition
                           dark:border-white/10 dark:bg-white/5 dark:hover:border-indigo-500"
              >
                <div className="text-xl font-semibold text-gray-900 dark:text-white">
                  {t.multiplayer}
                </div>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {t.multiplayerDesc}
                </p>
              </button>

              <button
                onClick={handleBack}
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

          {/* Header */}
          <div className="px-6 py-5">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {t.appTitle}
                </h1>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {t.appSubtitle}
                </p>
              </div>
              <LanguageSwitcher />
            </div>
          </div>

          {/* Content */}
          <div className="px-6 py-6 space-y-4">
            <div>
              <label
                htmlFor="names"
                className="block text-sm font-medium text-gray-900 dark:text-white"
              >
                {t.enterNames}
              </label>

              <textarea
                id="names"
                rows={6}
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder={t.namePlaceholder}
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
                {t.nameCount(names.length)}
              </span>

              <button
                onClick={() => setScreen('mode-select')}
                disabled={names.length < 2}
                className="inline-flex items-center rounded-md
                           bg-indigo-600 px-4 py-2 text-sm font-medium text-white
                           hover:bg-indigo-700 transition
                           disabled:cursor-not-allowed disabled:opacity-50"
              >
                {t.startRanking}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
