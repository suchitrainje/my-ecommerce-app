const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  // ---- Create test user (for submission.json) ----
  const user = await prisma.user.upsert({
    where: { email: "test.user@example.com" },
    update: {},
    create: {
      name: "Test User",
      email: "test.user@example.com",
    },
  });

  // ---- Create products ----
  const products = [
    {
      name: "Wireless Headphones",
      description: "High quality wireless headphones",
      price: 2999,
      imageUrl: "https://via.placeholder.com/300",
    },
    {
      name: "Smart Watch",
      description: "Water resistant smart watch",
      price: 4999,
      imageUrl: "https://via.placeholder.com/300",
    },
    {
      name: "Bluetooth Speaker",
      description: "Portable bluetooth speaker",
      price: 1999,
      imageUrl: "https://via.placeholder.com/300",
    },
  ];

  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  // ---- Create empty cart for user ----
  await prisma.cart.upsert({
    where: { userId: user.id },
    update: {},
    create: {
      userId: user.id,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
