
import { PrismaClient } from "@prisma/client";
import dotenv from "dotenv";

dotenv.config();

export const prisma = new PrismaClient();

export const connectDB = async () => {
  try {
    await prisma.$connect();
    console.log("MySQL Connected successfully!");
  } catch (error) {
    console.error("MySQL Connection Error:", error.message);
    throw error;
  }
};
