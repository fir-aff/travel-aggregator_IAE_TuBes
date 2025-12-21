const { ApolloServer, gql } = require('apollo-server');
const { buildSubgraphSchema } = require('@apollo/subgraph');

const typeDefs = gql`
  type Transaction {
    id: ID!
    bookingId: ID!
    amount: Float!
    status: String!
  }

  extend type Query {
    getTransaction(bookingId: ID!): Transaction
  }
`;

const resolvers = {
  Query: {
    getTransaction: (_, { bookingId }) => ({ id: "t1", bookingId, amount: 500000, status: "SUCCESS" })
  }
};

const server = new ApolloServer({
  schema: buildSubgraphSchema({ typeDefs, resolvers })
});

server.listen({ port: 4000 }).then(({ url }) => {
  console.log(`🚀 Payment Service ready at ${url}`);
});