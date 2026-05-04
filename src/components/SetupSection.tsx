import { Cloud, Monitor, ChevronDown } from 'lucide-react';

export function SetupSection() {
  return (
    <section
      style={{
        padding: '80px 82px',
        background: 'linear-gradient(to bottom, #14110D, #16120A)',
      }}
    >
      <h2
        className="text-[64px] font-extrabold uppercase text-center mb-12"
        style={{ color: '#ECE4D7' }}
      >
        CHOOSE YOUR SETUP
      </h2>

      {/* Desktop table */}
      <div className="max-w-[1100px] mx-auto">
        <div
          className="rounded-2xl border overflow-hidden hidden md:block"
          style={{ background: 'oklch(0.14 0.012 65)', borderColor: '#3A322A' }}
        >
          {/* Header row */}
          <div
            className="grid grid-cols-[180px_1fr_1fr_1fr_200px] px-8 py-4 text-[13px] font-medium"
            style={{ color: '#B3A692', borderBottom: '1px solid #3A322A' }}
          >
            <span>Type</span>
            <span>Setup</span>
            <span>Privacy</span>
            <span>Access</span>
            <span></span>
          </div>

          {/* Cloud row */}
          <div
            className="grid grid-cols-[180px_1fr_1fr_1fr_200px] px-8 py-6 items-center text-[16px]"
            style={{ borderBottom: '1px solid #3A322A' }}
          >
            <div
              className="flex items-center gap-3 font-semibold"
              style={{ color: '#ECE4D7' }}
            >
              <Cloud className="w-5 h-5" style={{ color: '#D4A574' }} />
              CLOUD
            </div>
            <span style={{ color: '#ECE4D7' }}>Sign in &amp; Run</span>
            <span style={{ color: '#ECE4D7' }}>Encrypted</span>
            <span style={{ color: '#ECE4D7' }}>Any device</span>
            <a
              href="#cloud"
              className="px-6 py-2.5 rounded-full font-medium text-[15px] text-center transition-colors"
              style={{ background: '#ECE4D7', color: '#14110D' }}
            >
              Start in Cloud
            </a>
          </div>

          {/* Local row */}
          <div className="grid grid-cols-[180px_1fr_1fr_1fr_200px] px-8 py-6 items-center text-[16px]">
            <div
              className="flex items-center gap-3 font-semibold"
              style={{ color: '#ECE4D7' }}
            >
              <Monitor className="w-5 h-5" style={{ color: '#D4A574' }} />
              LOCAL
            </div>
            <span style={{ color: '#ECE4D7' }}>One-click install</span>
            <span style={{ color: '#ECE4D7' }}>On your device</span>
            <span style={{ color: '#ECE4D7' }}>Mac or Windows</span>
            <a
              href="#download"
              className="px-6 py-2.5 rounded-full font-medium text-[15px] text-center transition-colors border flex items-center justify-center gap-2"
              style={{
                background: 'oklch(0.18 0.012 65)',
                borderColor: '#3A322A',
                color: '#ECE4D7',
              }}
            >
              Download <ChevronDown className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Mobile stacked cards */}
        <div className="flex flex-col gap-4 md:hidden">
          {/* Cloud card */}
          <div
            className="rounded-2xl border p-6 flex flex-col gap-4"
            style={{ background: 'oklch(0.14 0.012 65)', borderColor: '#3A322A' }}
          >
            <div className="flex items-center gap-3 font-semibold text-[18px]" style={{ color: '#ECE4D7' }}>
              <Cloud className="w-5 h-5" style={{ color: '#D4A574' }} />
              CLOUD
            </div>
            <div className="grid grid-cols-2 gap-2 text-[14px]">
              <span style={{ color: '#B3A692' }}>Setup</span>
              <span style={{ color: '#ECE4D7' }}>Sign in &amp; Run</span>
              <span style={{ color: '#B3A692' }}>Privacy</span>
              <span style={{ color: '#ECE4D7' }}>Encrypted</span>
              <span style={{ color: '#B3A692' }}>Access</span>
              <span style={{ color: '#ECE4D7' }}>Any device</span>
            </div>
            <a
              href="#cloud"
              className="px-6 py-2.5 rounded-full font-medium text-[15px] text-center transition-colors"
              style={{ background: '#ECE4D7', color: '#14110D' }}
            >
              Start in Cloud
            </a>
          </div>

          {/* Local card */}
          <div
            className="rounded-2xl border p-6 flex flex-col gap-4"
            style={{ background: 'oklch(0.14 0.012 65)', borderColor: '#3A322A' }}
          >
            <div className="flex items-center gap-3 font-semibold text-[18px]" style={{ color: '#ECE4D7' }}>
              <Monitor className="w-5 h-5" style={{ color: '#D4A574' }} />
              LOCAL
            </div>
            <div className="grid grid-cols-2 gap-2 text-[14px]">
              <span style={{ color: '#B3A692' }}>Setup</span>
              <span style={{ color: '#ECE4D7' }}>One-click install</span>
              <span style={{ color: '#B3A692' }}>Privacy</span>
              <span style={{ color: '#ECE4D7' }}>On your device</span>
              <span style={{ color: '#B3A692' }}>Access</span>
              <span style={{ color: '#ECE4D7' }}>Mac or Windows</span>
            </div>
            <a
              href="#download"
              className="px-6 py-2.5 rounded-full font-medium text-[15px] text-center transition-colors border flex items-center justify-center gap-2"
              style={{
                background: 'oklch(0.18 0.012 65)',
                borderColor: '#3A322A',
                color: '#ECE4D7',
              }}
            >
              Download <ChevronDown className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <p className="text-center mt-6 text-[15px]" style={{ color: '#B3A692' }}>
        Both options run full Hermes. Pick what fits your workflow.
      </p>
    </section>
  );
}
