import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.store.createMany({
    data: [
      {
        name: 'Shop Novi Sad',
        address: 'Kralja Aleksandra 10',
        city: 'Novi Sad',
        country: 'Serbia',
        latitude: 45.2671,
        longitude: 19.8335,
      },
      {
        name: 'Shop Beograd',
        address: 'Knez Mihailova 2',
        city: 'Beograd',
        country: 'Serbia',
        latitude: 44.7866,
        longitude: 20.4489,
      },
    ],
  });
  console.log('Stores seeded.');
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());
