const { ApolloServer, gql } = require('apollo-server');
const { buildSubgraphSchema } = require('@apollo/subgraph');

const typeDefs = gql`
  type Promo {
    id: ID!
    code: String!
    discount: Float!
    isValid: Boolean!
  }

  extend type Query {
    promos: [Promo]
    validatePromo(code: String!): Promo
  }

  extend type Mutation {
    createPromo(code: String!, discount: Float!): Promo
  }
`;

const resolvers = {
  Query: {
    promos: () => [{ id: "p1", code: "LIBURANASIK", discount: 0.1, isValid: true }],
    validatePromo: (_, { code }) => ({ id: "p1", code, discount: 0.1, isValid: true })
  },
  Mutation: {
    createPromo: (_, { code, discount }) => ({ id: "new-p", code, discount, isValid: true })
  }
};

const server = new ApolloServer({
  schema: buildSubgraphSchema({ typeDefs, resolvers })
});

server.listen({ port: 4000 }).then(({ url }) => {
  console.log(`🚀 Promo Service ready at ${url}`);
});