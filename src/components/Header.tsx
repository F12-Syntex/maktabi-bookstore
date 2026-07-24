import type { CSSProperties } from 'react'
import { C } from '../theme'
import { BookMark, Search, User } from './icons'

interface Props {
  brandName: string
  isPhone: boolean
  staffMode: boolean
  query: string
  onQuery: (value: string) => void
  onClearQuery: () => void
  onHome: () => void
  onStaff: () => void
}

export function Header({
  brandName,
  isPhone,
  staffMode,
  query,
  onQuery,
  onClearQuery,
  onHome,
  onStaff,
}: Props) {
  const headerStyle: CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: isPhone ? '18px 20px 12px' : '14px 22px',
    position: 'sticky',
    top: 0,
    zIndex: 30,
    background: C.header,
    borderBottom: '1px solid #E9E7DD',
    boxShadow: '0 1px 0 rgba(20,20,18,0.02)',
  }

  const staffBtnStyle: CSSProperties = {
    flex: 'none',
    width: '44px',
    height: '44px',
    border: 'none',
    borderRadius: '999px',
    background: staffMode ? C.brand : '#EDECE6',
    color: staffMode ? '#FFFFFF' : '#57534A',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }

  return (
    <div style={headerStyle}>
      <button
        onClick={onHome}
        style={{
          border: 'none',
          background: 'transparent',
          display: 'flex',
          alignItems: 'center',
          gap: '9px',
          padding: 0,
          flex: 'none',
        }}
      >
        <div
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '999px',
            background: C.brand,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <BookMark />
        </div>
        <span
          style={{ fontSize: '18px', fontWeight: 800, letterSpacing: '-0.4px', color: C.ink }}
        >
          {brandName}
        </span>
      </button>

      {isPhone ? (
        <div style={{ flex: 1 }} />
      ) : (
        <div
          style={{
            flex: 1,
            minWidth: 0,
            display: 'flex',
            alignItems: 'center',
            gap: '9px',
            height: '44px',
            background: 'rgba(255,255,255,0.8)',
            backdropFilter: 'blur(8px)',
            border: '1px solid #E6E4DB',
            borderRadius: '999px',
            padding: '0 18px',
            boxShadow: '0 2px 10px rgba(20,20,18,0.04)',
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
        </div>
      )}

      <button
        onClick={onStaff}
        title={staffMode ? 'Sign out' : 'Staff'}
        style={staffBtnStyle}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
      >
        <User />
      </button>
    </div>
  )
}
