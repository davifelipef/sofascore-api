export const mycaelFixture = {
  id: 1128850,
  name: "Mycael",
  slug: "mycael",
  position: "G",
  jerseyNumber: "1"
};

export const alissonFixture = {
  id: 243609,
  name: "Alisson",
  slug: "alisson",
  position: "G",
  jerseyNumber: "1"
};

export const kitColorFixture = {
  primary: "cc0000",
  number: "6c6360",
  outline: "cc0000",
  fancyNumber: "ffffff"
};

export const finishedLineupsFixture = {
  confirmed: true,

  home: {
    formation: "3-4-2-1",

    playerColor: kitColorFixture,

    players: [
      {
        player: mycaelFixture,
        teamId: 1967,
        shirtNumber: 1,
        jerseyNumber: "1",
        position: "G",
        substitute: false,

        statistics: {
          minutesPlayed: 90,
          saves: 2,
          goalsConceded: 1,
          goals: 0,
          rating: 6.6,
          goalsPrevented: -0.6487,

          ratingVersions: {
            original: 6.6,
            alternative: 6.5
          },

          statisticsType: {
            sportSlug: "football",
            statisticsType: "player"
          }
        }
      },
      {
        player: {
          id: 999999,
          name: "Test Substitute",
          slug: "test-substitute"
        },

        teamId: 1967,
        substitute: true,

        statistics: {
          totalShots: 0,

          statisticsType: {
            sportSlug: "football",
            statisticsType: "player"
          }
        }
      }
    ],

    missingPlayers: [
      {
        player: {
          id: 925124,
          name: "Kevin Viveros",
          slug: "kevin-viveros"
        },

        type: "missing",
        reason: 4,
        description: "pending_transfer",
        externalType: 114,
        expectedEndDate: "2026-12-03T03:30:00+00:00"
      }
    ],

    supportStaff: []
  },

  away: {
    formation: "3-4-2-1",
    players: []
  },

  statisticalVersion: 3
};

export const upcomingLineupsFixture = {
  confirmed: false,

  home: {
    formation: "4-2-3-1",

    players: [
      {
        player: alissonFixture,

        teamId: 44,
        shirtNumber: 1,
        jerseyNumber: "1",
        position: "G",
        substitute: false,

        avgRating: 7.05,

        seasonRatingBreakdown: {
          goalkeeping: {
            value: 0.17,
            goalsPrevented: 0.4701,
            savesPerGame: 2.86
          }
        }
      }
    ]
  },

  away: {
    formation: "3-4-2-1",
    players: []
  },

  statisticalVersion: 3
};