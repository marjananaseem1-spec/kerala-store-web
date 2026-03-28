import cors from 'cors'
import express from 'express'
import { PrismaClient } from '@prisma/client'
import { createAdminRouter } from './admin.js'

const prisma = new PrismaClient()
const app = express()
const PORT = process.env.PORT || 4000

app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173'] }))
app.use(express.json())

app.use('/api/admin', createAdminRouter(prisma))

function mapProduct(row) {
  return {
    id: row.id,
    slug: row.slug,
    category: row.category.slug,
    subCategory: row.subCategory,
    name: row.name,
    price: row.price,
    shortDescription: row.shortDescription,
    description: row.description,
    image: row.image,
  }
}

/** Homepage category cards */
app.get('/api/categories', async (_req, res) => {
  try {
    const rows = await prisma.category.findMany({
      orderBy: { sortOrder: 'asc' },
    })
    res.json(
      rows.map((c) => ({
        slug: c.slug,
        title: c.name,
        blurb: c.blurb,
        image: c.cardImage,
        to: `/${c.slug}`,
      })),
    )
  } catch (e) {
    console.error(e)
    res.status(500).json({ error: 'Failed to load categories' })
  }
})

/** All products (for client-side search & filters) */
app.get('/api/products', async (_req, res) => {
  try {
    const rows = await prisma.product.findMany({
      include: { category: true },
      orderBy: [{ categoryId: 'asc' }, { sortOrder: 'asc' }],
    })
    res.json(rows.map(mapProduct))
  } catch (e) {
    console.error(e)
    res.status(500).json({ error: 'Failed to load products' })
  }
})

app.get('/api/products/:slug', async (req, res) => {
  try {
    const row = await prisma.product.findUnique({
      where: { slug: req.params.slug },
      include: { category: true },
    })
    if (!row) {
      res.status(404).json({ error: 'Not found' })
      return
    }
    res.json(mapProduct(row))
  } catch (e) {
    console.error(e)
    res.status(500).json({ error: 'Failed to load product' })
  }
})

app.listen(PORT, () => {
  console.log(`API http://localhost:${PORT}`)
})
