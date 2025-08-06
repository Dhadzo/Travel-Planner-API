export const typeDefs = `
type City {
  id: String!
  name: String!
  country: String!
  latitude: Float!
  longitude: Float!
}

type Weather {
  temperature: Float!
  description: String!
  icon: String
}

enum ActivityType {
  SKIING
  SURFING
  INDOOR_SIGHTSEEING
  OUTDOOR_SIGHTSEEING
}

type ActivityRanking {
  activity: ActivityType!
  score: Float!
}

type Query {
  hello: String!
  citySuggestions(query: String!): [City!]!
  weather(cityId: String!): Weather!
  activityRanking(cityId: String!): [ActivityRanking!]!
}
`;
