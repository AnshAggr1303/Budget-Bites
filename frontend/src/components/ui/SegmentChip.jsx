const CLASS_MAP = {
  'Budget':    'segment-chip segment-chip-budget',
  'Mid-Range': 'segment-chip segment-chip-mid',
  'Premium':   'segment-chip segment-chip-premium',
  'Luxury':    'segment-chip segment-chip-luxury',
}

export default function SegmentChip({ segment }) {
  const cls = CLASS_MAP[segment] || 'segment-chip segment-chip-mid'
  return (
    <span
      className={cls}
      style={{ padding: '0.375rem 0.75rem' }}
    >
      {segment}
    </span>
  )
}
