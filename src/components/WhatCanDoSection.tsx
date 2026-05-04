import { Mail, Calendar, FileText, Eye, Globe, Plane, Folder, Brain, ListTodo, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Capability {
  Icon: LucideIcon;
  title: string;
  description: string;
}

const capabilities: Capability[] = [
  { Icon: Mail, title: "Email management", description: "Clear threads, draft replies, and send follow-ups — in your tone." },
  { Icon: Calendar, title: "Calendar autopilot", description: "Schedule meetings, move events, and set reminders in seconds." },
  { Icon: FileText, title: "Docs & PDFs reading", description: "Turn long documents into summaries, action items, and key takeaways." },
  { Icon: Eye, title: "Monitor what matters", description: "Track trends, competitors, and mentions — get daily digests." },
  { Icon: Globe, title: "Browser control", description: "Complete routine web tasks on your screen: click, fill, submit." },
  { Icon: Plane, title: "Travel assistance", description: "Handle check-ins, confirmations, and itinerary updates in one place." },
  { Icon: Folder, title: "File organizer", description: "Find, rename, sort downloads, and keep folders clean." },
  { Icon: Brain, title: "Build a second brain", description: "Store information organized and retrieve what you need when you need it." },
  { Icon: ListTodo, title: "Task automation", description: "Automate repetitive tasks that drain your focus." },
];

export function WhatCanDoSection() {
  return (
    <section className="px-[82px] py-20">
      <div className="text-center mb-12">
        <h2
          className={cn('text-[56px] font-extrabold uppercase mb-4')}
          style={{ color: '#ECE4D7' }}
        >
          WHAT MYHERMES.CLOUD CAN DO FOR YOU
        </h2>
        <p className="text-[20px]" style={{ color: '#B3A692' }}>
          myhermes.cloud turns Hermes into a personal agent that actually works
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {capabilities.map((cap) => (
          <div
            key={cap.title}
            className="rounded-2xl border p-6 flex flex-col gap-4 transition-colors hover:border-[#D4A574]"
            style={{ background: 'oklch(0.14 0.012 65)', borderColor: '#3A322A' }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: 'oklch(0.18 0.012 65)' }}
            >
              <cap.Icon className="w-6 h-6" style={{ color: '#D4A574' }} />
            </div>
            <div>
              <h3
                className="font-semibold text-[17px] mb-2"
                style={{ color: '#ECE4D7' }}
              >
                {cap.title}
              </h3>
              <p
                className="text-[14px] leading-relaxed"
                style={{ color: '#B3A692' }}
              >
                {cap.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
