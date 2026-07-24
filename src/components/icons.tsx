interface IconProps {
  size?: number
  color?: string
  strokeWidth?: number
  style?: React.CSSProperties
}

const base = (size: number, style?: React.CSSProperties) => ({
  width: size,
  height: size,
  ...style,
})

export const BookMark = ({ size = 18, color = '#FFFFFF', strokeWidth = 1.9 }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={base(size)}
  >
    <path d="M12 6.2C10.2 4.7 7.7 4 4 4.2v13.6c3.7-.2 6.2.5 8 2 1.8-1.5 4.3-2.2 8-2V4.2c-3.7-.2-6.2.5-8 2z" />
    <path d="M12 6.2v13.6" />
  </svg>
)

export const Search = ({ size = 16, color = '#A8A49A', strokeWidth = 2, style }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    style={base(size, { flex: 'none', ...style })}
  >
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.5" y2="16.5" />
  </svg>
)

export const User = ({ size = 17, color = 'currentColor', strokeWidth = 2 }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={base(size)}
  >
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7" />
  </svg>
)

export const Pencil = ({ size = 13, color = 'currentColor', strokeWidth = 2 }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={base(size)}
  >
    <path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
  </svg>
)

export const Trash = ({ size = 13, color = 'currentColor', strokeWidth = 2 }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={base(size)}
  >
    <path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
  </svg>
)

export const Chevron = ({ size = 15, color = 'currentColor', strokeWidth = 2.2 }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={base(size)}
  >
    <polyline points="15 6 9 12 15 18" />
  </svg>
)

export const Pin = ({ size = 12, color = 'currentColor', strokeWidth = 2.2 }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={base(size)}
  >
    <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
)

export const External = ({ size = 12, color = 'currentColor', strokeWidth = 2 }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={base(size)}
  >
    <path d="M7 17 17 7" />
    <polyline points="8 7 17 7 17 16" />
  </svg>
)

export const Barcode = ({ size = 17, color = 'currentColor', strokeWidth = 2 }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    style={base(size)}
  >
    <path d="M3.5 6.5v11M7 6.5v11M10.5 6.5v11M14 6.5v11M17.5 6.5v11M20.5 6.5v11" />
  </svg>
)

export const Plus = ({ size = 15, color = 'currentColor', strokeWidth = 2.4 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" style={base(size)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)

export const Lock = ({ size = 21, color = '#14503C', strokeWidth = 2 }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={base(size)}
  >
    <rect x="5" y="11" width="14" height="10" rx="2.5" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
)

export const Check = ({ size = 30, color = '#FFFFFF', strokeWidth = 2.4 }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={base(size)}
  >
    <polyline points="5 13 10 18 19 6" />
  </svg>
)

export const Goodreads = ({ size = 14, color = '#14503C', strokeWidth = 2 }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={base(size)}
  >
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
)
