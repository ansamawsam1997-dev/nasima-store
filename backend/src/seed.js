import db from './db.js'
import bcrypt from 'bcryptjs'

const categories = [
  { id: 1, name: 'باقات الورد',    slug: 'bouquets',   icon: '💐' },
  { id: 2, name: 'الورد الطبيعي',  slug: 'natural',    icon: '🌹' },
  { id: 3, name: 'الورد الصناعي',  slug: 'artificial', icon: '🌸' },
  { id: 4, name: 'بوكسات الهدايا', slug: 'gift-boxes', icon: '🎁' },
  { id: 5, name: 'تنسيقات خاصة',   slug: 'special',    icon: '✨' },
]

const products = [
  { id: 1, name: 'باقة ورد جوري أحمر فاخرة', description: 'باقة من الورد الجوري الأحمر الطبيعي.', price: 180, oldPrice: 220, categoryId: 1, icon: '💐', available: true, featured: true, stock: 15, rating: 4.8, reviewsCount: 32, createdAt: '2025-01-10' },
  { id: 2, name: 'بوكس هدايا روز جولد', description: 'بوكس هدايا أنيق مع شوكولاتة فاخرة.', price: 250, oldPrice: null, categoryId: 4, icon: '🎁', available: true, featured: true, stock: 8, rating: 4.9, reviewsCount: 21, createdAt: '2025-02-05' },
  { id: 3, name: 'تنسيق زهور الربيع', description: 'تنسيق متنوع من زهور الربيع الطبيعية.', price: 140, oldPrice: 160, categoryId: 5, icon: '🌸', available: true, featured: false, stock: 10, rating: 4.6, reviewsCount: 14, createdAt: '2025-02-20' },
  { id: 4, name: 'باقة ورد أبيض للتهاني', description: 'باقة ورد أبيض طبيعي للمناسبات.', price: 150, oldPrice: null, categoryId: 2, icon: '🌹', available: true, featured: true, stock: 12, rating: 4.7, reviewsCount: 18, createdAt: '2025-03-01' },
  { id: 5, name: 'باقة ورد صناعي جوري', description: 'ورد صناعي عالي الجودة يدوم طويلاً.', price: 95, oldPrice: 120, categoryId: 3, icon: '🌷', available: true, featured: false, stock: 25, rating: 4.4, reviewsCount: 9, createdAt: '2025-03-15' },
  { id: 6, name: 'بوكس شوكولاتة وورد', description: 'شوكولاتة بلجيكية مع ورد منسق.', price: 320, oldPrice: null, categoryId: 4, icon: '🍫', available: false, featured: true, stock: 0, rating: 4.9, reviewsCount: 27, createdAt: '2025-04-01' },
  { id: 7, name: 'باقة تخرج ذهبية', description: 'باقة مميزة لتخرج الجامعة.', price: 210, oldPrice: 240, categoryId: 1, icon: '💛', available: true, featured: false, stock: 7, rating: 4.8, reviewsCount: 11, createdAt: '2025-04-20' },
  { id: 8, name: 'تنسيق ورد في صندوق دائري', description: 'ورد طبيعي داخل صندوق دائري أنيق.', price: 195, oldPrice: null, categoryId: 5, icon: '💝', available: true, featured: true, stock: 9, rating: 4.7, reviewsCount: 15, createdAt: '2025-05-01' },
]

const cities = [
  { id: 1, name: 'رام الله',  deliveryFee: 25 },
  { id: 2, name: 'نابلس',     deliveryFee: 30 },
  { id: 3, name: 'القدس',     deliveryFee: 35 },
  { id: 4, name: 'جنين',      deliveryFee: 35 },
  { id: 5, name: 'طولكرم',    deliveryFee: 30 },
  { id: 6, name: 'سلفيت',     deliveryFee: 30 },
  { id: 7, name: 'الخليل',    deliveryFee: 40 },
  { id: 8, name: 'بيت لحم',   deliveryFee: 40 },
]

const orders = [
  {
    id: 1,
    orderNumber: 'NS-2025-0001',
    customerName: 'سارة أحمد',
    customerPhone: '0599123456',
    items: [{ productId: 1, name: 'باقة ورد جوري أحمر فاخرة', price: 180, qty: 1 }],
    subtotal: 180, services: [], deliveryFee: 25, total: 205,
    fulfillmentType: 'delivery', address: 'رام الله - شارع الإرسال', cityId: 1,
    paymentMethod: 'cash', notes: '', giftCardText: '',
    status: 'preparing',
    statusHistory: [
      { status: 'pending', at: '2025-12-10T10:00:00' },
      { status: 'confirmed', at: '2025-12-10T10:30:00' },
      { status: 'preparing', at: '2025-12-10T12:00:00' },
    ],
    createdAt: '2025-12-10T10:00:00',
  },
]

const store = {
  name: 'نسمة',
  description: 'متجر ورود إلكتروني متخصص في بيع الورد الطبيعي والصناعي والباقات وبوكسات الهدايا.',
  address: 'رام الله - شارع الإرسال',
  phone: '022956789',
  whatsapp: '0599123456',
  hours: 'يومياً من 9 صباحاً حتى 9 مساءً',
}

const users = [
  { id: 1, username: 'admin', password: bcrypt.hashSync('admin123', 10), role: 'admin', name: 'المشرف' },
  { id: 2, username: 'store', password: bcrypt.hashSync('store123', 10), role: 'store', name: 'صاحب المتجر' },
]

db.data.categories = categories
db.data.products = products
db.data.cities = cities
db.data.orders = orders
db.data.store = store
db.data.users = users
db.save()

console.log('✅ تم تحميل البيانات الأولية بنجاح')
