import type { CSSProperties } from 'react'
import type { Book } from '../types'
import { C, MONO, coverFrameStyle, money, starString } from '../theme'
import { BLURBS, PAGES } from '../data'
import { BookCover } from './BookCover'
import { BackButton } from './BackButton'
import { External, Pin } from './icons'

interface Props {
  book: Book
  hasImg: boolean
  isPhone: boolean
  onBack: () => void
}

const metaInline = (b: Book): string => {
  const pages = b.pages ?? PAGES[b.title] ?? null
  return [
    b.format,
    pages ? `${pages} pages` : null,
    b.publisher && b.publisher !== '—'
      ? b.publisher + (b.year ? ', ' + b.year : '')
      : b.year
        ? String(b.year)
        : null,
    b.section,
  ]
    .filter(Boolean)
    .join(' · ')
}

export function Detail({ book, hasImg, isPhone, onBack }: Props) {
  const goodreads =
    book.goodreadsUrl ||
    'https://www.goodreads.com/search?q=' + encodeURIComponent(book.title + ' ' + book.author)
  const ratingText = book.rating ? book.rating.toFixed(1) : '—'
  const stockText =
    (book.copies || 0) > 0
      ? `In stock — ${book.copies} ${book.copies === 1 ? 'copy' : 'copies'}`
      : 'Out of stock'

  const coverWrap: CSSProperties = isPhone
    ? { flex: 'none', width: '100%' }
    : { flex: 'none', width: '170px' }
  const coverBig: CSSProperties = isPhone
    ? { ...coverFrameStyle, aspectRatio: '4 / 3' }
    : { ...coverFrameStyle }

  return (
    <div style={{ padding: '6px 22px 40px' }}>
      <BackButton onClick={onBack} />
      <div style={{ display: 'flex', gap: '26px', flexWrap: 'wrap' }}>
        <div style={coverWrap}>
          <BookCover
            book={book}
            hasImg={hasImg}
            large
            frameStyle={coverBig}
            imgStyle={{
              maxWidth: '100%',
              maxHeight: '100%',
              objectFit: 'contain',
              borderRadius: '10px',
              boxShadow: '0 16px 36px rgba(20,20,18,0.24)',
            }}
          />
        </div>
        <div style={{ flex: 1, minWidth: '220px' }}>
          <h1
            style={{
              fontSize: '26px',
              fontWeight: 800,
              letterSpacing: '-0.7px',
              margin: '0 0 4px',
              lineHeight: 1.1,
              color: C.ink,
              textWrap: 'balance',
            }}
          >
            {book.title}
          </h1>
          <div style={{ fontSize: '14px', color: C.mut }}>by {book.author}</div>
          <div style={{ fontSize: '12.5px', color: C.faint, margin: '5px 0 10px' }}>
            {metaInline(book)}
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '5px 11px',
              borderRadius: '999px',
              background: '#EDECE6',
              fontSize: '12px',
              fontWeight: 600,
              color: '#3F5F4F',
              marginBottom: '12px',
            }}
          >
            <Pin />
            Aisle {book.aisle}, {book.section}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '12px',
              flexWrap: 'wrap',
            }}
          >
            <span style={{ fontSize: '13px', letterSpacing: '1.5px', color: C.gold }}>
              {starString(book.rating)}
            </span>
            <span style={{ fontSize: '13px', fontWeight: 700, color: C.ink }}>{ratingText}</span>
            <a
              href={goodreads}
              target="_blank"
              rel="noopener"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '12.5px',
                fontWeight: 600,
              }}
            >
              Goodreads
              <External />
            </a>
          </div>

          <div style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '-0.4px', color: C.ink }}>
            {money(book.price)}
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              marginTop: '12px',
              fontSize: '12.5px',
              fontWeight: 600,
              color: C.brand,
              background: C.brandTint,
              padding: '6px 12px',
              borderRadius: '999px',
            }}
          >
            <span
              style={{ width: '7px', height: '7px', borderRadius: '999px', background: C.green }}
            />
            {stockText}
          </div>

          <p
            style={{
              fontSize: '13.5px',
              lineHeight: 1.65,
              color: '#57534A',
              margin: '14px 0 0',
              maxWidth: '520px',
            }}
          >
            {BLURBS[book.title] || ''}
          </p>

          <div
            style={{
              display: 'flex',
              gap: '48px',
              marginTop: '24px',
              paddingTop: '18px',
              borderTop: '1px solid ' + C.line,
            }}
          >
            <MetaCell label="ISBN" value={book.barcode} />
            <MetaCell label="SKU" value={book.sku} />
          </div>
        </div>
      </div>
    </div>
  )
}

function MetaCell({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
      <span
        style={{
          fontFamily: MONO,
          fontSize: '9.5px',
          letterSpacing: '1.5px',
          textTransform: 'uppercase',
          color: C.faint,
        }}
      >
        {label}
      </span>
      <span style={{ fontFamily: MONO, fontSize: '13.5px', color: '#57534A' }}>{value}</span>
    </div>
  )
}
