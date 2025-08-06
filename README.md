# Travel Planner GraphQL API

## Overview

This project is a GraphQL API for a travel planning application. It provides city suggestions, weather forecasts, and activity rankings based on weather. The API is built with Node.js, TypeScript, Express, and Apollo Server. Weather and geolocation data are sourced from the OpenMeteo API.

### Architecture & Technical Choices

- **GraphQL** for flexible queries and future extensibility.
- **Apollo Server with Express** for easy integration and middleware support.
- **Modular code structure**: schema, resolvers, and services are separated for maintainability.
- **Jest & Supertest** for unit and integration testing.
- **Environment variables** for API URLs.

### Use of AI Tools

Used Cursor for brainstorming GraphQL schema design and generating initial test structures. Applied judgment by customizing all generated code to fit the modular architecture, ensuring realistic test scenarios, and maintaining TypeScript best practices throughout the implementation.

### Omissions & Trade-offs

- No persistent database; all data comes from OpenMeteo.
- Activity ranking uses simple rules, not machine learning or user preferences.
- Error handling is basic to keep the code simple.

### Improvements & Extensions

- Add user accounts and trip planning features.
- Store user data and preferences in a database.
- Improve activity ranking with more advanced logic or external data.
- Add more detailed error handling and logging.

## How to run

1. Install dependencies:
   npm install
2. Add a .env file (see GEO_API and WEATHER_API in code, or use defaults)
3. Start the server:
   npm run dev

## How to test

npm test

## Example queries

```
query {
  citySuggestions(query: "London") { id name country latitude longitude }
}

query {
  weather(cityId: "51.5074,-0.1278") { temperature description icon }
}

query {
  activityRanking(cityId: "51.5074,-0.1278") { activity score }
}
```
