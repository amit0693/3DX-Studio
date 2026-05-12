import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Admin user
  await prisma.user.upsert({
    where: { email: "admin@3dxstudio.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@3dxstudio.com",
      role: "admin",
    },
  });

  // Services
  const services = [
    { slug: "fdm", name: "FDM Printing", description: "Fused Deposition Modeling for functional prototypes", sortOrder: 1 },
    { slug: "sla", name: "SLA / Resin", description: "High-detail stereolithography prints", sortOrder: 2 },
    { slug: "engineering", name: "Engineering Materials", description: "Nylon, ASA, Carbon Fiber", sortOrder: 3 },
    { slug: "post-processing", name: "Post-Processing", description: "Sanding, priming, painting, assembly", sortOrder: 4 },
  ];

  for (const s of services) {
    await prisma.service.upsert({ where: { slug: s.slug }, update: {}, create: s });
  }

  // Material Pricing
  const pricing = [
    { material: "PLA" as const, pricePerCm3: 2.0, minPrice: 5.0, leadDays: 3 },
    { material: "ABS" as const, pricePerCm3: 2.5, minPrice: 6.0, leadDays: 4 },
    { material: "PETG" as const, pricePerCm3: 3.0, minPrice: 6.0, leadDays: 3 },
    { material: "TPU" as const, pricePerCm3: 4.0, minPrice: 8.0, leadDays: 5 },
    { material: "RESIN_STANDARD" as const, pricePerCm3: 4.0, minPrice: 8.0, leadDays: 4 },
    { material: "NYLON" as const, pricePerCm3: 5.0, minPrice: 10.0, leadDays: 5 },
    { material: "CARBON_FIBER" as const, pricePerCm3: 8.0, minPrice: 15.0, leadDays: 7 },
  ];

  for (const p of pricing) {
    await prisma.material_Pricing.upsert({
      where: { material: p.material },
      update: {},
      create: p,
    });
  }

  // Testimonials
  await prisma.testimonial.createMany({
    skipDuplicates: true,
    data: [
      { author: "Sarah Chen", company: "Design Studio", content: "Incredible precision and fast delivery!", rating: 5, sortOrder: 1 },
      { author: "Marcus Rodriguez", company: "Hardware Startup", content: "50+ iterations, consistent quality every time.", rating: 5, sortOrder: 2 },
      { author: "Dr. Emily Walsh", company: "Research Lab", content: "Best engineering-grade print quality I've found.", rating: 5, sortOrder: 3 },
    ],
  });

  console.log("✅ Seed complete");
}

main().catch(console.error).finally(() => prisma.$disconnect());
