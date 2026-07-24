import { useCallback, useEffect, useRef, useState } from 'react'
import type { Book, LookupMeta } from './types'
import { imgUrl } from './theme'

/**
 * Preloads Open Library cover images and reports which book ids resolved to a
 * real image. Books whose cover fails to load fall back to the gradient cover.
 */
export function useCoverPreload(books: Book[]) {
  const [coverOk, setCoverOk] = useState<Record<number, boolean>>({})
  const tested = useRef<Record<number, boolean>>({})

  const preload = useCallback((list: Book[]) => {
    list.forEach((b) => {
      const url = imgUrl(b)
      if (!url || tested.current[b.id]) return
      tested.current[b.id] = true
      const im = new Image()
      im.onload = () => {
        if (im.naturalWidth > 10) {
          setCoverOk((prev) => ({ ...prev, [b.id]: true }))
        }
      }
      im.src = url
    })
  }, [])

  useEffect(() => {
    preload(books)
    // Only the initial inventory is preloaded here; new/edited books call
    // `preload` explicitly after they are saved.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /** Force a re-test (used after editing a book's ISBN). */
  const retest = useCallback(
    (list: Book[]) => {
      list.forEach((b) => (tested.current[b.id] = false))
      preload(list)
    },
    [preload]
  )

  return { coverOk, preload, retest }
}

interface LookupResult {
  title: string | null
  author: string | null
  isbn: string | null
  meta: LookupMeta
}

const parseGoodreadsUrl = (raw: string): { url: string; titleGuess: string } | null => {
  const m = raw.match(/goodreads\.com\/book\/show\/(\d+)([^?#]*)/i)
  if (!m) return null
  const slug = (m[2] || '')
    .replace(/^[.-]/, '')
    .replace(/-/g, ' ')
    .replace(/\.[a-z]+$/i, '')
    .trim()
  return { url: raw.split('?')[0], titleGuess: slug }
}

/**
 * Resolves a pasted Goodreads link, ISBN, or free-text title into book
 * metadata via the Open Library API. Throws on no match.
 */
export async function lookupBook(raw: string): Promise<LookupResult> {
  const gr = parseGoodreadsUrl(raw)
  const isbnDigits = raw.replace(/[^0-9Xx]/g, '')
  const isIsbn =
    !gr &&
    (isbnDigits.length === 10 || isbnDigits.length === 13) &&
    isbnDigits.length === raw.replace(/[\s-]/g, '').length

  let title: string | null = null
  let author: string | null = null
  let isbn: string | null = null
  let publisher: string | null = null
  let year: number | null = null
  let pages: number | null = null
  let format = 'Paperback'

  if (isIsbn) {
    const r = await fetch(`https://openlibrary.org/isbn/${isbnDigits}.json`)
    if (!r.ok) throw new Error('not found')
    const d = await r.json()
    title = d.title || null
    isbn = isbnDigits
    if (d.authors && d.authors[0] && d.authors[0].key) {
      try {
        const ar = await fetch('https://openlibrary.org' + d.authors[0].key + '.json')
        if (ar.ok) author = (await ar.json()).name || null
      } catch {
        /* author is optional */
      }
    }
    const yr = d.publish_date ? (String(d.publish_date).match(/\d{4}/) || [null])[0] : null
    publisher = (d.publishers && d.publishers[0]) || null
    year = yr ? Number(yr) : null
    pages = d.number_of_pages || null
    format = d.physical_format || 'Paperback'
  } else {
    const query = gr ? gr.titleGuess : raw
    if (!query) throw new Error('no query')
    const r = await fetch(
      `https://openlibrary.org/search.json?q=${encodeURIComponent(
        query
      )}&limit=1&fields=title,author_name,first_publish_year,isbn,cover_i,number_of_pages_median,publisher`
    )
    if (!r.ok) throw new Error('search failed')
    const j = await r.json()
    const doc = j.docs && j.docs[0]
    if (!doc) throw new Error('no match')
    title = doc.title || null
    author = (doc.author_name && doc.author_name[0]) || null
    isbn =
      (doc.isbn && doc.isbn.find((x: string) => x.length === 13)) ||
      (doc.isbn && doc.isbn[0]) ||
      null
    publisher = (doc.publisher && doc.publisher[0]) || null
    year = doc.first_publish_year || null
    pages = doc.number_of_pages_median || null
  }

  return {
    title,
    author,
    isbn,
    meta: { publisher, year, pages, format, goodreadsUrl: gr ? gr.url : null },
  }
}
