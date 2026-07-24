import type { CSSProperties } from 'react'
import type { BookForm as BookFormData, LookupState, Section } from '../types'
import { C } from '../theme'
import { SECTIONS } from '../data'
import { BackButton } from './BackButton'
import { Goodreads } from './icons'

interface Props {
  form: BookFormData
  editing: boolean
  lookup: LookupState
  onField: (name: keyof BookFormData, value: string) => void
  onFetch: () => void
  onSave: () => void
  onBack: () => void
}

const fieldStyle: CSSProperties = {
  width: '100%',
  height: '46px',
  border: '1px solid ' + C.line2,
  background: 'rgba(255,255,255,0.9)',
  borderRadius: '12px',
  padding: '0 14px',
  fontSize: '14px',
  color: C.ink,
  outline: 'none',
  appearance: 'none',
}
const fieldMonoStyle: CSSProperties = {
  ...fieldStyle,
  fontFamily: "'IBM Plex Mono', monospace",
  fontSize: '13px',
}

const lookupCopy: Record<LookupState, string> = {
  idle: 'Paste a Goodreads book link, or type a title/ISBN, and we’ll fill in the details.',
  loading: 'Paste a Goodreads book link, or type a title/ISBN, and we’ll fill in the details.',
  done: 'Details filled in.',
  error: 'Couldn’t find a match — check the link or try a title.',
}

const Label = ({ children }: { children: React.ReactNode }) => (
  <span style={{ fontSize: '12px', fontWeight: 600, color: '#57534A' }}>{children}</span>
)

export function BookForm({ form, editing, lookup, onField, onFetch, onSave, onBack }: Props) {
  const canSave = form.title.trim() && form.author.trim() && form.sku.trim()
  const lookupColor =
    lookup === 'error' ? C.terracotta : lookup === 'done' ? C.brand : C.mut

  return (
    <div style={{ padding: '6px 22px 40px', maxWidth: '560px', margin: '0 auto', width: '100%' }}>
      <BackButton onClick={onBack} />
      <h1
        style={{
          fontSize: '22px',
          fontWeight: 800,
          letterSpacing: '-0.5px',
          margin: '14px 0 16px',
          color: C.ink,
        }}
      >
        {editing ? 'Edit book' : 'Add a book'}
      </h1>

      <div
        style={{
          background: 'rgba(20,80,60,0.06)',
          border: '1px solid rgba(20,80,60,0.12)',
          borderRadius: '16px',
          padding: '14px',
          marginBottom: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
          <Goodreads />
          <span style={{ fontSize: '12px', fontWeight: 700, color: C.brand }}>
            Add from Goodreads
          </span>
        </div>
        <div style={{ display: 'flex', gap: '9px' }}>
          <input
            value={form.goodreads}
            onChange={(e) => onField('goodreads', e.target.value)}
            placeholder="Paste a Goodreads book link, ISBN, or title"
            style={fieldStyle}
          />
          <button
            onClick={onFetch}
            onMouseEnter={(e) => (e.currentTarget.style.background = C.brandDark)}
            onMouseLeave={(e) => (e.currentTarget.style.background = C.brand)}
            style={{
              flex: 'none',
              height: '46px',
              padding: '0 18px',
              border: 'none',
              borderRadius: '11px',
              background: C.brand,
              color: '#FFFFFF',
              fontSize: '13px',
              fontWeight: 700,
              whiteSpace: 'nowrap',
            }}
          >
            {lookup === 'loading' ? 'Fetching…' : 'Fetch details'}
          </button>
        </div>
        <div style={{ fontSize: '11.5px', marginTop: '8px', color: lookupColor }}>
          {lookupCopy[lookup]}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <Label>Title</Label>
          <input
            value={form.title}
            onChange={(e) => onField('title', e.target.value)}
            placeholder="Book title"
            style={fieldStyle}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <Label>Author</Label>
          <input
            value={form.author}
            onChange={(e) => onField('author', e.target.value)}
            placeholder="Author name"
            style={fieldStyle}
          />
        </div>
        <div style={{ display: 'flex', gap: '11px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '130px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <Label>SKU</Label>
            <input
              value={form.sku}
              onChange={(e) => onField('sku', e.target.value)}
              placeholder="FIC-1050"
              style={fieldMonoStyle}
            />
          </div>
          <div style={{ flex: 1, minWidth: '130px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <Label>Section</Label>
            <select
              value={form.section}
              onChange={(e) => onField('section', e.target.value as Section)}
              style={fieldStyle}
            >
              {SECTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
        <button
          onClick={onSave}
          disabled={!canSave}
          style={{
            width: '100%',
            height: '50px',
            marginTop: '6px',
            border: 'none',
            borderRadius: '999px',
            fontSize: '15px',
            fontWeight: 700,
            color: '#fff',
            background: canSave ? C.brand : '#C7C4BA',
            cursor: canSave ? 'pointer' : 'not-allowed',
          }}
        >
          {editing ? 'Save changes' : 'Add to inventory'}
        </button>
      </div>
    </div>
  )
}
