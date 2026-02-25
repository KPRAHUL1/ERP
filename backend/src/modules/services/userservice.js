import prisma from "../prisma/db.js";

// Get all users
export async function getAllUsers() {
  return await prisma.user.findMany();
}

// Get single user by ID
export async function getUserById(id) {
  return await prisma.user.findUnique({
    where: { id: parseInt(id) },
  });
}

// Create new user
export async function createUser(data) {
  return await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
    },
  });
}
