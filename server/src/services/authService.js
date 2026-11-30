import prisma from "../lib/prisma.js";
import { hashPassword, comparePassword } from "../utils/password.js";

export const registerUser = async ({ name, email, password }) => {
  // Normalize the email before checking the database
  const normalizedEmail = email.trim().toLowerCase();

  // Check whether the email already exists
  const existingUser = await prisma.user.findUnique({
    where: {
      email: normalizedEmail,
    },
  });

  if (existingUser) {
    const error = new Error("Email is already registered");
    error.statusCode = 409;
    throw error;
  }

  const existingCustomer = await prisma.customer.findUnique({
    where: {
      email: normalizedEmail,
    },
    select: {
      id: true,
    },
  });

  // Hash the user's password
  const passwordHash = await hashPassword(password);

  // Create the User and Customer profile together
  const user = await prisma.user.create({
    data: {
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,

      customer: existingCustomer
        ? {
            connect: {
              id: existingCustomer.id,
            },
          }
        : {
            create: {
              name: name.trim(),
              email: normalizedEmail,
            },
          },
    },

    // Return only safe information
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      customer: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  return user;
};

export const loginUser = async ({ email, password }) => {
  const normalizedEmail = email.trim().toLowerCase();

  // Find the user in the database
  const user = await prisma.user.findUnique({
    where: {
      email: normalizedEmail,
    },
    select: {
      id: true,
      name: true,
      email: true,
      passwordHash: true,
      role: true,
      createdAt: true,
      customer: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  // Use the same error for unknown email and wrong password
  if (!user) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  // Compare the submitted password with the stored hash
  const isPasswordValid = await comparePassword(password, user.passwordHash);

  if (!isPasswordValid) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  // Never return the password hash
  const { passwordHash, ...safeUser } = user;

  return safeUser;
};
