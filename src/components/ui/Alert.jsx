export default function Alert({ children, tone = 'error' }) {
  if (!children) return null

  return (
    <div
      className={`ui-alert${tone === 'success' ? ' ui-alert--success' : ''}`}
      role="alert"
    >
      {children}
    </div>
  )
}
