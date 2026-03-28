/**
 * @param {{ options: { key: string; label: string }[]; value: string; onChange: (key: string) => void }} props
 */
export function CategoryFilter({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const active = value === opt.key
        return (
          <button
            key={opt.key}
            type="button"
            onClick={() => onChange(opt.key)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
              active
                ? 'bg-forest text-white shadow-md'
                : 'bg-white text-ink ring-1 ring-cream-dark hover:bg-cream-dark hover:ring-gold/30'
            }`}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
