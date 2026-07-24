import type { Book, Section } from './types'

export const SECTIONS: Section[] = [
  'Fiction',
  'Nonfiction',
  'Nature',
  'Travel',
  'Poetry',
  'Cookery',
  'History',
  "Children's",
]

/** Which aisle each section lives on. */
export const SECTION_AISLE: Record<Section, number> = {
  Fiction: 3,
  Nonfiction: 2,
  Nature: 7,
  Travel: 5,
  Poetry: 4,
  Cookery: 8,
  History: 6,
  "Children's": 1,
}

/** SKU prefix per section, used when auto-generating a SKU. */
export const SECTION_SKU_PREFIX: Record<Section, string> = {
  Fiction: 'FIC',
  Nonfiction: 'NON',
  Nature: 'NAT',
  Travel: 'TRV',
  Poetry: 'POE',
  Cookery: 'COO',
  History: 'HIS',
  "Children's": 'CHI',
}

export const FALLBACK_COLORS = [
  '#2E4057',
  '#7A3B2E',
  '#3E5C42',
  '#8A6D2F',
  '#29505F',
  '#513B56',
  '#7A5230',
  '#14503C',
]

interface SeedInput {
  title: string
  author: string
  sku: string
  barcode: string
  section: Section
  format: string
  year: number
  publisher: string
  copies: number
  rating: number
  ratings: number
  price: number
  color: string
}

const SEED: SeedInput[] = [
  { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', sku: 'FIC-1042', barcode: '9780743273565', section: 'Fiction', format: 'Paperback', year: 2004, publisher: 'Scribner', copies: 4, rating: 3.9, ratings: 4210000, price: 17.0, color: '#2E4057' },
  { title: '1984', author: 'George Orwell', sku: 'FIC-1099', barcode: '9780451524935', section: 'Fiction', format: 'Paperback', year: 1961, publisher: 'Signet Classics', copies: 2, rating: 4.2, ratings: 3980000, price: 9.99, color: '#7A3B2E' },
  { title: 'Braiding Sweetgrass', author: 'Robin Wall Kimmerer', sku: 'NAT-2210', barcode: '9781571313560', section: 'Nature', format: 'Paperback', year: 2015, publisher: 'Milkweed', copies: 3, rating: 4.5, ratings: 212000, price: 20.0, color: '#3E5C42' },
  { title: 'Silent Spring', author: 'Rachel Carson', sku: 'NAT-2255', barcode: '9780618249060', section: 'Nature', format: 'Paperback', year: 2002, publisher: 'Mariner Books', copies: 5, rating: 4.0, ratings: 96000, price: 16.95, color: '#8A6D2F' },
  { title: 'Wild', author: 'Cheryl Strayed', sku: 'TRV-3388', barcode: '9780307476074', section: 'Travel', format: 'Paperback', year: 2013, publisher: 'Vintage', copies: 1, rating: 4.1, ratings: 784000, price: 17.0, color: '#29505F' },
  { title: 'Sapiens', author: 'Yuval Noah Harari', sku: 'NON-5501', barcode: '9780062316097', section: 'Nonfiction', format: 'Paperback', year: 2015, publisher: 'Harper Perennial', copies: 2, rating: 4.4, ratings: 1120000, price: 24.99, color: '#513B56' },
  { title: 'Salt, Fat, Acid, Heat', author: 'Samin Nosrat', sku: 'COO-8123', barcode: '9781476753836', section: 'Cookery', format: 'Hardcover', year: 2017, publisher: 'Simon & Schuster', copies: 6, rating: 4.6, ratings: 118000, price: 37.5, color: '#7A5230' },
  { title: 'Milk and Honey', author: 'Rupi Kaur', sku: 'POE-4077', barcode: '9781449474256', section: 'Poetry', format: 'Paperback', year: 2014, publisher: 'Andrews McMeel', copies: 3, rating: 4.0, ratings: 326000, price: 14.99, color: '#14503C' },
]

/** Real page counts, keyed by title. */
export const PAGES: Record<string, number> = {
  'The Great Gatsby': 180,
  '1984': 328,
  'Braiding Sweetgrass': 408,
  'Silent Spring': 378,
  Wild: 315,
  Sapiens: 464,
  'Salt, Fat, Acid, Heat': 480,
  'Milk and Honey': 208,
}

/** Real synopses, keyed by title. */
export const BLURBS: Record<string, string> = {
  'The Great Gatsby':
    'Nick Carraway tells the story of Jay Gatsby, the mysterious millionaire next door, and his fixation on Daisy Buchanan — Fitzgerald’s Jazz Age classic of longing and reinvention.',
  '1984':
    'Orwell’s dystopia of total surveillance: under Big Brother’s gaze, Winston Smith commits the crime of thinking for himself.',
  'Braiding Sweetgrass':
    'Botanist and Citizen Potawatomi Nation member Robin Wall Kimmerer braids Indigenous knowledge and plant science into essays about reciprocity with the living world.',
  'Silent Spring':
    'Rachel Carson’s 1962 exposé of pesticide harm — the book widely credited with launching the modern environmental movement.',
  Wild: 'At twenty-six, with nothing left to lose, Cheryl Strayed set out alone to hike more than a thousand miles of the Pacific Crest Trail. A memoir of grief, grit, and self-recovery.',
  Sapiens:
    'Yuval Noah Harari’s sweeping history of humankind — how an unremarkable ape came to dominate the planet through shared myths, money, empires, and science.',
  'Salt, Fat, Acid, Heat':
    'Samin Nosrat distills good cooking into four elements, taught through essays and Wendy MacNaughton’s illustrations rather than rigid recipes.',
  'Milk and Honey':
    'Rupi Kaur’s poems and line drawings move through hurting, loving, breaking, and healing in four spare chapters.',
}

export const seedInventory = (): Book[] =>
  SEED.map((b, i) => ({
    id: i + 1,
    ...b,
    aisle: SECTION_AISLE[b.section],
    pages: PAGES[b.title] ?? null,
  }))
