export const brazilFixture = {
  alpha2: "BR",
  alpha3: "BRA",
  name: "Brazil",
  slug: "brazil"
};

export const footballFixture = {
  id: 1,
  name: "Football",
  slug: "football"
};

export const palmeirasFixture = {
  id: 1963,
  name: "Palmeiras",
  slug: "palmeiras",
  shortName: "Palmeiras",
  nameCode: "PAL",
  gender: "M",
  sport: footballFixture,
  country: brazilFixture,
  national: false,
  disabled: false,
  type: 0,
  userCount: 593857,
  teamColors: {
    primary: "#339966",
    secondary: "#336633",
    text: "#336633"
  }
};

export const teamsFixture = {
  teams: [
    palmeirasFixture,
    {
      id: 1981,
      name: "São Paulo",
      slug: "sao-paulo",
      shortName: "São Paulo",
      nameCode: "SPA",
      sport: footballFixture,
      country: brazilFixture,
      national: false
    }
  ]
};

export const teamFixture = {
  team: {
    ...palmeirasFixture,

    foundationDateTimestamp: -1746748800,

    manager: {
      id: 784709,
      name: "Abel Ferreira",
      slug: "abel-ferreira",
      country: {
        alpha2: "PT",
        alpha3: "PRT",
        name: "Portugal",
        slug: "portugal"
      }
    },

    venue: {
      id: 15699,
      name: "Nubank Parque",
      slug: "allianz-parque",
      capacity: 43713,
      venueCoordinates: {
        latitude: -23.527497,
        longitude: -46.678528
      }
    }
  },

  pregameForm: {
    avgRating: "6.95",
    position: 2,
    value: "74",
    form: ["D", "W", "L", "D", "L"]
  },

  editorEntity: false
};