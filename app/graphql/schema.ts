import { makeExecutableSchema } from "@graphql-tools/schema";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const typeDefs = /* GraphQL */ `
  type Store {
    id: ID!
    name: String!
    address: String!
    city: String!
    country: String!
    latitude: Float!
    longitude: Float!
    createdAt: String!
    updatedAt: String!
  }

  type Query {
    stores: [Store!]!
  }
`;

const resolvers = {
  Query: {
    stores: async () => {
      return await prisma.store.findMany();
    },
  },
};

export const schema = makeExecutableSchema({
  typeDefs,
  resolvers,
});
