const sport = {
  id: 1,
  name: "Football",
  slug: "football"
};

const country = {
  alpha2: "EN",
  alpha3: "ENG",
  name: "England",
  slug: "england"
};

const category = {
  id: 1,
  name: "England",
  slug: "england",
  sport,
  country
};

export const upcomingMatchFixture = {
  id: 16363717,
  slug: "liverpool-fc-leeds-united",
  customId: "JsU",

  tournament: {
    id: 1,
    name: "Premier League",
    slug: "premier-league",
    category,

    uniqueTournament: {
      id: 17,
      name: "Premier League",
      slug: "premier-league",
      category
    }
  },

  season: {
    id: 96668,
    name: "Premier League 26/27",
    year: "26/27",
    editor: false
  },

  roundInfo: {
    round: 15
  },

  status: {
    code: 0,
    type: "notstarted",
    description: "Not started"
  },

  homeTeam: {
    id: 44,
    name: "Liverpool FC",
    slug: "liverpool",
    shortName: "Liverpool",
    nameCode: "LIV",
    gender: "M",
    sport,
    country,
    national: false,
    disabled: false,
    type: 0,
    userCount: 3739417,
    teamColors: {
      primary: "#cc0000",
      secondary: "#ffffff",
      text: "#ffffff"
    }
  },

  awayTeam: {
    id: 34,
    name: "Leeds United",
    slug: "leeds-united",
    shortName: "Leeds",
    nameCode: "LEE",
    gender: "M",
    sport,
    country,
    national: false,
    disabled: false,
    type: 0,
    userCount: 259887,
    teamColors: {
      primary: "#ffffff",
      secondary: "#1d4189",
      text: "#1d4189"
    }
  },

  homeScore: {},
  awayScore: {},
  time: {},

  startTimestamp: 1797087600,
  feedLocked: true
};

export const finishedMatchFixture = {
  ...upcomingMatchFixture,

  status: {
    code: 100,
    type: "finished",
    description: "Ended"
  },

  homeScore: {
    current: 2,
    display: 2,
    period1: 1,
    period2: 1,
    normaltime: 2
  },

  awayScore: {
    current: 1,
    display: 1,
    period1: 0,
    period2: 1,
    normaltime: 1
  },

  winnerCode: 1,
  hasXg: true,
  hasEventPlayerStatistics: true,
  hasEventPlayerHeatMap: true
};

export const matchResponseFixture = {
  event: {
    ...upcomingMatchFixture,

    venue: {
      id: 579,
      name: "Anfield",
      slug: "anfield",
      capacity: 61276
    },

    defaultPeriodCount: 2,
    defaultPeriodLength: 45,
    defaultOvertimeLength: 15
  }
};

export const roundMatchesFixture = {
  events: [upcomingMatchFixture],
  hasNextPage: false
};

export const previousMatchesFixture = {
  events: [finishedMatchFixture],
  hasNextPage: true
};

export const upcomingMatchesFixture = {
  events: [upcomingMatchFixture],
  hasNextPage: true
};

export const emptyMatchesFixture = {
  events: [],
  hasNextPage: false
};