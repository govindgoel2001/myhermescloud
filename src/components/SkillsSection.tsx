import { Mail, Globe, Folder, Eye, Link2, FileText, GitBranch, MoreHorizontal } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type Skill = {
  Icon: LucideIcon;
  title: string;
  description: string;
};

const skills: Skill[] = [
  {
    Icon: Mail,
    title: 'Email Assistant',
    description: 'Clean up threads, draft replies, send follow-ups',
  },
  {
    Icon: Globe,
    title: 'Browser Autopilot',
    description: 'Fill forms, click through flows, collect info',
  },
  {
    Icon: Folder,
    title: 'File Organizer',
    description: 'Sort downloads, rename files, keep folders tidy',
  },
  {
    Icon: Eye,
    title: 'Web Monitor',
    description: 'Track pages, prices, and changes — get auto alerts',
  },
  {
    Icon: Link2,
    title: 'MCP Integrations',
    description: 'Connect to external tools and APIs via MCP servers',
  },
  {
    Icon: FileText,
    title: 'PDF & Docs Summarizer',
    description: 'Summarize long PDFs, docs, and threads into action items',
  },
  {
    Icon: GitBranch,
    title: 'GitHub Helper',
    description: 'Read PRs, summarize changes, draft release notes',
  },
  {
    Icon: MoreHorizontal,
    title: 'More...',
    description: 'Hundreds more skills in the marketplace',
  },
];

export function SkillsSection() {
  return (
    <section style={{ padding: '80px 82px', textAlign: 'center' }}>
      <h2
        className="font-black uppercase"
        style={{ fontSize: '56px', fontWeight: 800, color: '#ECE4D7', marginBottom: '16px' }}
      >
        <span style={{ color: '#D4A574' }}>1000+</span> PERSONALIZED SKILLS
      </h2>
      <p
        className="mx-auto"
        style={{
          fontSize: '18px',
          color: '#B3A692',
          maxWidth: '700px',
          marginBottom: '48px',
        }}
      >
        Core skills come pre-installed. Add more from the marketplace — and tune your assistant to
        work your way
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-[1100px] mx-auto">
        {skills.map((skill) => (
          <div
            key={skill.title}
            className="rounded-2xl border p-6 flex flex-col gap-4 text-left transition-colors hover:border-[#D4A574]"
            style={{ background: 'oklch(0.14 0.012 65)', borderColor: '#3A322A' }}
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center"
              style={{ background: 'oklch(0.18 0.012 65)' }}
            >
              <skill.Icon className="w-5 h-5" style={{ color: '#D4A574' }} />
            </div>
            <div>
              <h3
                className="font-semibold text-[16px] mb-1"
                style={{ color: '#ECE4D7' }}
              >
                {skill.title}
              </h3>
              <p className="text-[13px] leading-relaxed" style={{ color: '#B3A692' }}>
                {skill.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
