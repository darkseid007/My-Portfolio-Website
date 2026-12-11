import Image from 'next/image';

interface ProjectVisualProps {
  slug: string;
  title: string;
  coverImage?: string;
  className?: string;
  priority?: boolean;
}

export function ProjectVisual({
  slug,
  title,
  coverImage,
  className = '',
  priority = false,
}: ProjectVisualProps) {
  if (coverImage) {
    return (
      <div className={`relative overflow-hidden bg-[#E3E0D9] ${className}`}>
        <Image
          src={coverImage}
          alt={`${title} editorial project preview`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 55vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (slug === 'finflow') {
    return (
      <div
        className={`relative overflow-hidden bg-[#121826] p-6 sm:p-8 flex flex-col justify-between text-[#F5F4F0] ${className}`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#C66A45]" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-white/70">
              FinFlow / Cashflow OS
            </span>
          </div>
          <span className="font-mono text-[11px] text-white/50">Q4 LEDGER</span>
        </div>

        <div className="my-auto py-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-white/10 bg-white/[0.03] p-4">
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
                Net Balance
              </p>
              <p className="mt-1.5 font-serif text-2xl sm:text-3xl tracking-tight text-white">
                $48,920.00
              </p>
            </div>
            <div className="border border-white/10 bg-white/[0.03] p-4">
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
                Monthly Savings
              </p>
              <p className="mt-1.5 font-serif text-2xl sm:text-3xl tracking-tight text-[#C66A45]">
                34.2%
              </p>
            </div>
          </div>

          {/* Minimalist bar chart */}
          <div className="border border-white/10 bg-white/[0.02] p-4">
            <div className="flex items-end justify-between gap-2 h-24 pt-2">
              {[42, 68, 54, 82, 61, 94, 76, 88].map((h, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                  <div
                    className={`w-full transition-all duration-500 ${
                      idx === 5 ? 'bg-[#C66A45]' : 'bg-white/20 group-hover:bg-white/30'
                    }`}
                    style={{ height: `${h}%` }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-white/40 pt-2 border-t border-white/10">
          <span>INCOME VS. EXPENSES</span>
          <span>REAL-TIME SYNC</span>
        </div>
      </div>
    );
  }

  // Nexus bespoke architectural SaaS preview
  return (
    <div
      className={`relative overflow-hidden bg-[#171918] p-6 sm:p-8 flex flex-col justify-between text-[#F5F4F0] ${className}`}
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <span className="font-mono text-[11px] uppercase tracking-widest text-white/70">
          Nexus / Workflow Engine
        </span>
        <span className="border border-[#C66A45]/50 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#C66A45]">
          Active Sprint
        </span>
      </div>

      <div className="my-auto py-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { col: 'Backlog', count: '04', items: ['Auth token rotation', 'Webhook retry queue'] },
          { col: 'In Progress', count: '03', items: ['AI summary pipeline', 'Role permissions UI'] },
          { col: 'Shipped', count: '08', items: ['PostgreSQL indexing', 'Audit log export'] },
        ].map((lane) => (
          <div key={lane.col} className="border border-white/10 bg-white/[0.03] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-white/60">
              <span>{lane.col}</span>
              <span>{lane.count}</span>
            </div>
            <div className="space-y-2">
              {lane.items.map((item) => (
                <div
                  key={item}
                  className="border border-white/10 bg-[#171918] px-2.5 py-2 text-xs text-white/85"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-white/40 pt-2 border-t border-white/10">
        <span>AUTOMATED TRIGGERS</span>
        <span>TEAM WORKSPACE</span>
      </div>
    </div>
  );
}
