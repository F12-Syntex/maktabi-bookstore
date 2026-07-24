import type { CSSProperties } from 'react'
import type { Book } from '../types'
import { C, coverFrameStyle, money } from '../theme'
import { BookCover } from './BookCover'
import { Pencil, Trash } from './icons'

interface Props {
  books: Book[]
  coverOk: Record<number, boolean>
  isPhone: boolean
  staffMode: boolean
  onOpen: (id: number) => void
  onEdit: (id: number) => void
  onRemove: (id: number) => void
}

const staffBtn: CSSProperties = {
  width: '32px',
  height: '32px',
  border: 'none',
  borderRadius: '999px',
  background: 'rgba(255,255,255,0.95)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 3px 10px rgba(20,20,18,0.2)',
}

export function BookGrid({ books, coverOk, isPhone, staffMode, onOpen, onEdit, onRemove }: Props) {
  const gridStyle: CSSProperties = isPhone
    ? { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px 16px' }
    : {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
        gap: '28px 22px',
      }

  return (
    <div style={gridStyle}>
      {books.map((book) => {
        const hasImg = coverOk[book.id] === true
        return (
          <div
            key={book.id}
            onClick={() => onOpen(book.id)}
            style={{
              cursor: 'pointer',
              textAlign: 'left',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <BookCover
              book={book}
              hasImg={hasImg}
              className="cover-lift"
              frameStyle={{ ...coverFrameStyle }}
            >
              {staffMode && (
                <div
                  style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    display: 'flex',
                    gap: '6px',
                    zIndex: 5,
                  }}
                >
                  <button
                    title="Edit"
                    style={{ ...staffBtn, color: C.ink }}
                    onClick={(e) => {
                      e.stopPropagation()
                      onEdit(book.id)
                    }}
                  >
                    <Pencil />
                  </button>
                  <button
                    title="Remove"
                    style={{ ...staffBtn, color: C.terracotta }}
                    onClick={(e) => {
                      e.stopPropagation()
                      onRemove(book.id)
                    }}
                  >
                    <Trash />
                  </button>
                </div>
              )}
            </BookCover>
            <div>
              <div
                style={{
                  fontSize: '14.5px',
                  fontWeight: 700,
                  letterSpacing: '-0.2px',
                  color: C.ink,
                  lineHeight: 1.25,
                }}
              >
                {book.title}
              </div>
              <div style={{ fontSize: '12.5px', color: C.mut, marginTop: '2px' }}>
                {book.author}
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginTop: '7px',
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ fontSize: '13px', fontWeight: 700, color: C.ink }}>
                  {money(book.price)}
                </span>
                <span
                  style={{
                    display: 'inline-flex',
                    fontSize: '10.5px',
                    fontWeight: 600,
                    color: C.brand,
                    background: C.brandTint,
                    padding: '3px 9px',
                    borderRadius: '999px',
                  }}
                >
                  {book.section}
                </span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
