import prisma from "../lib/prisma.js";
import { hashPassword } from "../utils/password.js";

const createAdmin = async () => {
  try {
    const passwordHash = await hashPassword("AdminTest123!");

    const admin = await prisma.user.create({
      data: {
        name: "Bookify Admin",
        email: "admin@bookify.local",
        passwordHash,
        role: "ADMIN",
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });

    console.log("Admin account created successfully:");
    console.log(admin);
  } catch (error) {
    console.error("Failed to create admin:", error.message);
  } finally {
    await prisma.$disconnect();
  }
};

createAdmin();
