import { C } from '../theme'
import { Check } from './icons'

interface Props {
  action: 'added' | 'updated'
  title: string
  section: string
  onHome: () => void
  onAddAnother: () => void
}

export function StaffDone({ action, title, section, onHome, onAddAnother }: Props) {
  return (
    <div
      style={{
        padding: '44px 22px 40px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          width: '64px',
          height: '64px',
          borderRadius: '999px',
          background: C.brand,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '18px',
        }}
      >
        <Check />
      </div>
      <h1
        style={{
          fontSize: '22px',
          fontWeight: 800,
          letterSpacing: '-0.5px',
          margin: '0 0 8px',
          color: C.ink,
        }}
      >
        {action === 'updated' ? 'Changes saved' : 'Added to inventory'}
      </h1>
      <p
        style={{
          fontSize: '13.5px',
          color: C.mut,
          margin: '0 0 20px',
          maxWidth: '300px',
          lineHeight: 1.5,
        }}
      >
        “{title}” {action === 'updated' ? 'has been updated in' : 'has been added to'} {section}.
      </p>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          onClick={onHome}
          style={{
            height: '44px',
            padding: '0 22px',
            border: 'none',
            borderRadius: '999px',
            background: C.brand,
            color: '#FFFFFF',
            fontSize: '13.5px',
            fontWeight: 700,
          }}
        >
          Back to books
        </button>
        <button
          onClick={onAddAnother}
          style={{
            height: '44px',
            padding: '0 22px',
            border: '1px solid ' + C.line2,
            borderRadius: '999px',
            background: 'rgba(255,255,255,0.8)',
            color: C.ink,
            fontSize: '13.5px',
            fontWeight: 600,
          }}
        >
          Add another
        </button>
      </div>
    </div>
  )
}
