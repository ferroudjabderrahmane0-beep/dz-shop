/**
 * Idempotent bilingual clothing categories seed script.
 * Safe to run multiple times without creating duplicates.
 * Usage: node scripts/seed-categories.mjs
 */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const DEFAULT_CATEGORIES = [
  {
    slug: "femmes",
    nameAr: "ملابس نساء",
    nameFr: "Femmes",
    descAr: "تشكيلة ملابس نسائية عصرية وأنيقة.",
    descFr: "Collection de vêtements femme modernes et élégants.",
    sortOrder: 1,
  },
  {
    slug: "hommes",
    nameAr: "ملابس رجال",
    nameFr: "Hommes",
    descAr: "ملابس رجالية يومية وكلاسيكية.",
    descFr: "Vêtements homme décontractés et classiques.",
    sortOrder: 2,
  },
  {
    slug: "enfants",
    nameAr: "ملابس أطفال",
    nameFr: "Enfants",
    descAr: "ملابس مريحة وجميلة للأطفال.",
    descFr: "Vêtements confortables pour enfants.",
    sortOrder: 3,
  },
  {
    slug: "chemises",
    nameAr: "قمصان",
    nameFr: "Chemises & T-shirts",
    descAr: "قمصان وتيشيرتات بمقاسات وألوان متنوعة.",
    descFr: "Chemises et t-shirts en plusieurs tailles et couleurs.",
    sortOrder: 4,
  },
  {
    slug: "robes",
    nameAr: "فساتين",
    nameFr: "Robes",
    descAr: "فساتين مناسبات وإطلالات يومية.",
    descFr: "Robes de tous les jours et de soirée.",
    sortOrder: 5,
  },
  {
    slug: "pantalons",
    nameAr: "سراويل",
    nameFr: "Pantalons",
    descAr: "سراويل وجينز بقصات عصرية.",
    descFr: "Pantalons et jeans aux coupes modernes.",
    sortOrder: 6,
  },
  {
    slug: "vestes",
    nameAr: "سترات ومعاطف",
    nameFr: "Vestes & Manteaux",
    descAr: "سترات خفيفة ومعاطف شتوية.",
    descFr: "Vestes légères et manteaux de saison.",
    sortOrder: 7,
  },
  {
    slug: "accessoires",
    nameAr: "أحذية وإكسسوارات",
    nameFr: "Chaussures & Accessoires",
    descAr: "أحذية، حقائب وإكسسوارات لإكمال إطلالتك.",
    descFr: "Chaussures, sacs et accessoires pour compléter votre tenue.",
    sortOrder: 8,
  },
];

async function main() {
  for (const cat of DEFAULT_CATEGORIES) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {
        nameAr: cat.nameAr,
        nameFr: cat.nameFr,
        descAr: cat.descAr,
        descFr: cat.descFr,
        sortOrder: cat.sortOrder,
        isActive: true,
      },
      create: {
        slug: cat.slug,
        nameAr: cat.nameAr,
        nameFr: cat.nameFr,
        descAr: cat.descAr,
        descFr: cat.descFr,
        sortOrder: cat.sortOrder,
        isActive: true,
      },
    });
  }
  const count = await prisma.category.count();
  console.log(`Seeded categories successfully. Total categories in DB: ${count}`);
}

main()
  .catch((err) => {
    console.error("Failed to seed categories:", err.message);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
