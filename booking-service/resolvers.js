// booking-service/resolvers.js (Contoh Konsep)
const axios = require('axios');

const resolvers = {
  Query: {
    searchFlights: async (_, { origin, destination, date }) => {
      console.log(`🔍 Mencari penerbangan dari ${origin} ke ${destination} pada ${date}`);
    //   try {
    //     // Ganti URL ini dengan IP/Domain kelompok JMK AIR
    //     const response = await axios.get(`http://jmk-air-service/api/flights?from=${origin}&to=${destination}`);
        
    //     // Mapping data dari format mereka ke format GraphQL kita
    //     return response.data.map(flight => ({
    //       flightId: flight.kode_penerbangan,
    //       airline: "JMK AIR",
    //       price: flight.harga,
    //       time: flight.waktu_berangkat
    //     }));
    //   } catch (error) {
    //     console.error("Gagal koneksi ke JMK AIR");
    //     return []; // Return kosong jika error
    //   }

    return [
        {
          id: "FL-101",
          airline: "JMK AIR (Mock)",
          flightNumber: "JA-777",
          origin: origin,
          destination: destination,
          departureTime: "08:00",
          arrivalTime: "10:00",
          price: 1500000
        },
        {
          id: "FL-102",
          airline: "JMK AIR (Mock)",
          flightNumber: "JA-999",
          origin: origin,
          destination: destination,
          departureTime: "15:00",
          arrivalTime: "17:00",
          price: 1800000
        }
      ];
    }
  }
};