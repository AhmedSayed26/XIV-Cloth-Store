export default function Button({
  children,
  type = 'button',
  loading = false,
  disabled = false,
  className = '',
  ...rest
}) {
  const busy = Boolean(loading)

  return (
    <button
      type={type}
      className={`btn btn--lg btn--text-sm btn--block ui-btn ${className}`.trim()}
      disabled={disabled || busy}
      aria-busy={busy || undefined}
      {...rest}
    >
      {busy ? 'Please wait' : children}
    </button>
  )
}
