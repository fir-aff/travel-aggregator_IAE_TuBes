const { ApolloServer, gql } = require('apollo-server');
const { buildSubgraphSchema } = require('@apollo/subgraph');

const typeDefs = gql`
  type Hotel {
    id: ID!
    name: String!
    location: String!
    rooms: [Room]
  }

  type Room {
    id: ID!
    type: String!
    price: Float!
  }

  extend type Query {
    hotels: [Hotel]
    hotel(id: ID!): Hotel
  }
`;

const resolvers = {
  Query: {
    hotels: () => [{ id: "h1", name: "Hotel Transylvania", location: "Bali", rooms: [] }],
    hotel: (_, { id }) => ({ id, name: "Hotel Test", location: "Jakarta", rooms: [] })
  }
};

const server = new ApolloServer({
  schema: buildSubgraphSchema({ typeDefs, resolvers })
});

server.listen({ port: 4000 }).then(({ url }) => {
  console.log(`🚀 Hotel Service ready at ${url}`);
});