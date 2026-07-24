import { useEffect, useMemo, useRef, useState } from 'react'
import type { Book, BookForm as BookFormData, LookupMeta, LookupState, Section, View } from './types'
import {
  FALLBACK_COLORS,
  SECTION_AISLE,
  SECTION_SKU_PREFIX,
  seedInventory,
} from './data'
import { C } from './theme'
import { useIsPhone } from './useIsPhone'
import { lookupBook, useCoverPreload } from './openLibrary'
import { Header } from './components/Header'
import { BookGrid } from './components/BookGrid'
import { Detail } from './components/Detail'
import { Scan } from './components/Scan'
import { StaffPin } from './components/StaffPin'
import { BookForm } from './components/BookForm'
import { StaffDone } from './components/StaffDone'
import { SearchDock } from './components/SearchDock'
import { StaffDock } from './components/StaffDock'

const BRAND_NAME = 'Maktabi'
const STAFF_PIN = '1234'

const emptyForm = (): BookFormData => ({
  title: '',
  author: '',
  sku: '',
  barcode: '',
  section: 'Fiction',
  goodreads: '',
})

export default function App() {
  const isPhone = useIsPhone()

  const [inventory, setInventory] = useState<Book[]>(() => seedInventory())
  const [view, setView] = useState<View>('home')
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState<number | null>(null)

  const [pin, setPin] = useState('')
  const [pinError, setPinError] = useState(false)
  const [staffAuthed, setStaffAuthed] = useState(false)

  const [form, setForm] = useState<BookFormData>(emptyForm)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [lookup, setLookup] = useState<LookupState>('idle')
  const lookupMeta = useRef<LookupMeta | null>(null)

  const [lastAdded, setLastAdded] = useState<Book | null>(null)
  const [lastAction, setLastAction] = useState<'added' | 'updated'>('added')

  const nextId = useRef(inventory.length + 1)
  const { coverOk, preload, retest } = useCoverPreload(inventory)

  // Camera lifecycle: run only while on the scan view.
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  useEffect(() => {
    let cancelled = false
    if (view === 'scan') {
      if (navigator.mediaDevices?.getUserMedia) {
        navigator.mediaDevices
          .getUserMedia({ video: { facingMode: 'environment' } })
          .then((s) => {
            if (cancelled) {
              s.getTracks().forEach((t) => t.stop())
              return
            }
            streamRef.current = s
            if (videoRef.current) videoRef.current.srcObject = s
          })
          .catch(() => {})
      }
    }
    return () => {
      cancelled = true
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop())
        streamRef.current = null
      }
    }
  }, [view])

  // ---- navigation ----------------------------------------------------------
  const goHome = () => {
    setView('home')
    setQuery('')
  }
  const openBook = (id: number) => {
    setSelectedId(id)
    setView('detail')
  }
  const toScan = () => setView('scan')

  const toStaff = () => {
    if (staffAuthed) {
      setStaffAuthed(false)
      setView((v) => (v.startsWith('staff') ? 'home' : v))
      return
    }
    setPin('')
    setPinError(false)
    setView('staffPin')
  }

  const pressPin = (key: string) => {
    if (key === 'C') {
      setPin('')
      setPinError(false)
      return
    }
    if (key === '⌫') {
      setPin((p) => p.slice(0, -1))
      setPinError(false)
      return
    }
    setPin((p) => {
      if (p.length >= 4) return p
      const next = p + key
      if (next.length === 4) {
        if (next === STAFF_PIN) {
          setStaffAuthed(true)
          setView('home')
          setPinError(false)
          return ''
        }
        setPinError(true)
        return ''
      }
      setPinError(false)
      return next
    })
  }

  // ---- staff: add / edit / remove -----------------------------------------
  const newBook = () => {
    setEditingId(null)
    setLookup('idle')
    lookupMeta.current = null
    setForm(emptyForm())
    setView('staffForm')
  }

  const editBook = (id: number) => {
    const b = inventory.find((x) => x.id === id)
    if (!b) return
    setEditingId(id)
    setLookup('idle')
    lookupMeta.current = null
    setForm({
      title: b.title,
      author: b.author,
      sku: b.sku,
      barcode: b.barcode === '—' ? '' : b.barcode,
      section: b.section,
      goodreads: b.goodreadsUrl || '',
    })
    setView('staffForm')
  }

  const removeBook = (id: number) => {
    setInventory((inv) => inv.filter((b) => b.id !== id))
    setSelectedId((cur) => (cur === id ? null : cur))
  }

  const onField = (name: keyof BookFormData, value: string) =>
    setForm((f) => ({ ...f, [name]: value }))

  const fetchFromGoodreads = async () => {
    const raw = form.goodreads.trim()
    if (!raw || lookup === 'loading') return
    setLookup('loading')
    try {
      const res = await lookupBook(raw)
      setForm((f) => {
        const next = { ...f }
        if (res.title) next.title = res.title
        if (res.author) next.author = res.author
        if (res.isbn) next.barcode = res.isbn
        if (!next.sku.trim()) {
          const prefix = SECTION_SKU_PREFIX[next.section] || 'GEN'
          next.sku = prefix + '-' + (1000 + Math.floor(Math.random() * 9000))
        }
        return next
      })
      lookupMeta.current = res.meta
      setLookup('done')
    } catch {
      setLookup('error')
    }
  }

  const saveBook = () => {
    if (!form.title.trim() || !form.author.trim() || !form.sku.trim()) return
    const meta = lookupMeta.current || ({} as Partial<LookupMeta>)
    const section = form.section as Section

    if (editingId != null) {
      let updated: Book | null = null
      setInventory((inv) =>
        inv.map((b) => {
          if (b.id !== editingId) return b
          updated = {
            ...b,
            title: form.title.trim(),
            author: form.author.trim(),
            sku: form.sku.trim(),
            barcode: form.barcode.trim() || '—',
            section,
            aisle: SECTION_AISLE[section],
            publisher: meta.publisher || b.publisher,
            year: meta.year ?? b.year,
            pages: meta.pages ?? b.pages,
            format: meta.format || b.format,
            goodreadsUrl: meta.goodreadsUrl || b.goodreadsUrl || null,
          }
          return updated
        })
      )
      if (updated) {
        setLastAdded(updated)
        retest([updated])
      }
      setLastAction('updated')
      setEditingId(null)
      lookupMeta.current = null
      setView('staffDone')
      return
    }

    const book: Book = {
      id: nextId.current++,
      title: form.title.trim(),
      author: form.author.trim(),
      sku: form.sku.trim(),
      barcode: form.barcode.trim() || '—',
      section,
      aisle: SECTION_AISLE[section],
      format: meta.format || 'Paperback',
      year: meta.year ?? new Date().getFullYear(),
      pages: meta.pages ?? null,
      publisher: meta.publisher || '—',
      goodreadsUrl: meta.goodreadsUrl || null,
      copies: 1,
      rating: null,
      ratings: 0,
      price: 16.0,
      color: FALLBACK_COLORS[nextId.current % FALLBACK_COLORS.length],
    }
    setInventory((inv) => [book, ...inv])
    setLastAdded(book)
    setLastAction('added')
    lookupMeta.current = null
    setForm(emptyForm())
    setView('staffDone')
    preload([book])
  }

  // ---- derived -------------------------------------------------------------
  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return inventory
    return inventory.filter((b) =>
      [b.title, b.author, b.sku, b.barcode, b.section].join(' ').toLowerCase().includes(q)
    )
  }, [inventory, query])

  const selected = useMemo(
    () => inventory.find((b) => b.id === selectedId) || null,
    [inventory, selectedId]
  )

  const simulateScan = () => {
    if (inventory.length === 0) return
    const pick = inventory[Math.floor(Math.random() * inventory.length)]
    openBook(pick.id)
  }

  const q = query.trim()
  const listLabel = q ? `Results for “${q}”` : 'On our shelves'

  const phoneDockVisible = isPhone && (view === 'home' || view === 'scan')
  const staffDockVisible = !isPhone && staffAuthed && view === 'home'
  const bottomDockVisible = phoneDockVisible || staffDockVisible

  const contentWrap = {
    maxWidth: isPhone ? '100%' : '1040px',
    margin: '0 auto',
    width: '100%',
  }

  return (
    <div
      className="app-scroll"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: C.paper,
      }}
    >
      {view !== 'scan' && (
        <Header
          brandName={BRAND_NAME}
          isPhone={isPhone}
          staffMode={staffAuthed}
          query={query}
          onQuery={(v) => {
            setQuery(v)
            setView('home')
          }}
          onClearQuery={() => setQuery('')}
          onHome={goHome}
          onStaff={toStaff}
        />
      )}

      <main
        style={{
          flex: 1,
          paddingBottom: bottomDockVisible ? '96px' : '40px',
        }}
      >
        <div style={contentWrap}>
          {view === 'home' && (
            <div style={{ padding: '10px 22px 0' }}>
              <div style={{ margin: '12px 0 20px' }}>
                <h1
                  style={{
                    fontSize: '24px',
                    fontWeight: 800,
                    letterSpacing: '-0.6px',
                    margin: 0,
                    color: C.ink,
                  }}
                >
                  {listLabel}
                </h1>
              </div>
              {results.length > 0 ? (
                <BookGrid
                  books={results}
                  coverOk={coverOk}
                  isPhone={isPhone}
                  staffMode={staffAuthed}
                  onOpen={openBook}
                  onEdit={editBook}
                  onRemove={removeBook}
                />
              ) : (
                <div style={{ textAlign: 'center', padding: '70px 20px', color: C.faint }}>
                  <div
                    style={{
                      fontSize: '19px',
                      fontWeight: 700,
                      letterSpacing: '-0.3px',
                      color: C.ink,
                      marginBottom: '5px',
                    }}
                  >
                    No matches
                  </div>
                  <div style={{ fontSize: '13.5px' }}>Try another title, author, SKU, or ISBN.</div>
                </div>
              )}
            </div>
          )}

          {view === 'detail' && selected && (
            <Detail
              book={selected}
              hasImg={coverOk[selected.id] === true}
              isPhone={isPhone}
              onBack={goHome}
            />
          )}

          {view === 'scan' && (
            <Scan videoRef={videoRef} onBack={goHome} onSimulate={simulateScan} />
          )}

          {view === 'staffPin' && (
            <StaffPin pin={pin} error={pinError} onPress={pressPin} onBack={goHome} />
          )}

          {view === 'staffForm' && (
            <BookForm
              form={form}
              editing={editingId != null}
              lookup={lookup}
              onField={onField}
              onFetch={fetchFromGoodreads}
              onSave={saveBook}
              onBack={goHome}
            />
          )}

          {view === 'staffDone' && (
            <StaffDone
              action={lastAction}
              title={lastAdded?.title || ''}
              section={lastAdded?.section || ''}
              onHome={goHome}
              onAddAnother={newBook}
            />
          )}
        </div>
      </main>

      {staffDockVisible && <StaffDock onAddBook={newBook} onSignOut={toStaff} />}

      {phoneDockVisible && (
        <SearchDock
          query={query}
          scanActive={view === 'scan'}
          staffMode={staffAuthed}
          onQuery={(v) => {
            setQuery(v)
            setView('home')
          }}
          onClearQuery={() => setQuery('')}
          onScan={toScan}
          onAddBook={newBook}
        />
      )}
    </div>
  )
}
