import express from 'express'
import jwt from 'jsonwebtoken'

function getJwtSecret() {
  const s = process.env.JWT_SECRET
  if (!s || s.length < 16) return null
  return s
}

function requireAdmin(req, res, next) {
  const secret = getJwtSecret()
  if (!secret) {
    res.status(503).json({ error: 'Server missing JWT_SECRET (min 16 characters).' })
    return
  }
  const h = req.headers.authorization
  if (!h?.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Unauthorized' })
    return
  }
  const token = h.slice(7)
  try {
    const payload = jwt.verify(token, secret)
    if (payload.role !== 'admin') throw new Error('role')
    next()
  } catch {
    res.status(401).json({ error: 'Unauthorized' })
  }
}

/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */
export function createAdminRouter(prisma) {
  const router = express.Router()

  router.post('/login', (req, res) => {
    const adminPass = process.env.ADMIN_PASSWORD
    const secret = getJwtSecret()
    if (!adminPass || !secret) {
      res.status(503).json({
        error: 'Admin login is not configured. Set ADMIN_PASSWORD and JWT_SECRET in server/.env',
      })
      return
    }
    const password = req.body?.password
    if (typeof password !== 'string' || password !== adminPass) {
      res.status(401).json({ error: 'Invalid password' })
      return
    }
    const token = jwt.sign({ role: 'admin' }, secret, { expiresIn: '7d' })
    res.json({ token })
  })

  router.get('/me', requireAdmin, (_req, res) => {
    res.json({ ok: true })
  })

  router.get('/catalog', requireAdmin, async (_req, res) => {
    try {
      const [categories, products] = await Promise.all([
        prisma.category.findMany({
          orderBy: { sortOrder: 'asc' },
          include: { _count: { select: { products: true } } },
        }),
        prisma.product.findMany({
          include: { category: true },
          orderBy: [{ categoryId: 'asc' }, { sortOrder: 'asc' }],
        }),
      ])
      res.json({ categories, products })
    } catch (e) {
      console.error(e)
      res.status(500).json({ error: 'Failed to load catalog' })
    }
  })

  router.patch('/categories/:id', requireAdmin, async (req, res) => {
    try {
      const { name, blurb, cardImage, sortOrder } = req.body ?? {}
      const data = {}
      if (name !== undefined) data.name = String(name)
      if (blurb !== undefined) data.blurb = String(blurb)
      if (cardImage !== undefined) data.cardImage = String(cardImage)
      if (sortOrder !== undefined) {
        const n = Number(sortOrder)
        if (!Number.isFinite(n)) {
          res.status(400).json({ error: 'sortOrder must be a number' })
          return
        }
        data.sortOrder = Math.trunc(n)
      }
      if (Object.keys(data).length === 0) {
        res.status(400).json({ error: 'No fields to update' })
        return
      }
      const row = await prisma.category.update({
        where: { id: req.params.id },
        data,
      })
      res.json(row)
    } catch (e) {
      if (e.code === 'P2025') {
        res.status(404).json({ error: 'Category not found' })
        return
      }
      console.error(e)
      res.status(500).json({ error: 'Update failed' })
    }
  })

  router.post('/products', requireAdmin, async (req, res) => {
    try {
      const b = req.body ?? {}
      const categoryId = typeof b.categoryId === 'string' ? b.categoryId : ''
      const slug = typeof b.slug === 'string' ? b.slug.trim().toLowerCase().replace(/\s+/g, '-') : ''
      const name = typeof b.name === 'string' ? b.name.trim() : ''
      const shortDescription = typeof b.shortDescription === 'string' ? b.shortDescription : ''
      const description = typeof b.description === 'string' ? b.description : ''
      const image = typeof b.image === 'string' ? b.image.trim() : ''
      const subCategory = typeof b.subCategory === 'string' ? b.subCategory.trim().toLowerCase() : ''
      const price = Number(b.price)
      const sortOrder = b.sortOrder !== undefined ? Number(b.sortOrder) : 0

      if (!categoryId || !slug || !name) {
        res.status(400).json({ error: 'categoryId, slug, and name are required' })
        return
      }
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        res.status(400).json({
          error: 'slug must be lowercase letters, numbers, and hyphens only (e.g. new-kasavu-saree)',
        })
        return
      }
      if (!Number.isFinite(price) || price < 0) {
        res.status(400).json({ error: 'price must be a non-negative number' })
        return
      }
      if (!subCategory) {
        res.status(400).json({ error: 'subCategory is required (e.g. kasavu, wedding)' })
        return
      }
      const cat = await prisma.category.findUnique({ where: { id: categoryId } })
      if (!cat) {
        res.status(400).json({ error: 'Invalid category' })
        return
      }

      const row = await prisma.product.create({
        data: {
          categoryId,
          slug,
          name,
          price: Math.trunc(price),
          shortDescription: shortDescription || name,
          description: description || shortDescription || name,
          image: image || 'https://placehold.co/800x1000/e8e4dc/2d4a3e?text=Add+image+URL',
          subCategory,
          sortOrder: Number.isFinite(sortOrder) ? Math.trunc(sortOrder) : 0,
        },
        include: { category: true },
      })
      res.status(201).json(row)
    } catch (e) {
      if (e.code === 'P2002') {
        res.status(409).json({ error: 'That slug is already used. Choose another URL slug.' })
        return
      }
      console.error(e)
      res.status(500).json({ error: 'Could not create product' })
    }
  })

  router.delete('/products/:id', requireAdmin, async (req, res) => {
    try {
      await prisma.product.delete({ where: { id: req.params.id } })
      res.status(204).send()
    } catch (e) {
      if (e.code === 'P2025') {
        res.status(404).json({ error: 'Product not found' })
        return
      }
      console.error(e)
      res.status(500).json({ error: 'Delete failed' })
    }
  })

  router.patch('/products/:id', requireAdmin, async (req, res) => {
    try {
      const { name, price, shortDescription, description, image, subCategory, sortOrder } = req.body ?? {}
      const data = {}
      if (name !== undefined) data.name = String(name)
      if (shortDescription !== undefined) data.shortDescription = String(shortDescription)
      if (description !== undefined) data.description = String(description)
      if (image !== undefined) data.image = String(image)
      if (subCategory !== undefined) data.subCategory = String(subCategory)
      if (price !== undefined) {
        const n = Number(price)
        if (!Number.isFinite(n) || n < 0) {
          res.status(400).json({ error: 'price must be a non-negative number' })
          return
        }
        data.price = Math.trunc(n)
      }
      if (sortOrder !== undefined) {
        const n = Number(sortOrder)
        if (!Number.isFinite(n)) {
          res.status(400).json({ error: 'sortOrder must be a number' })
          return
        }
        data.sortOrder = Math.trunc(n)
      }
      if (Object.keys(data).length === 0) {
        res.status(400).json({ error: 'No fields to update' })
        return
      }
      const row = await prisma.product.update({
        where: { id: req.params.id },
        data,
        include: { category: true },
      })
      res.json(row)
    } catch (e) {
      if (e.code === 'P2025') {
        res.status(404).json({ error: 'Product not found' })
        return
      }
      console.error(e)
      res.status(500).json({ error: 'Update failed' })
    }
  })

  return router
}
