import {
  brazilFixture,
  palmeirasFixture
} from "./team.fixture.js";

export const carlosMiguelFixture = {
  id: 973738,
  name: "Carlos Miguel",
  slug: "carlos-miguel",
  shortName: "C. Miguel",
  team: palmeirasFixture,
  country: brazilFixture,
  position: "G",
  positionsDetailed: ["GK"],
  jerseyNumber: "1",
  shirtNumber: 1,
  height: 204,
  preferredFoot: "Left",
  gender: "M",
  dateOfBirthTimestamp: 907891200,
  contractUntilTimestamp: 1911686400,
  proposedMarketValue: 9800000,
  proposedMarketValueRaw: {
    value: 9800000,
    currency: "EUR"
  }
};

export const vitorRoqueFixture = {
  id: 1150391,
  name: "Vitor Roque",
  firstName: "Vitor Roque",
  slug: "vitor-roque",
  shortName: "V. Roque",
  team: palmeirasFixture,
  country: brazilFixture,
  position: "F",
  positionsDetailed: ["ST"],
  jerseyNumber: "9",
  shirtNumber: 9,
  height: 174,
  weight: 76,
  preferredFoot: "Right",
  proposedMarketValueRaw: {
    value: 39000000,
    currency: "EUR"
  }
};

export const playerFixture = {
  player: carlosMiguelFixture
};

export const playersFixture = {
  players: [
    {
      player: vitorRoqueFixture
    },
    {
      player: carlosMiguelFixture
    }
  ]
};