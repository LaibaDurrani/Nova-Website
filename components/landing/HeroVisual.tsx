"use client";

// Abstract 3D wireframe-style visual — pure SVG + CSS, no deps
export function HeroVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center select-none" aria-hidden="true">

      {/* Outer ring — slow spin */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="rounded-full border border-accent/15 animate-spin-slow"
          style={{ width: "520px", height: "520px" }}
        >
          {/* tick marks */}
          {Array.from({ length: 24 }).map((_, i) => (
            <span
              key={i}
              className="absolute w-px bg-accent/30"
              style={{
                height: i % 6 === 0 ? "10px" : "5px",
                left: "50%",
                top: 0,
                transformOrigin: "0 260px",
                transform: `rotate(${i * 15}deg)`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Inner ring — counter-spin */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="rounded-full border border-violet/20 animate-spin-reverse"
          style={{ width: "360px", height: "360px" }}
        />
      </div>

      {/* Middle hex ring */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg width="280" height="280" viewBox="0 0 280 280" fill="none" className="animate-spin-slow" style={{ animationDuration: "30s" }}>
          {/* hexagon */}
          <polygon
            points="140,10 250,72.5 250,207.5 140,270 30,207.5 30,72.5"
            stroke="rgba(56,189,248,0.18)"
            strokeWidth="1"
            fill="none"
            strokeDasharray="4 4"
          />
          {/* vertex dots */}
          {[
            [140,10],[250,72.5],[250,207.5],[140,270],[30,207.5],[30,72.5]
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3" fill="rgba(56,189,248,0.6)" />
          ))}
        </svg>
      </div>

      {/* Wireframe cube — centre */}
      <div className="relative z-10">
        <svg width="160" height="160" viewBox="0 0 160 160" fill="none">
          {/* Back face */}
          <rect x="40" y="20" width="80" height="80" rx="2"
            stroke="rgba(56,189,248,0.25)" strokeWidth="1" fill="none" />
          {/* Front face */}
          <rect x="56" y="36" width="80" height="80" rx="2"
            stroke="rgba(56,189,248,0.55)" strokeWidth="1"
            fill="rgba(56,189,248,0.03)" />
          {/* Connecting edges */}
          <line x1="40" y1="20" x2="56" y2="36" stroke="rgba(56,189,248,0.30)" strokeWidth="1"/>
          <line x1="120" y1="20" x2="136" y2="36" stroke="rgba(56,189,248,0.30)" strokeWidth="1"/>
          <line x1="40" y1="100" x2="56" y2="116" stroke="rgba(56,189,248,0.30)" strokeWidth="1"/>
          <line x1="120" y1="100" x2="136" y2="116" stroke="rgba(56,189,248,0.30)" strokeWidth="1"/>
          {/* Inner cross lines */}
          <line x1="56" y1="36" x2="136" y2="116" stroke="rgba(56,189,248,0.08)" strokeWidth="1" strokeDasharray="4 4"/>
          <line x1="136" y1="36" x2="56" y2="116" stroke="rgba(56,189,248,0.08)" strokeWidth="1" strokeDasharray="4 4"/>
          {/* Centre dot */}
          <circle cx="96" cy="76" r="4" fill="#38bdf8" fillOpacity="0.9"/>
          <circle cx="96" cy="76" r="10" stroke="#38bdf8" strokeOpacity="0.3" strokeWidth="1" fill="none"/>
          <circle cx="96" cy="76" r="18" stroke="#38bdf8" strokeOpacity="0.12" strokeWidth="1" fill="none"/>
        </svg>
      </div>

      {/* Floating ECS node labels */}
      {[
        { label: "ENTITY",    x: "8%",   y: "18%",  delay: "0s" },
        { label: "COMPONENT", x: "72%",  y: "12%",  delay: "0.4s" },
        { label: "SYSTEM",    x: "78%",  y: "78%",  delay: "0.8s" },
        { label: "SPARSE SET",x: "4%",   y: "80%",  delay: "1.2s" },
      ].map((n) => (
        <div
          key={n.label}
          className="absolute text-[10px] font-mono font-medium tracking-widest text-accent/50 animate-gentle-pulse"
          style={{ left: n.x, top: n.y, animationDelay: n.delay }}
        >
          {n.label}
        </div>
      ))}

      {/* Glow core */}
      <div
        className="absolute rounded-full pointer-events-none animate-glow-pulse"
        style={{
          width: "200px", height: "200px",
          background: "radial-gradient(circle, rgba(56,189,248,0.12) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
