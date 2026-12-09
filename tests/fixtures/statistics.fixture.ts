export const possessionFixture = {
  name: "Ball possession",
  key: "ballPossession",

  home: "45%",
  away: "55%",

  homeValue: 45,
  awayValue: 55,

  compareCode: 2,
  statisticsType: "positive",
  valueType: "event",
  renderType: 2
};

export const longBallsFixture = {
  name: "Long balls",
  key: "accurateLongBalls",

  home: "13/37 (35%)",
  away: "21/48 (44%)",

  homeValue: 13,
  awayValue: 21,

  homeTotal: 37,
  awayTotal: 48,

  compareCode: 2,
  statisticsType: "positive",
  valueType: "team",
  renderType: 3
};

export const statisticsFixture = {
  statistics: [
    {
      period: "ALL",

      groups: [
        {
          groupName: "Match overview",
          statisticsItems: [possessionFixture]
        },
        {
          groupName: "Passes",
          statisticsItems: [longBallsFixture]
        }
      ]
    },
    {
      period: "1ST",
      groups: []
    },
    {
      period: "2ND",
      groups: []
    }
  ]
};