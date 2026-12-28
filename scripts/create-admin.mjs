/**
 * Secure Initial Admin Account Creation Script
 * Usage:
 *   Windows PowerShell:
 *     $env:ADMIN_EMAIL="owner@yourstore.dz"
 *     $env:ADMIN_PASSWORD="StrongUniquePassword123!"
 *     $env:ADMIN_NAME="Store Owner"
 *     npm run admin:create
 *
 * Or pass interactively in the terminal (no hardcoded credentials).
 */
import crypto from "crypto";
import readline from "readline";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto
    .scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 })
    .toString("hex");
  return `scrypt:${salt}:${derived}`;
}

function ask(rl, prompt) {
  return new Promise((resolve) => rl.question(prompt, resolve));
}

async function main() {
  let email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  let password = process.env.ADMIN_PASSWORD;
  let name = process.env.ADMIN_NAME?.trim();

  if (!email || !password) {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    if (!email) email = (await ask(rl, "Admin Email: ")).trim().toLowerCase();
    if (!name) name = (await ask(rl, "Admin Name [Store Owner]: ")).trim() || "Store Owner";
    if (!password) password = await ask(rl, "Admin Password (min 8 chars): ");
    rl.close();
  }

  if (!email || !email.includes("@")) {
    throw new Error("A valid email address is required.");
  }
  if (!password || password.length < 8) {
    throw new Error("Password must be at least 8 characters long.");
  }

  const passwordHash = hashPassword(password);

  const user = await prisma.user.upsert({
    where: { email },
    update: {
      name: name || "Store Owner",
      passwordHash,
      role: "SUPER_ADMIN",
      isActive: true,
    },
    create: {
      email,
      name: name || "Store Owner",
      passwordHash,
      role: "SUPER_ADMIN",
      isActive: true,
    },
    select: { id: true, email: true, name: true, role: true },
  });

  // Ensure singleton StoreSettings exists
  await prisma.storeSettings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      whatsappNumber: process.env.DEFAULT_WHATSAPP_NUMBER || "213550000000",
    },
  });

  console.log("Admin account ready:", user);
}

main()
  .catch((err) => {
    console.error("Failed to create admin:", err.message);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
