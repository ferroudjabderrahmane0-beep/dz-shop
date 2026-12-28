import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export async function getStoreSettings() {
  const existing = await prisma.storeSettings.findUnique({ where: { id: 1 } });
  if (existing) return existing;

  return prisma.storeSettings.create({
    data: {
      id: 1,
      whatsappNumber: process.env.DEFAULT_WHATSAPP_NUMBER || "213550000000",
    },
  });
}
