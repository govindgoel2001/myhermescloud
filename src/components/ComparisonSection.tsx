import { Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const myHermesFeatures = [
  "Sign in with Google and go",
  "Clean web interface",
  "Skills and tools pre-installed",
  "Always online, 24/7 uptime",
  "One-click messenger connect",
];

const hermesDiyCons = [
  "Install via terminal",
  "Configure services manually",
  "Set up Docker, SSH yourself",
  "Updates and restarts on you",
  "Manual messenger setup",
];

function FeatureRow({ feature }: { feature: string }) {
  return (
    <div
      className="flex items-center gap-3 py-3 border-b"
      style={{ borderColor: '#3A322A' }}
    >
      <div
        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ background: 'rgba(34,197,94,0.15)' }}
      >
        <Check className="w-4 h-4 text-green-500" />
      </div>
      <span style={{ color: '#ECE4D7' }}>{feature}</span>
    </div>
  );
}

function ConRow({ con }: { con: string }) {
  return (
    <div
      className="flex items-center gap-3 py-3 border-b"
      style={{ borderColor: '#3A322A' }}
    >
      <div
        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ background: 'rgba(239,68,68,0.15)' }}
      >
        <X className="w-4 h-4 text-red-500" />
      </div>
      <span style={{ color: '#B3A692' }}>{con}</span>
    </div>
  );
}

export function ComparisonSection() {
  return (
    <section id="comparison" className="px-[82px] py-20 text-center">
      <h2
        className={cn(
          'text-[64px] font-black uppercase tracking-tight leading-tight mb-16'
        )}
        style={{ color: '#ECE4D7' }}
      >
        MYHERMES.CLOUD
        <span
          className="mx-4 inline-block px-4 py-1 rounded-lg text-[40px]"
          style={{ background: '#D4A574', color: '#14110D' }}
        >
          VS
        </span>
        <br />
        RUNNING HERMES YOURSELF
      </h2>

      <div className="flex flex-col md:flex-row gap-6 max-w-[900px] mx-auto relative">
        {/* myhermes.cloud card */}
        <div
          className="flex-1 rounded-[20px] border p-8 text-left"
          style={{ background: 'oklch(0.14 0.012 65)', borderColor: '#3A322A' }}
        >
          <div
            className="text-[20px] font-bold mb-6"
            style={{ color: '#D4A574' }}
          >
            myhermes.cloud
          </div>
          <div className="flex flex-col">
            {myHermesFeatures.map((feature) => (
              <FeatureRow key={feature} feature={feature} />
            ))}
          </div>
          <button
            className="w-full mt-8 py-3 px-6 rounded-full text-[15px] font-semibold transition-opacity hover:opacity-90"
            style={{ background: '#D4A574', color: '#14110D' }}
          >
            Run in Cloud
          </button>
        </div>

        {/* Hermes Agent DIY card */}
        <div
          className="flex-1 rounded-[20px] border p-8 text-left"
          style={{ background: 'oklch(0.14 0.012 65)', borderColor: '#3A322A' }}
        >
          <div
            className="text-[20px] font-semibold mb-6"
            style={{ color: '#B3A692' }}
          >
            Hermes Agent
          </div>
          <div className="flex flex-col">
            {hermesDiyCons.map((con) => (
              <ConRow key={con} con={con} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
