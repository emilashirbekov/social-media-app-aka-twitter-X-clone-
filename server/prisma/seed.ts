import { PrismaClient } from '@prisma/client';
import { faker } from '@faker-js/faker';

const prisma = new PrismaClient();

async function main() {
  const users = await prisma.user.findMany();

  if (users.length === 0) {
    console.error('❌ Нет пользователей! Нужно сначала засеять User.');
    return;
  }

  for (let i = 0; i < 20; i++) {
    const randomUser = users[Math.floor(Math.random() * users.length)];

    await prisma.post.create({
      data: {
        content: faker.lorem.paragraph({ min: 1, max: 3 }),
        imageUrl: faker.datatype.boolean()
          ? faker.image.urlLoremFlickr({ category: 'nature' })
          : null,
        authorId: randomUser.id,
      },
    });
  }

  console.log('✅ 20 постов созданы!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
