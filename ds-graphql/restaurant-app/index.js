const express = require('express');
const { ApolloServer } = require('apollo-server-express');
const { readFileSync } = require('fs');
const resolvers = require('./resolvers');

async function startServer() {
  const app = express();

  const typeDefs = readFileSync('./schema.graphql', 'utf8');
  const server = new ApolloServer({ typeDefs, resolvers });

  await server.start();
  server.applyMiddleware({ app });

  app.listen({ port: 4000 }, () =>
    console.log(`🚀 Server läuft auf http://localhost:4000${server.graphqlPath}`)
  );
}

startServer();