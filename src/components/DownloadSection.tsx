import { Apple, Monitor, Server, Terminal, Smartphone } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type Platform = {
  name: string;
  Icon: LucideIcon;
  status: 'live' | 'coming-soon';
};

const platforms: Platform[] = [
  { name: 'macOS', Icon: Apple, status: 'coming-soon' },
  { name: 'Windows', Icon: Monitor, status: 'coming-soon' },
  { name: 'Mac Mini', Icon: Server, status: 'coming-soon' },
  { name: 'Linux', Icon: Terminal, status: 'coming-soon' },
  { name: 'iOS', Icon: Smartphone, status: 'coming-soon' },
  { name: 'Android', Icon: Smartphone, status: 'coming-soon' },
];

export function DownloadSection() {
  return (
    <section id="download" style={{ padding: '80px 82px' }}>
      <h2
        className="font-black uppercase text-center"
        style={{ fontSize: '56px', fontWeight: 800, color: '#ECE4D7', marginBottom: '48px' }}
      >
        SET UP YOUR AI ASSISTANT
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1100px] mx-auto">
        {/* Left card — Run in Personal Cloud */}
        <div
          className="rounded-3xl border p-8 flex flex-col items-center gap-6"
          style={{ background: 'oklch(0.14 0.012 65)', borderColor: '#3A322A' }}
        >
          <h3
            className="font-black text-[28px] uppercase text-center"
            style={{ color: '#ECE4D7' }}
          >
            RUN IN<br />PERSONAL CLOUD
          </h3>
          <img
            src="/images/iphone-mockup.webp"
            alt="Mobile interface"
            className="max-w-[260px] rounded-2xl"
          />
          <a
            href="#cloud"
            className="flex items-center justify-center gap-2 w-full py-4 rounded-full font-semibold text-[18px] transition-colors hover:opacity-90"
            style={{ background: '#D4A574', color: '#14110D' }}
          >
            + Run in Cloud
          </a>
        </div>

        {/* Right card — Download to Local Device */}
        <div
          className="rounded-3xl border p-8 flex flex-col gap-6 relative overflow-hidden"
          style={{ background: 'oklch(0.14 0.012 65)', borderColor: '#3A322A' }}
        >
          <div className="flex items-center justify-center gap-3">
            <h3
              className="font-black text-[28px] uppercase text-center"
              style={{ color: '#B3A692' }}
            >
              DOWNLOAD TO<br />LOCAL DEVICE
            </h3>
            <span
              className="text-[12px] font-bold uppercase tracking-widest px-3 py-1 rounded-full self-center whitespace-nowrap"
              style={{ background: '#2A2318', color: '#D4A574', border: '1px solid #3A322A' }}
            >
              Coming Soon
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {platforms.map((p) => (
              <div
                key={p.name}
                className="rounded-2xl border p-5 flex flex-col items-center gap-2 transition-colors hover:border-[#D4A574]"
                style={{ background: 'oklch(0.18 0.012 65)', borderColor: '#3A322A' }}
              >
                <p.Icon
                  className="w-8 h-8"
                  style={{ color: p.status === 'live' ? '#ECE4D7' : '#B3A692' }}
                />
                <span
                  className="font-medium text-[15px]"
                  style={{ color: p.status === 'live' ? '#ECE4D7' : '#B3A692' }}
                >
                  {p.name}
                </span>
                <span className="text-[13px]" style={{ color: '#B3A692' }}>
                  Coming Soon
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
