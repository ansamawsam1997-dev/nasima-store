import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import db from './db.js'
import { authRequired, roleRequired } from './middleware/auth.js'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.static('src'))

app.get('/', (req, res) => {
  res.json({ message: 'نسمة API — الخادم يعمل ✅' })
})

app.get('/api/categories', (req, res) => res.json(db.data.categories))

app.get('/api/products', (req, res) => {
  let list = [...db.data.products]
  const { q, categoryId, available, sort } = req.query
  if (q) {
    const term = q.toLowerCase()
    list = list.filter(p => p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term))
  }
  if (categoryId) list = list.filter(p => p.categoryId === Number(categoryId))
  if (available === 'true')  list = list.filter(p => p.available)
  if (available === 'false') list = list.filter(p => !p.available)
  if (sort === 'price-asc')  list.sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
  if (sort === 'newest')     list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  if (sort === 'popular')    list.sort((a, b) => b.reviewsCount - a.reviewsCount)
  res.json(list)
})

app.get('/api/products/:id', (req, res) => {
  const p = db.data.products.find(x => x.id === Number(req.params.id))
  if (!p) return res.status(404).json({ message: 'المنتج غير موجود' })
  res.json(p)
})

app.get('/api/cities', (req, res) => res.json(db.data.cities))
app.get('/api/store', (req, res) => res.json(db.data.store))

app.post('/api/auth/login', (req, res) => {
  const { username, password, role } = req.body || {}
  if (!username || !password || !role) {
    return res.status(400).json({ message: 'يرجى إدخال جميع البيانات' })
  }
  const user = db.data.users.find(u => u.username === username && u.role === role)
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ message: 'بيانات الدخول غير صحيحة' })
  }
  const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, process.env.JWT_SECRET, { expiresIn: '7d' })
  res.json({ token, user: { id: user.id, username: user.username, role: user.role, name: user.name } })
})

app.get('/api/auth/me', authRequired, (req, res) => {
  res.json({ user: req.user })
})

app.post('/api/orders', (req, res) => {
  const body = req.body || {}
  if (!body.customerName || !body.customerPhone) {
    return res.status(400).json({ message: 'الاسم ورقم الهاتف مطلوبان' })
  }
  if (body.fulfillmentType === 'delivery' && (!body.cityId || !body.address)) {
    return res.status(400).json({ message: 'العنوان والمدينة مطلوبان للتوصيل' })
  }

  const items = body.items || []
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)
  const services = body.services || []
  const servicesTotal = services.reduce((s, x) => s + x.price, 0)
  const deliveryFee = body.fulfillmentType === 'delivery'
    ? (db.data.cities.find(c => c.id === Number(body.cityId))?.deliveryFee || 0)
    : 0
  const total = subtotal + servicesTotal + deliveryFee

  const newId = Math.max(0, ...db.data.orders.map(o => o.id)) + 1
  const year = new Date().getFullYear()
  const seq = String(db.data.orders.length + 1).padStart(4, '0')
  const orderNumber = `NS-${year}-${seq}`
  const now = new Date().toISOString()

  const order = {
    ...body,
    id: newId,
    orderNumber,
    items, subtotal, services, deliveryFee, total,
    status: 'pending',
    statusHistory: [{ status: 'pending', at: now }],
    createdAt: now,
  }
  db.data.orders.unshift(order)
  db.save()
  res.status(201).json(order)
})

app.get('/api/orders/track', (req, res) => {
  const { orderNumber, phone } = req.query
  if (!orderNumber || !phone) {
    return res.status(400).json({ message: 'رقم الطلب ورقم الهاتف مطلوبان' })
  }
  const o = db.data.orders.find(x => x.orderNumber === orderNumber && x.customerPhone === phone)
  if (!o) return res.status(404).json({ message: 'لم يتم العثور على الطلب' })
  res.json(o)
})

app.get('/api/admin/orders', authRequired, (req, res) => res.json(db.data.orders))

app.get('/api/admin/orders/:id', authRequired, (req, res) => {
  const o = db.data.orders.find(x => x.id === Number(req.params.id))
  if (!o) return res.status(404).json({ message: 'الطلب غير موجود' })
  res.json(o)
})

app.patch('/api/admin/orders/:id/status', authRequired, (req, res) => {
  const o = db.data.orders.find(x => x.id === Number(req.params.id))
  if (!o) return res.status(404).json({ message: 'الطلب غير موجود' })
  const { status } = req.body || {}
  if (!status) return res.status(400).json({ message: 'الحالة مطلوبة' })
  o.status = status
  o.statusHistory.push({ status, at: new Date().toISOString() })
  db.save()
  res.json(o)
})

app.post('/api/admin/products', authRequired, roleRequired('store'), (req, res) => {
  const b = req.body || {}
  const newId = Math.max(0, ...db.data.products.map(p => p.id)) + 1
  const p = {
    id: newId,
    name: b.name || '',
    description: b.description || '',
    price: Number(b.price) || 0,
    oldPrice: b.oldPrice ? Number(b.oldPrice) : null,
    categoryId: Number(b.categoryId) || 1,
    icon: b.icon || '🌸',
    available: b.available !== false,
    featured: !!b.featured,
    stock: Number(b.stock) || 0,
    rating: 4.5, reviewsCount: 0,
    createdAt: new Date().toISOString().slice(0, 10),
  }
  db.data.products.unshift(p)
  db.save()
  res.status(201).json(p)
})

app.patch('/api/admin/products/:id', authRequired, roleRequired('store'), (req, res) => {
  const p = db.data.products.find(x => x.id === Number(req.params.id))
  if (!p) return res.status(404).json({ message: 'المنتج غير موجود' })
  Object.assign(p, req.body)
  db.save()
  res.json(p)
})

app.delete('/api/admin/products/:id', authRequired, roleRequired('store'), (req, res) => {
  const idx = db.data.products.findIndex(x => x.id === Number(req.params.id))
  if (idx === -1) return res.status(404).json({ message: 'المنتج غير موجود' })
  db.data.products.splice(idx, 1)
  db.save()
  res.json({ success: true })
})

const PORT = process.env.PORT || 4000
setInterval(() => {}, 1 << 30)

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})
