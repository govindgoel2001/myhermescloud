export function FullHermesPower() {
  return (
    <section style={{ padding: '80px 82px', textAlign: 'center' }}>
      <div className="relative inline-flex items-center justify-center gap-8 mb-12">
        {/* Decorative stars left */}
        <img
          src="/images/stars-left.svg"
          alt=""
          className="absolute -left-20 top-1/2 -translate-y-1/2 w-[90px] opacity-60 pointer-events-none select-none"
        />

        {/* myhermes.cloud app icon */}
        <div
          className="rounded-[28px] flex items-center justify-center shadow-2xl"
          style={{
            width: 200,
            height: 200,
            background: '#1A1208',
            border: '2px solid #D4A574',
            boxShadow: '0 0 48px rgba(212,165,116,0.18)',
          }}
        >
          {/* Winged-H logo rendered inline as SVG */}
          <svg viewBox="0 0 100 100" width={120} height={120} xmlns="http://www.w3.org/2000/svg">
            <rect x="1" y="1" width="98" height="98" rx="22" fill="#1A1208" stroke="#D4A574" stroke-width="2"/>
            <rect x="22" y="29" width="13" height="44" rx="4" fill="#D4A574"/>
            <rect x="65" y="29" width="13" height="44" rx="4" fill="#D4A574"/>
            <rect x="22" y="44" width="56" height="13" rx="4" fill="#D4A574"/>
            <path d="M26 32 Q16 17 6 23" stroke="#F0C896" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
            <path d="M74 32 Q84 17 94 23" stroke="#F0C896" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
          </svg>
        </div>

        {/* × connector */}
        <span
          className="font-black select-none"
          style={{ fontSize: 56, color: '#3A322A', lineHeight: 1 }}
        >
          ×
        </span>

        {/* Hermes Agent icon */}
        <div
          className="rounded-[28px] flex items-center justify-center shadow-2xl overflow-hidden"
          style={{
            width: 200,
            height: 200,
            background: '#1A1208',
            border: '2px solid #3A322A',
          }}
        >
          <svg viewBox="0 0 100 100" width={120} height={120} xmlns="http://www.w3.org/2000/svg">
            <rect x="1" y="1" width="98" height="98" rx="22" fill="#1A1208" stroke="#3A322A" stroke-width="1.5"/>
            {/* Abstract neural/agent icon — three concentric arcs + central dot */}
            <circle cx="50" cy="50" r="8" fill="#ECE4D7"/>
            <path d="M50 20 A30 30 0 0 1 80 50" stroke="#D4A574" strokeWidth="3" fill="none" strokeLinecap="round"/>
            <path d="M80 50 A30 30 0 0 1 50 80" stroke="#D4A574" strokeWidth="3" fill="none" strokeLinecap="round"/>
            <path d="M50 80 A30 30 0 0 1 20 50" stroke="#D4A574" strokeWidth="3" fill="none" strokeLinecap="round"/>
            <path d="M20 50 A30 30 0 0 1 50 20" stroke="#B3A692" strokeWidth="3" fill="none" strokeLinecap="round"/>
            {/* Spokes from center */}
            <line x1="50" y1="42" x2="50" y2="28" stroke="#F0C896" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="58" y1="44" x2="69" y2="36" stroke="#F0C896" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="58" y1="56" x2="69" y2="64" stroke="#F0C896" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="50" y1="58" x2="50" y2="72" stroke="#F0C896" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="42" y1="56" x2="31" y2="64" stroke="#F0C896" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="42" y1="44" x2="31" y2="36" stroke="#F0C896" strokeWidth="1.5" strokeLinecap="round"/>
            {/* Label */}
            <text x="50" y="93" textAnchor="middle" fill="#B3A692" fontSize="8" fontFamily="system-ui">HERMES AGENT</text>
          </svg>
        </div>

        {/* Decorative stars right */}
        <img
          src="/images/stars-right.svg"
          alt=""
          className="absolute -right-20 top-1/2 -translate-y-1/2 w-[90px] opacity-60 pointer-events-none select-none"
        />
      </div>

      <h2
        className="font-black uppercase"
        style={{ fontSize: 64, color: '#ECE4D7', letterSpacing: '-0.02em', marginBottom: 16 }}
      >
        FULL HERMES POWER
      </h2>
      <p
        className="mx-auto"
        style={{ fontSize: 20, color: '#B3A692', maxWidth: 580 }}
      >
        All the same capabilities as Hermes Agent now in a user-friendly native interface
      </p>
    </section>
  );
}
