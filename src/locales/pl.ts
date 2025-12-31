import type { Translations } from './en';

export const pl: Translations = {
  // Main screen
  appTitle: 'Ranker Nazw',
  appSubtitle: 'Decyduj przez porównanie, nie dyskusję',
  enterNames: 'Wprowadź nazwy (jedna na linię)',
  namePlaceholder: 'Anna\nJan\nKatarzyna\nPiotr\nMaria',
  nameCount: (count: number) => {
    if (count === 1) return '1 nazwa';
    if (count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 10 || count % 100 >= 20)) {
      return `${count} nazwy`;
    }
    return `${count} nazw`;
  },
  startRanking: 'Rozpocznij ranking',

  // Mode selection
  chooseMode: 'Wybierz tryb',
  namesReady: (count: number) => {
    if (count === 1) return '1 nazwa gotowa do rankingu';
    if (count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 10 || count % 100 >= 20)) {
      return `${count} nazwy gotowe do rankingu`;
    }
    return `${count} nazw gotowych do rankingu`;
  },
  singlePlayer: 'Jeden gracz',
  singlePlayerDesc: 'Rankuj przedmioty samodzielnie',
  multiplayer: 'Wielu graczy',
  multiplayerDesc: 'Podawaj urządzenie - wszyscy rankują, potem porównaj',
  back: '← Wstecz',

  // Player setup
  howManyPlayers: 'Ilu graczy?',
  choosePlayerCount: 'Wybierz liczbę osób, które będą rankować',
  enterPlayerNames: 'Wprowadź imiona graczy',
  players: (count: number) => {
    if (count === 1) return '1 gracz';
    if (count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 10 || count % 100 >= 20)) {
      return `${count} graczy`;
    }
    return `${count} graczy`;
  },
  player: (num: number) => `Gracz ${num}`,
  startRankingButton: 'Rozpocznij ranking',

  // Comparison screen
  whichPrefer: 'Co wolisz?',
  keepComparing: 'Kontynuuj porównywanie lub zobacz wyniki',
  comparisons: (current: number, min: number) => `${current} / ${min} porównań`,
  completeMore: (count: number) => {
    if (count === 1) return 'Dokończ jeszcze 1 porównanie, aby zobaczyć wyniki';
    if (count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 10 || count % 100 >= 20)) {
      return `Dokończ jeszcze ${count} porównania, aby zobaczyć wyniki`;
    }
    return `Dokończ jeszcze ${count} porównań, aby zobaczyć wyniki`;
  },
  startOver: '← Zacznij od nowa',
  resetComparisons: 'Resetuj porównania',
  showResultsNow: 'Pokaż wyniki teraz',
  finishEarly: 'Zakończ wcześniej',
  clickToChoose: 'Kliknij, aby wybrać',

  // Multiplayer comparison
  playerOf: (current: number, total: number) => `Gracz ${current} z ${total}`,
  keepComparingOrFinish: 'Kontynuuj porównywanie lub zakończ swój ranking',
  completeToContinue: (count: number) => {
    if (count === 1) return 'Dokończ jeszcze 1 porównanie, aby kontynuować';
    if (count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 10 || count % 100 >= 20)) {
      return `Dokończ jeszcze ${count} porównania, aby kontynuować`;
    }
    return `Dokończ jeszcze ${count} porównań, aby kontynuować`;
  },
  passToNext: 'Przekaż następnemu graczowi',

  // Results screen
  yourRankings: 'Twój ranking',
  basedOnComparisons: 'Na podstawie twoich porównań',
  startOverButton: 'Zacznij od nowa',

  // Multiplayer results
  groupConsensus: 'Konsensus grupowy',
  basedOnPlayers: (count: number) => {
    if (count === 1) return 'Na podstawie rankingu 1 gracza';
    if (count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 10 || count % 100 >= 20)) {
      return `Na podstawie rankingów wszystkich ${count} graczy`;
    }
    return `Na podstawie rankingów wszystkich ${count} graczy`;
  },
  showAll: (count: number) => {
    if (count === 1) return 'Pokaż 1 element';
    if (count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 10 || count % 100 >= 20)) {
      return `Pokaż wszystkie ${count} elementy`;
    }
    return `Pokaż wszystkie ${count} elementów`;
  },
  individualRankings: 'Indywidualne rankingi',
  topFromEach: (count: number) => {
    if (count === 1) return 'Top 1 od każdego gracza';
    if (count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 10 || count % 100 >= 20)) {
      return `Top ${count} od każdego gracza`;
    }
    return `Top ${count} od każdego gracza`;
  },
};
