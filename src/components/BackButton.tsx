import { Chevron } from './icons'

export function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#141412')}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#E2E0D8')}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '7px',
        height: '38px',
        padding: '0 16px 0 12px',
        border: '1px solid #E2E0D8',
        borderRadius: '999px',
        background: '#FFFFFF',
        color: '#141412',
        fontSize: '13px',
        fontWeight: 600,
        marginBottom: '12px',
      }}
    >
      <Chevron />
      Back to books
    </button>
  )
}
