export default function CategoryFilter({ categories, active, onChange }) {
    return (
        <div className="flex flex-wrap gap-2 mb-8">
            <button
                onClick={() => onChange("all")}
                className={`cursor-pointer px-4 py-2 rounded-md text-sm transition
          ${active === "all"
                        ? "bg-brand-red text-white"
                        : "bg-white/10 text-brand-text hover:bg-white/20"
                    }`}
            >
                All
            </button>

            {categories.map(cat => (
                <button
                    key={cat.id}
                    onClick={() => onChange(cat.id)}
                    className={`cursor-pointer px-4 py-2 rounded-md text-sm transition
  ${active === cat.id
                            ? "bg-[var(--brand-red)] text-white"
                            : "bg-white/10 text-[var(--brand-text)] hover:bg-white/20"
                        }`}

                >
                    {cat.name}
                </button>
            ))}
        </div>
    );
}
