import { C } from '../theme'
import { Plus } from './icons'

interface Props {
  onAddBook: () => void
  onSignOut: () => void
}

/** Desktop-only floating dock shown while staff is signed in. */
export function StaffDock({ onAddBook, onSignOut }: Props) {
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
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          background: 'rgba(255,255,255,0.97)',
          border: '1px solid ' + C.line2,
          borderRadius: '999px',
          padding: '6px',
          boxShadow: '0 10px 28px rgba(20,20,18,0.14)',
        }}
      >
        <button
          onClick={onAddBook}
          onMouseEnter={(e) => (e.currentTarget.style.background = C.brandDark)}
          onMouseLeave={(e) => (e.currentTarget.style.background = C.brand)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            height: '40px',
            padding: '0 18px',
            border: 'none',
            borderRadius: '999px',
            background: C.brand,
            color: '#FFFFFF',
            fontSize: '13.5px',
            fontWeight: 700,
          }}
        >
          <Plus />
          Add book
        </button>
        <button
          onClick={onSignOut}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#EDECE6'
            e.currentTarget.style.color = C.ink
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.color = '#57534A'
          }}
          style={{
            height: '40px',
            padding: '0 16px',
            border: 'none',
            borderRadius: '999px',
            background: 'transparent',
            color: '#57534A',
            fontSize: '13px',
            fontWeight: 600,
          }}
        >
          Sign out
        </button>
      </div>
    </div>
  )
}
