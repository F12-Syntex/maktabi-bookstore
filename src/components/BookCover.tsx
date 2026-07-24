import type { CSSProperties } from 'react'
import type { Book } from '../types'
import { MONO, coverArtStyle, imgUrl } from '../theme'

interface Props {
  book: Book
  hasImg: boolean
  /** Larger typography for the detail hero fallback. */
  large?: boolean
  frameStyle: CSSProperties
  imgStyle?: CSSProperties
  className?: string
  children?: React.ReactNode
}

export function BookCover({ book, hasImg, large, frameStyle, imgStyle, className, children }: Props) {
  const url = imgUrl(book)
  return (
    <div className={className} style={frameStyle}>
      {children}
      {hasImg && url ? (
        <img
          src={url}
          loading="lazy"
          alt={book.title}
          style={
            imgStyle ?? {
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: '8px',
              boxShadow: '0 12px 26px rgba(20,20,18,0.22)',
            }
          }
        />
      ) : (
        <div style={coverArtStyle(book)}>
          <span
            style={{
              fontFamily: MONO,
              fontSize: '9px',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              opacity: 0.6,
            }}
          >
            {book.publisher}
          </span>
          <span
            style={{
              fontSize: large ? '18px' : '16px',
              fontWeight: 700,
              letterSpacing: '-0.3px',
              lineHeight: 1.15,
            }}
          >
            {book.title}
          </span>
          <span
            style={{
              fontSize: '10.5px',
              opacity: 0.75,
              borderTop: '1px solid rgba(255,255,255,0.28)',
              paddingTop: '8px',
            }}
          >
            {book.author}
          </span>
        </div>
      )}
    </div>
  )
}
