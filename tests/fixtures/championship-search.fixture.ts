import {
  championshipFixture
} from "./championship.fixture.js";

export const championshipSearchFixture = {
  uniqueTournaments: [
    {
      ...championshipFixture.uniqueTournament,
      userCount: 326898
    },
    {
      id: 390,
      name: "Brasileirão Série B",
      slug: "brasileirao-serie-b",
      userCount: 73254,
      category: championshipFixture.uniqueTournament.category,
      gender: "M"
    }
  ]
};

export const multiSportSearchFixture = {
  uniqueTournaments: [
    {
      id: 17,
      name: "Premier League",
      slug: "premier-league",
      userCount: 1179548,
      category: {
        id: 1,
        name: "England",
        slug: "england",
        sport: {
          id: 1,
          name: "Football",
          slug: "football"
        }
      },
      gender: "M"
    },
    {
      id: 11165,
      name: "Indian Premier League",
      slug: "indian-premier-league",
      userCount: 22746,
      category: {
        id: 1350,
        name: "India",
        slug: "india",
        sport: {
          id: 62,
          name: "Cricket",
          slug: "cricket"
        }
      },
      gender: "M"
    },
    {
      id: 11565,
      name: "Premier League Darts",
      slug: "premier-league-darts",
      userCount: 7776,
      category: {
        id: 104,
        name: "International",
        slug: "international",
        sport: {
          id: 22,
          name: "Darts",
          slug: "darts"
        }
      },
      gender: "X"
    }
  ]
};

export const emptySearchFixture = {
  uniqueTournaments: []
};