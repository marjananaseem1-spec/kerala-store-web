import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.product.deleteMany()
  await prisma.category.deleteMany()

  const dresses = await prisma.category.create({
    data: {
      slug: 'dresses',
      name: 'Traditional Kerala Dresses',
      blurb: 'Kasavu sarees, set mundu & bridal classics.',
      cardImage:
        'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=900&q=80',
      sortOrder: 0,
    },
  })

  const hampers = await prisma.category.create({
    data: {
      slug: 'hampers',
      name: 'Gift Hampers',
      blurb: 'Wedding, festive & corporate curated boxes.',
      cardImage:
        'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=900&q=80',
      sortOrder: 1,
    },
  })

  const products = [
    {
      slug: 'kasavu-saree',
      name: 'Kasavu Saree',
      price: 4899,
      shortDescription:
        'Classic off-white cotton with rich golden kasavu border — timeless Kerala elegance.',
      description:
        'Handpicked pure cotton Kasavu saree with traditional zari border. Ideal for festivals, temple visits, and celebrations. Lightweight drape with a soft finish and authentic Kerala craftsmanship. Includes blouse fabric piece.',
      image:
        'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80',
      subCategory: 'kasavu',
      sortOrder: 0,
      categoryId: dresses.id,
    },
    {
      slug: 'set-mundu',
      name: 'Set Mundu',
      price: 3299,
      shortDescription:
        'Two-piece mundu-neriyathu set in fine cotton with kasavu detailing.',
      description:
        'Traditional Set Mundu for women: matching mundu and neriyathu with golden kasavu. Breathable cotton, perfect for Onam, weddings, and cultural events. Care instructions included; available in standard draping lengths.',
      image:
        'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80',
      subCategory: 'mundu',
      sortOrder: 1,
      categoryId: dresses.id,
    },
    {
      slug: 'kerala-bridal-saree',
      name: 'Kerala Bridal Saree',
      price: 12999,
      shortDescription:
        'Opulent bridal kasavu with intricate border work for your special day.',
      description:
        'Statement Kerala bridal saree featuring enhanced kasavu work and premium fabric. Designed for wedding ceremonies and receptions. Consultation available for blouse pairing and styling. Made to order options on request.',
      image:
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80',
      subCategory: 'bridal',
      sortOrder: 2,
      categoryId: dresses.id,
    },
    {
      slug: 'wedding-hampers',
      name: 'Wedding Hampers',
      price: 5499,
      shortDescription:
        'Curated gifts for couples and guests — sweets, decor accents, and keepsakes.',
      description:
        'Luxury wedding hamper with artisanal treats, scented elements, and elegant packaging. Customisable labels and bulk orders for mehndi or reception favours. Minimum lead time 5–7 business days for personalisation.',
      image:
        'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80',
      subCategory: 'wedding',
      sortOrder: 0,
      categoryId: hampers.id,
    },
    {
      slug: 'festive-hampers',
      name: 'Festive Hampers',
      price: 3999,
      shortDescription:
        'Seasonal delights for Onam, Vishu, and year-round celebrations.',
      description:
        'Festive gift box with traditional snacks, premium dry fruits, and decorative touches. Seasonal variants available; perfect for family gifting and corporate festival outreach.',
      image:
        'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=80',
      subCategory: 'festive',
      sortOrder: 1,
      categoryId: hampers.id,
    },
    {
      slug: 'corporate-hampers',
      name: 'Corporate Hampers',
      price: 4599,
      shortDescription:
        'Professional gifting with branded options for teams and clients.',
      description:
        'Executive hamper with gourmet selections, reusable packaging, and optional logo cards. Volume pricing for 10+ units. Ideal for Diwali, year-end thanks, and client appreciation.',
      image:
        'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=800&q=80',
      subCategory: 'corporate',
      sortOrder: 2,
      categoryId: hampers.id,
    },
  ]

  for (const p of products) {
    await prisma.product.create({ data: p })
  }

  console.log('Seeded categories and products.')
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e)
    prisma.$disconnect()
    process.exit(1)
  })
