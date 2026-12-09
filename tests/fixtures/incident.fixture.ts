import {
  kitColorFixture
} from "./lineup.fixture.js";

const gilberto = {
  id: 261687,
  name: "Gilberto",
  slug: "gilberto"
};

const benavidez = {
  id: 981452,
  name: "Gastón Benavídez",
  slug: "gaston-benavidez"
};

export const incidentsFixture = {
  incidents: [
    {
      incidentType: "period",
      text: "FT",
      time: 90,
      addedTime: 999,
      homeScore: 1,
      awayScore: 1,
      isLive: false
    },
    {
      id: 126096232,
      incidentType: "card",
      incidentClass: "yellow",
      player: gilberto,
      playerName: "Gilberto",
      time: 90,
      addedTime: 4,
      isHome: true,
      reason: "Foul",
      rescinded: false
    },
    {
      id: 127491998,
      incidentType: "substitution",
      incidentClass: "regular",
      playerIn: gilberto,
      playerOut: benavidez,
      time: 79,
      injury: false,
      isHome: true
    },
    {
      id: 126096140,
      incidentType: "card",
      incidentClass: "red",
      time: -5,
      benchTime: 58,
      isHome: false,
      reason: "Argument",
      rescinded: false,

      manager: {
        id: 123956,
        name: "Dorival Júnior",
        slug: "dorival-junior"
      }
    },
    {
      incidentType: "injuryTime",
      time: 90,
      addedTime: 0,
      length: 6
    },
    {
      id: 999999,
      incidentType: "goal",
      incidentClass: "ownGoal",
      time: 45,
      player: benavidez,
      isHome: false,
      homeScore: 0,
      awayScore: 1
    },
    {
      id: 999998,
      incidentType: "varDecision",
      incidentClass: "goal",
      time: 45,
      player: benavidez,
      isHome: false,
      confirmed: true
    }
  ],

  home: {
    playerColor: kitColorFixture
  },

  away: {
    playerColor: {
      primary: "ffffff",
      number: "000000"
    }
  }
};

export const emptyIncidentsFixture = {
  incidents: [],

  home: {
    playerColor: kitColorFixture
  },

  away: {
    playerColor: {
      primary: "f4f330",
      number: "17277f"
    }
  }
};