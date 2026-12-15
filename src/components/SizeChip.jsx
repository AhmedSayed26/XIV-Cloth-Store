// A "selected" state is not drawn in Figma; the active chip uses the same
// border colour as the active filter chip (--color-border-active) as the
// closest in-system choice.
export default function SizeChip({ size, selected, onClick, detail }) {
  return (
    <button
      type="button"
      className={`size-chip${detail ? ' size-chip--detail' : ''}`}
      style={selected ? { borderColor: 'var(--color-border-active)', background: 'var(--color-surface-control)' } : undefined}
      aria-pressed={!!selected}
      onClick={onClick}
    >
      {size}
    </button>
  )
}
