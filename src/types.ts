export type Section =
  | 'Fiction'
  | 'Nonfiction'
  | 'Nature'
  | 'Travel'
  | 'Poetry'
  | 'Cookery'
  | 'History'
  | "Children's"

export interface Book {
  id: number
  title: string
  author: string
  sku: string
  /** ISBN-13 (used as barcode) or '—' when unknown */
  barcode: string
  section: Section
  aisle: number
  format: string
  year: number | null
  publisher: string
  copies: number
  /** Goodreads-scale average rating, or null for staff-added titles */
  rating: number | null
  ratings: number
  price: number
  /** Fallback cover tint */
  color: string
  pages?: number | null
  /** Explicit Goodreads URL when a title was added from a pasted link */
  goodreadsUrl?: string | null
}

export type View =
  | 'home'
  | 'detail'
  | 'scan'
  | 'staffPin'
  | 'staffForm'
  | 'staffDone'

export type LookupState = 'idle' | 'loading' | 'done' | 'error'

export interface BookForm {
  title: string
  author: string
  sku: string
  barcode: string
  section: Section
  goodreads: string
}

export interface LookupMeta {
  publisher: string | null
  year: number | null
  pages: number | null
  format: string
  goodreadsUrl: string | null
}
