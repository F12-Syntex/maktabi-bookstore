import { C } from '../theme'
import { Barcode, Plus, Search } from './icons'

interface Props {
  query: string
  scanActive: boolean
  staffMode: boolean
  onQuery: (value: string) => void
  onClearQuery: () => void
  onScan: () => void
  onAddBook: () => void
}

/** Phone-only floating dock: live search + scan (+ add book when staff). */
export function SearchDock({
  query,
  scanActive,
  staffMode,
  onQuery,
  onClearQuery,
  onScan,
  onAddBook,
}: Props) {
  return (
    <div
      style={{
        position: 'sticky',
        bottom: '18px',
        marginTop: 'auto',
        display: 'flex',
        justifyContent: 'center',
        padding: '0 18px',
        zIndex: 40,
      }}
    >
      <div
        style={{
          flex: 1,
          maxWidth: '340px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          background: 'rgba(255,255,255,0.97)',
          border: '1px solid ' + C.line2,
          borderRadius: '999px',
          padding: '6px 6px 6px 18px',
          boxShadow: '0 10px 28px rgba(20,20,18,0.14)',
        }}
      >
        <Search />
        <input
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Search"
          style={{
            flex: 1,
            minWidth: 0,
            border: 'none',
            background: 'transparent',
            outline: 'none',
            fontSize: '14.5px',
            color: C.ink,
          }}
        />
        {query.length > 0 && (
          <button
            onClick={onClearQuery}
            style={{
              border: 'none',
              background: '#EFEEE9',
              width: '22px',
              height: '22px',
              borderRadius: '999px',
              color: '#7B776C',
              fontSize: '13px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
            }}
          >
            ×
          </button>
        )}
        <button
          onClick={onScan}
          title="Scan a barcode"
          style={{
            flex: 'none',
            width: '40px',
            height: '40px',
            border: 'none',
            borderRadius: '999px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: scanActive ? C.brandDark : C.brand,
            color: '#FFFFFF',
          }}
        >
          <Barcode />
        </button>
        {staffMode && (
          <button
            onClick={onAddBook}
            title="Add book"
            style={{
              flex: 'none',
              width: '40px',
              height: '40px',
              border: 'none',
              borderRadius: '999px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#141412',
              color: '#FFFFFF',
            }}
          >
            <Plus size={17} />
          </button>
        )}
      </div>
    </div>
  )
}
