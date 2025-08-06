import express from 'express';
import { ApolloServer, gql } from 'apollo-server-express';
import dotenv from 'dotenv';
import { typeDefs as rawTypeDefs } from './schema/typeDefs';
import { resolvers } from './resolvers';

dotenv.config();

const PORT = process.env.PORT || 4000;

const typeDefs = gql(rawTypeDefs);

async function startServer() {
  const app = express();

  app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
  });

  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();
  server.applyMiddleware({ app, path: '/graphql' });

  app.listen(PORT, () => {
    console.log(
      `🚀 Server ready at http://localhost:${PORT}${server.graphqlPath}`
    );
    console.log(`🔋 Health check at http://localhost:${PORT}/health`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start', err);
  process.exit(1);
});
