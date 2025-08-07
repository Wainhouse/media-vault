import { PrismaClient } from "db";
import bcrypt from "bcryptjs";
import { signToken } from "../lib/jwt";

const prisma = new PrismaClient();

export async function handleRegister(data: {
  email: string;
  password: string;
}): Promise<string> {
  const { password } = data;
  const email = data.email.toLowerCase().trim();
  if (!email || !password) {
    throw new Error("Email and password are required");
  }
  try {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      throw new Error("User already exists");
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { email, passwordHash },
    });

    return signToken(user.id);
  } catch (err) {
    console.error("Failed during user registration:", err);
    throw new Error("Something went wrong");
  }
}

export async function handleLogin(data: {
  email: string;
  password: string;
}): Promise<string> {
  const { password } = data;
  const email = data.email.toLowerCase().trim();
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      throw new Error("Invalid credentials");
    }

    return signToken(user.id);
  } catch (err) {
    console.error("Failed during user login:", err);
    throw new Error("Something went wrong");
  }
}
