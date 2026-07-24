import type { RefObject } from 'react'
import { C } from '../theme'
import { BackButton } from './BackButton'

interface Props {
  videoRef: RefObject<HTMLVideoElement>
  onBack: () => void
  onSimulate: () => void
}

const corner = (extra: React.CSSProperties): React.CSSProperties => ({
  position: 'absolute',
  width: '26px',
  height: '26px',
  ...extra,
})

export function Scan({ videoRef, onBack, onSimulate }: Props) {
  return (
    <div
      style={{
        padding: '6px 22px 40px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      <div style={{ alignSelf: 'flex-start' }}>
        <BackButton onClick={onBack} />
      </div>
      <h1
        style={{
          fontSize: '22px',
          fontWeight: 800,
          letterSpacing: '-0.5px',
          margin: '8px 0 6px',
          color: C.ink,
        }}
      >
        Scan a barcode
      </h1>
      <p style={{ fontSize: '13px', color: C.mut, margin: '0 0 20px', maxWidth: '300px' }}>
        Point the camera at the barcode on the back cover.
      </p>
      <div
        style={{
          position: 'relative',
          width: '250px',
          maxWidth: '88%',
          aspectRatio: '3 / 4',
          background: '#151310',
          borderRadius: '26px',
          overflow: 'hidden',
          boxShadow: '0 20px 48px rgba(20,20,18,0.28)',
        }}
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={corner({ top: 18, left: 18, borderTop: '3px solid #FFF', borderLeft: '3px solid #FFF', borderTopLeftRadius: 9 })} />
        <div style={corner({ top: 18, right: 18, borderTop: '3px solid #FFF', borderRight: '3px solid #FFF', borderTopRightRadius: 9 })} />
        <div style={corner({ bottom: 18, left: 18, borderBottom: '3px solid #FFF', borderLeft: '3px solid #FFF', borderBottomLeftRadius: 9 })} />
        <div style={corner({ bottom: 18, right: 18, borderBottom: '3px solid #FFF', borderRight: '3px solid #FFF', borderBottomRightRadius: 9 })} />
        <div
          style={{
            position: 'absolute',
            left: 18,
            right: 18,
            height: 2,
            background: '#5FBF95',
            boxShadow: '0 0 12px #5FBF95',
            animation: 'scanmove 2.6s ease-in-out infinite',
          }}
        />
      </div>
      <button
        onClick={onSimulate}
        onMouseEnter={(e) => (e.currentTarget.style.background = C.brandDark)}
        onMouseLeave={(e) => (e.currentTarget.style.background = C.brand)}
        style={{
          marginTop: '22px',
          height: '46px',
          padding: '0 26px',
          border: 'none',
          borderRadius: '999px',
          background: C.brand,
          color: '#FFFFFF',
          fontSize: '14px',
          fontWeight: 700,
        }}
      >
        Simulate scan
      </button>
    </div>
  )
}
