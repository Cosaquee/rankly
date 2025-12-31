export const en = {
  // Main screen
  appTitle: 'Name Ranker',
  appSubtitle: 'Decide by comparison, not debate',
  enterNames: 'Enter names (one per line)',
  namePlaceholder: 'Emma\nOlivia\nLiam\nNoah\nAva',
  nameCount: (count: number) => `${count} name${count === 1 ? '' : 's'}`,
  startRanking: 'Start ranking',

  // Mode selection
  chooseMode: 'Choose Mode',
  namesReady: (count: number) => `${count} names ready to rank`,
  singlePlayer: 'Single Player',
  singlePlayerDesc: 'Rank items by yourself',
  multiplayer: 'Multiplayer',
  multiplayerDesc: 'Pass device - everyone ranks, then compare',
  back: '← Back',

  // Player setup
  howManyPlayers: 'How many players?',
  choosePlayerCount: 'Choose the number of people who will rank',
  enterPlayerNames: 'Enter player names',
  players: (count: number) => `${count} players`,
  player: (num: number) => `Player ${num}`,
  startRankingButton: 'Start Ranking',

  // Comparison screen
  whichPrefer: 'Which do you prefer?',
  keepComparing: 'Keep comparing or see results',
  comparisons: (current: number, min: number) => `${current} / ${min} comparisons`,
  completeMore: (count: number) => `Complete ${count} more to see results`,
  startOver: '← Start Over',
  resetComparisons: 'Reset Comparisons',
  showResultsNow: 'Show Results Now',
  finishEarly: 'Finish Early',
  clickToChoose: 'Click to choose',

  // Multiplayer comparison
  playerOf: (current: number, total: number) => `Player ${current} of ${total}`,
  keepComparingOrFinish: 'Keep comparing or finish your ranking',
  completeToContinue: (count: number) => `Complete ${count} more to continue`,
  passToNext: 'Pass to Next Player',

  // Results screen
  yourRankings: 'Your Rankings',
  basedOnComparisons: 'Based on your comparisons',
  startOverButton: 'Start over',

  // Multiplayer results
  groupConsensus: 'Group Consensus',
  basedOnPlayers: (count: number) => `Based on all ${count} players' rankings`,
  showAll: (count: number) => `Show all ${count} items`,
  individualRankings: 'Individual Rankings',
  topFromEach: (count: number) => `Top ${count} from each player`,
};

export type Translations = typeof en;
