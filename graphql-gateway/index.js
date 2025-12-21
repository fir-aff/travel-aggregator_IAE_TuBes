const { ApolloServer } = require('apollo-server');
const { ApolloGateway, IntrospectAndCompose } = require('@apollo/gateway');

const gateway = new ApolloGateway({
  // IntrospectAndCompose akan mengambil skema dari setiap service secara otomatis
  supergraphSdl: new IntrospectAndCompose({
    subgraphs: [
      { name: 'membership', url: 'http://membership-service:4000' },
      { name: 'hotel', url: 'http://hotel-service:4000' },
      { name: 'booking', url: 'http://booking-service:4000' },
      { name: 'payment', url: 'http://payment-service:4000' },
      { name: 'promo', url: 'http://promo-service:4000' },
    ],
  }),
});

const server = new ApolloServer({
  gateway,
  // Matikan subscription karena federation v1/v2 dasar biasanya menggunakan query/mutation
  subscriptions: false,
});

server.listen({ port: 4000 }).then(({ url }) => {
  console.log(`🚀 Gateway ready at ${url}`);
});