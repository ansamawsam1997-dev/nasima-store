import fs from 'fs'
import path from 'path'

const DB_PATH = path.resolve('./nasima-db.json')

const defaultData = {
  categories: [],
  products: [],
  cities: [],
  orders: [],
  users: [],
  store: {},
}

function load() {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(defaultData, null, 2))
    return { ...defaultData }
  }
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'))
}

let data = load()

function save() {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2))
}

export default {
  get data() { return data },
  save,
  reset() {
    data = { ...defaultData }
    save()
  },
}
