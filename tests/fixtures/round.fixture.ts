export const roundsFixture = {
  currentRound: {
    round: 38
  },
  rounds: Array.from(
    { length: 38 },
    (_, index) => ({
      round: index + 1
    })
  )
};