import { ProductStatus } from "@prisma/client";
import { prisma } from "../src/lib/prisma/client";

async function main() {
  const zones = [
    { name: "Nairobi CBD", flatFee: 30000, sortOrder: 1 },
    { name: "Westlands", flatFee: 35000, sortOrder: 2 },
    { name: "Kilimani", flatFee: 35000, sortOrder: 3 },
    { name: "Rongai", flatFee: 50000, sortOrder: 4 },
  ];

  for (const zone of zones) {
    await prisma.deliveryZone.upsert({
      where: { name: zone.name },
      create: zone,
      update: zone,
    });
  }

  const products = [
    {
      name: "Vintage Saddle Shoulder",
      slug: "vintage-saddle-shoulder",
      shortDescription: "Structured shoulder silhouette with warm brown leather finish.",
      conditionNote: "Very good thrift condition",
      price: 950000,
      status: ProductStatus.AVAILABLE,
      featured: true,
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1400&auto=format&fit=crop",
    },
    {
      name: "Classic Black Top Handle",
      slug: "classic-black-top-handle",
      shortDescription: "Elegant top-handle shape suited for daily smart wear.",
      conditionNote: "Excellent condition",
      price: 870000,
      status: ProductStatus.AVAILABLE,
      featured: true,
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1400&auto=format&fit=crop",
    },
    {
      name: "Tan Box Crossbody",
      slug: "tan-box-crossbody",
      shortDescription: "Compact box crossbody with polished hardware accents.",
      conditionNote: "Good condition",
      price: 720000,
      status: ProductStatus.AVAILABLE,
      featured: false,
      image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?q=80&w=1400&auto=format&fit=crop",
    },
  ];

  for (const product of products) {
    const existing = await prisma.product.findUnique({ where: { slug: product.slug } });

    if (!existing) {
      await prisma.product.create({
        data: {
          name: product.name,
          slug: product.slug,
          shortDescription: product.shortDescription,
          conditionNote: product.conditionNote,
          price: product.price,
          status: product.status,
          featured: product.featured,
          images: {
            create: {
              url: product.image,
              altText: product.name,
              sortOrder: 0,
            },
          },
        },
      });
    }
  }

  await prisma.appSetting.upsert({
    where: { key: "reservation_expiry_hours" },
    create: {
      key: "reservation_expiry_hours",
      value: { hours: 120 },
    },
    update: {
      value: { hours: 120 },
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
