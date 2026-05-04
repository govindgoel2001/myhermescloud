import { ShieldCheck } from 'lucide-react';

export function PrivacySection() {
  return (
    <section style={{ padding: '80px 82px' }}>
      <div className="max-w-[1100px] mx-auto text-center">
        <div
          className="rounded-3xl border p-20 flex flex-col items-center gap-8"
          style={{ background: 'oklch(0.14 0.012 65)', borderColor: '#3A322A' }}
        >
          {/* Shield icon in amber */}
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center"
            style={{
              background: 'rgba(212,165,116,0.12)',
              border: '2px solid rgba(212,165,116,0.3)',
            }}
          >
            <ShieldCheck className="w-12 h-12" style={{ color: '#D4A574' }} />
          </div>

          <h2
            className="text-[56px] font-black uppercase tracking-tight"
            style={{ color: '#ECE4D7' }}
          >
            PRIVACY-FIRST
            <br />
            BY DESIGN
          </h2>

          <p className="text-[18px] max-w-[580px]" style={{ color: '#B3A692' }}>
            Keep your files on-device or run encrypted in the cloud. Open source. Full transparency.
          </p>
        </div>
      </div>
    </section>
  );
}
