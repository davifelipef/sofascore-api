import { z } from "zod";

const numericStat = z.number().optional();

export const playerStatisticsSchema = z.looseObject({
  // Participation
  minutesPlayed: numericStat,
  rating: numericStat,
  touches: numericStat,

  // Attack
  goals: numericStat,
  goalAssist: numericStat,
  ownGoals: numericStat,
  totalShots: numericStat,
  shotOffTarget: numericStat,
  onTargetScoringAttempt: numericStat,
  blockedScoringAttempt: numericStat,
  hitWoodwork: numericStat,
  bigChanceCreated: numericStat,
  bigChanceMissed: numericStat,
  expectedGoals: numericStat,
  expectedGoalsOnTarget: numericStat,
  expectedAssists: numericStat,
  totalOffside: numericStat,

  // Passing
  totalPass: numericStat,
  accuratePass: numericStat,
  totalLongBalls: numericStat,
  accurateLongBalls: numericStat,
  accurateOwnHalfPasses: numericStat,
  totalOwnHalfPasses: numericStat,
  accurateOppositionHalfPasses: numericStat,
  totalOppositionHalfPasses: numericStat,
  totalCross: numericStat,
  accurateCross: numericStat,
  keyPass: numericStat,

  // Duels and possession
  aerialLost: numericStat,
  aerialWon: numericStat,
  duelLost: numericStat,
  duelWon: numericStat,
  challengeLost: numericStat,
  dispossessed: numericStat,
  totalContest: numericStat,
  wonContest: numericStat,
  unsuccessfulTouch: numericStat,
  possessionLostCtrl: numericStat,

  // Defending
  totalClearance: numericStat,
  clearanceOffLine: numericStat,
  outfielderBlock: numericStat,
  interceptionWon: numericStat,
  ballRecovery: numericStat,
  lastManTackle: numericStat,
  totalTackle: numericStat,
  wonTackle: numericStat,
  errorLeadToAGoal: numericStat,
  errorLeadToAShot: numericStat,

  // Fouls and penalties
  fouls: numericStat,
  wasFouled: numericStat,
  penaltyConceded: numericStat,
  penaltyWon: numericStat,

  // Goalkeeping
  goalsConceded: numericStat,
  crossNotClaimed: numericStat,
  goodHighClaim: numericStat,
  savedShotsFromInsideTheBox: numericStat,
  penaltySave: numericStat,
  penaltyFaced: numericStat,
  saves: numericStat,
  punches: numericStat,
  totalKeeperSweeper: numericStat,
  accurateKeeperSweeper: numericStat,
  goalsPrevented: numericStat,
  keeperSaveValue: numericStat,

  // Ball carrying
  totalBallCarriesDistance: numericStat,
  ballCarriesCount: numericStat,
  totalProgression: numericStat,
  progressiveBallCarriesCount: numericStat,
  bestBallCarryProgression: numericStat,
  totalProgressiveBallCarriesDistance: numericStat,

  // Performance metrics
  shotValueNormalized: numericStat,
  passValueNormalized: numericStat,
  dribbleValueNormalized: numericStat,
  defensiveValueNormalized: numericStat,
  goalkeeperValueNormalized: numericStat,

  ratingVersions: z.looseObject({
    original: numericStat,
    alternative: numericStat
  }).optional(),

  statisticsType: z.looseObject({
    sportSlug: z.string(),
    statisticsType: z.string()
  }).optional()
});