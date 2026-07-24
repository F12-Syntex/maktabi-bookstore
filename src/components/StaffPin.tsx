import type { CSSProperties } from 'react'
import { C, MONO } from '../theme'
import { BackButton } from './BackButton'
import { Lock } from './icons'

interface Props {
  pin: string
  error: boolean
  onPress: (key: string) => void
  onBack: () => void
}

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫']

const keyBase: CSSProperties = {
  height: '52px',
  fontSize: '19px',
  fontWeight: 500,
  border: '1px solid ' + C.line,
  background: 'rgba(255,255,255,0.9)',
  borderRadius: '16px',
  color: C.ink,
}

export function StaffPin({ pin, error, onPress, onBack }: Props) {
  return (
    <div
      style={{
        padding: '6px 22px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <div style={{ alignSelf: 'flex-start', marginBottom: '4px' }}>
        <BackButton onClick={onBack} />
      </div>
      <div
        style={{
          width: '44px',
          height: '44px',
          borderRadius: '999px',
          background: C.brandTint,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '10px',
        }}
      >
        <Lock />
      </div>
      <h1
        style={{
          fontSize: '21px',
          fontWeight: 800,
          letterSpacing: '-0.5px',
          margin: '0 0 3px',
          color: C.ink,
        }}
      >
        Staff sign in
      </h1>
      <p style={{ fontSize: '13px', color: C.mut, margin: '0 0 14px' }}>Enter your 4-digit PIN</p>

      <div style={{ display: 'flex', gap: '13px', marginBottom: '8px' }}>
        {[0, 1, 2, 3].map((i) => {
          const filled = i < pin.length
          return (
            <div
              key={i}
              style={{
                width: '13px',
                height: '13px',
                borderRadius: '999px',
                background: filled ? C.brand : 'transparent',
                border: '2px solid ' + (filled ? C.brand : '#D6D3C9'),
              }}
            />
          )
        })}
      </div>
      <div style={{ height: '18px', color: C.terracotta, fontSize: '12.5px' }}>
        {error ? 'Incorrect PIN' : ''}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 68px)',
          gap: '9px',
          marginTop: '4px',
        }}
      >
        {KEYS.map((k) => {
          const soft = k === 'C' || k === '⌫'
          return (
            <button
              key={k}
              onClick={() => onPress(k)}
              style={
                soft
                  ? { ...keyBase, fontSize: '15px', color: C.mut, background: '#F2F1EC', border: 'none' }
                  : keyBase
              }
            >
              {k}
            </button>
          )
        })}
      </div>
      <div
        style={{
          fontFamily: MONO,
          fontSize: '11px',
          letterSpacing: '1px',
          color: '#B4B0A5',
          marginTop: '12px',
        }}
      >
        PIN 1234
      </div>
    </div>
  )
}
