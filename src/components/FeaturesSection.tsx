import { cn } from '@/lib/utils';

const features = [
  {
    tag: 'SIMPLE INSTALLER',
    title: 'SIMPLE INSTALLER',
    description:
      'myhermes.cloud guides you through setup step-by-step. Sign up, connect, and start using your assistant in minutes.',
    image: '/images/featured-1-myhermes.svg',
  },
  {
    tag: 'PERSISTENT MEMORY',
    title: 'PERSISTENT MEMORY',
    description:
      'It remembers your preferences, ongoing tasks, and important details. The more you use it, the more it understands how you work.',
    image: '/images/featured-2-myhermes.svg',
  },
  {
    tag: 'RUNS IN THE CLOUD',
    title: 'RUNS IN THE CLOUD',
    description:
      'myhermes.cloud lives entirely in the cloud — no install needed. Access your AI assistant from any browser, anywhere, any time.',
    image: '/images/featured-3.webp',
  },
  {
    tag: 'BROWSER CONTROL',
    title: 'BROWSER CONTROL',
    description:
      'myhermes.cloud completes web tasks for you. Open websites, click through flows, fill forms, and collect information — directly from chat.',
    image: '/images/featured-4-myhermes.svg',
  },
  {
    tag: 'MULTIPLE AI MODELS',
    title: 'MULTIPLE AI MODELS',
    description:
      'Choose the AI engine that fits your workflow. Use Claude, GPT, Gemini and more — switch anytime.',
    image: '/images/featured-5.webp',
  },
  {
    tag: 'SCHEDULE TASKS',
    title: 'SCHEDULE TASKS',
    description:
      'myhermes.cloud can message you first, run recurring tasks, and keep an eye on what matters. You stay ahead while it handles the routine.',
    image: '/images/featured-6-myhermes.svg',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" style={{ padding: '80px 82px' }}>
      <h2
        className="font-black uppercase text-center"
        style={{ fontSize: '72px', fontWeight: 800, color: '#ECE4D7', marginBottom: '64px' }}
      >
        FEATURES
      </h2>

      {features.map((feature, i) => (
        <div
          key={feature.title}
          className={cn(
            'grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-16',
            i % 2 === 1 ? 'md:[direction:rtl]' : ''
          )}
        >
          <div className={cn(i % 2 === 1 ? '[direction:ltr]' : '')}>
            <span
              className="block text-[13px] font-bold uppercase tracking-[2px] mb-3"
              style={{ color: '#D4A574' }}
            >
              {feature.tag}
            </span>
            <h3
              className="text-[36px] font-black uppercase tracking-tight mb-3 leading-tight"
              style={{ color: '#ECE4D7' }}
            >
              {feature.title}
            </h3>
            <p className="text-[16px] leading-relaxed" style={{ color: '#B3A692' }}>
              {feature.description}
            </p>
          </div>
          <img
            src={feature.image}
            alt={feature.title}
            className="w-full rounded-2xl block"
            style={i % 2 === 1 ? { direction: 'ltr' } : {}}
          />
        </div>
      ))}
    </section>
  );
}
