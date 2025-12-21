const { ApolloServer, gql } = require('apollo-server');
const { buildSubgraphSchema } = require('@apollo/subgraph');

const typeDefs = gql`
  type Member @key(fields: "id") {
    id: ID!
    email: String!
    fullName: String!
    points: Int
    status: String
  }

  extend type Query {
    me: Member
    memberById(id: ID!): Member
  }
`;

const resolvers = {
  Query: {
    me: () => ({ id: "1", email: "user@travel.com", fullName: "Budi Utama", points: 100, status: "GOLD" }),
    memberById: (_, { id }) => ({ id, email: "test@mail.com", fullName: "Member Test", points: 0, status: "BRONZE" })
  },
  Member: {
    __resolveReference(reference) {
      return { id: reference.id, email: "user@travel.com", fullName: "Budi Utama", points: 100, status: "GOLD" };
    }
  }
};

const server = new ApolloServer({
  schema: buildSubgraphSchema({ typeDefs, resolvers })
});

server.listen({ port: 4000 }).then(({ url }) => {
  console.log(`🚀 Membership Service ready at ${url}`);
});