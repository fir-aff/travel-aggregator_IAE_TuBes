const { ApolloServer, gql } = require('apollo-server');
const { buildSubgraphSchema } = require('@apollo/subgraph');

const typeDefs = gql`
  type Booking @key(fields: "id") {
    id: ID!
    memberId: ID!
    itemId: ID! # Bisa ID Hotel atau ID Flight dari JMK69
    status: String!
  }

  extend type Query {
    myBookings: [Booking]
    # Endpoint untuk JMK69 menarik data manifest (Provider)
    getBookingForManifest(id: ID!): Booking
  }

  extend type Mutation {
    # Contoh konsumsi data Flight dari JMK69 (Consumer)
    createFlightBooking(flightScheduleId: ID!, passengerName: String!): Booking
  }
`;

const resolvers = {
  Query: {
    myBookings: () => [{ id: "b1", memberId: "1", itemId: "flight-jmk-01", status: "PAID" }],
    getBookingForManifest: (_, { id }) => ({ id, memberId: "1", itemId: "flight-jmk-01", status: "PAID" })
  },
  Mutation: {
    createFlightBooking: (_, { flightScheduleId, passengerName }) => {
      // Di sini nanti tambahkan logika fetch ke GraphQL JMK69
      return { id: "b-new", memberId: "1", itemId: flightScheduleId, status: "PENDING" };
    }
  }
};

const server = new ApolloServer({
  schema: buildSubgraphSchema({ typeDefs, resolvers })
});

server.listen({ port: 4000 }).then(({ url }) => {
  console.log(`🚀 Booking Service ready at ${url}`);
});