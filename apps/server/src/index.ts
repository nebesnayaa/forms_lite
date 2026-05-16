import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

import { schema } from "./schema";
import { resolvers } from "./resolvers";

async function startServer() {
  const server = new ApolloServer({
    typeDefs: schema,
    resolvers,
  });

  const { url } =
    await startStandaloneServer(
      server,
      {
        listen: {
          port: 4000,
        },
      }
    );

  console.log(`Server ready at ${url}`);
};

startServer();