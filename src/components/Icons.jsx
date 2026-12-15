// Simple stroke icons. The Figma file exports these as SVG groups; these are
// stand-ins with the same footprint. Swap for the exported SVGs if desired.
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const ArrowRight = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" {...base}><path d="M2 8h12M9 3l5 5-5 5" /></svg>
)
export const ArrowLeft = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" {...base}><path d="M14 8H2M7 3L2 8l5 5" /></svg>
)
export const ArrowLong = ({ width = 40 }) => (
  <svg width={width} height="10" viewBox="0 0 40 10" aria-hidden="true" {...base}><path d="M0 5h38M34 1l4 4-4 4" /></svg>
)
export const ChevronDown = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true" {...base}><path d="M2 4l4 4 4-4" /></svg>
)
export const ChevronUp = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true" {...base}><path d="M2 8l4-4 4 4" /></svg>
)
export const ChevronRight = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true" {...base}><path d="M4 2l4 4-4 4" /></svg>
)
export const SearchIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" {...base}><circle cx="7" cy="7" r="5" /><path d="M11 11l3.5 3.5" /></svg>
)
export const PlusIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" {...base}><path d="M8 3v10M3 8h10" /></svg>
)
export const HeartIcon = ({ size = 16, filled = false }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" {...base} fill={filled ? 'currentColor' : 'none'}>
    <path d="M8 14S2 10 2 5.8A3.3 3.3 0 0 1 8 4a3.3 3.3 0 0 1 6 1.8C14 10 8 14 8 14z" />
  </svg>
)
export const BagIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" aria-hidden="true" {...base}><path d="M3 5.5h12l-1 10H4l-1-10zM6 5.5V4a3 3 0 0 1 6 0v1.5" /></svg>
)
export const MenuIcon = () => (
  <svg width="26" height="16" viewBox="0 0 26 16" aria-hidden="true" {...base}><path d="M0 1h26M0 8h26M0 15h26" /></svg>
)
export const ArrowUp = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...base}><path d="M12 20V4M5 11l7-7 7 7" /></svg>
)
export const EyeIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" {...base}>
    <path d="M1.5 8s2.5-5 6.5-5 6.5 5 6.5 5-2.5 5-6.5 5-6.5-5-6.5-5z" />
    <circle cx="8" cy="8" r="2" />
  </svg>
)
export const EyeOffIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" {...base}>
    <path d="M1.5 8s2.5-5 6.5-5c1.2 0 2.3.3 3.2.8M14.5 8s-2.5 5-6.5 5c-1.2 0-2.3-.3-3.2-.8M2 2l12 12" />
  </svg>
)

export const LogoutIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" {...base}>
    <path d="M6 2H2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h4M11 12l3-4-3-4M14 8H6" />
  </svg>
)

export const ShoppingBagIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" {...base}>
    <path d="M2 5h12l-1 10H3L2 5zM6 5V4a3 3 0 0 1 6 0v1" />
  </svg>
)

export const ShoppingCart = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 19 16"
    fill="none"
    aria-hidden="true"
    {...base}
  >
    <path
      d="M1.5 1.5H3.5L6 10.5H14L17 4H5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="7" cy="13.5" r="1" fill="currentColor" />
    <circle cx="13" cy="13.5" r="1" fill="currentColor" />
  </svg>
);
