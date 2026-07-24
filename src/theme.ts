import type { CSSProperties } from 'react'
import type { Book } from './types'

/** Design tokens lifted from the Maktabi prototype. */
export const C = {
  ink: '#141412',
  mut: '#8A867B',
  faint: '#A8A49A',
  line: '#ECEAE2',
  line2: '#E2E0D8',
  brand: '#14503C',
  brandDark: '#0F3C2D',
  brandTint: 'rgba(20,80,60,0.09)',
  paper: '#FAFAF7',
  header: '#FAFAF8',
  gold: '#B98544',
  terracotta: '#B4472E',
  green: '#2E8B57',
} as const

export const MONO = "'IBM Plex Mono', monospace"

export const money = (n: number): string => '$' + n.toFixed(2)

/** Open Library cover URL for a valid ISBN-13, else null. */
export const imgUrl = (b: Pick<Book, 'barcode'>): string | null =>
  b.barcode && b.barcode.length === 13
    ? `https://covers.openlibrary.org/b/isbn/${b.barcode}-L.jpg`
    : null

export const starString = (rating: number | null): string => {
  if (!rating) return '☆☆☆☆☆'
  const filled = Math.round(rating)
  return '★'.repeat(filled) + '☆'.repeat(Math.max(0, 5 - filled))
}

/** The gradient text-cover used as a placeholder / image fallback. */
export const coverArtStyle = (b: Pick<Book, 'color'>): CSSProperties => ({
  width: '100%',
  height: '100%',
  borderRadius: '6px',
  background: `radial-gradient(130% 110% at 18% 8%, rgba(255,255,255,0.24), rgba(255,255,255,0) 52%), linear-gradient(160deg, ${b.color}, rgba(0,0,0,0.28)), ${b.color}`,
  color: '#F8F4EA',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  padding: '12px',
  boxShadow: '0 10px 24px rgba(20,20,18,0.22)',
})

export const coverFrameStyle: CSSProperties = {
  aspectRatio: '2 / 3',
  width: '100%',
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}
