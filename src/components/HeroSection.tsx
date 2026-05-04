import Image from 'next/image';
import { Cloud, Download } from 'lucide-react';
import { cn } from '@/lib/utils';

export function HeroSection() {
  return (
    <section
      className={cn('relative text-center')}
      style={{
        paddingTop: '192px', // 72px nav + 120px visual spacing
        paddingBottom: '80px',
        paddingLeft: '82px',
        paddingRight: '82px',
      }}
    >
      <div className="mx-auto" style={{ maxWidth: '1276px' }}>

        {/* Badge */}
        <div className="flex justify-center mb-8">
          <div
            className="gradient-border inline-flex items-center gap-[10px]"
            style={{
              background: 'rgba(212,165,116,0.06)',
              padding: '12px 14px',
              borderRadius: '10px',
              fontSize: '15px',
            }}
          >
            <a
              href="https://github.com/NousResearch/hermes-agent"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline transition-colors duration-200"
              style={{ color: '#D4A574' }}
            >
              104,000+ stars on GitHub
            </a>
            <span style={{ color: '#B3A692' }}>•</span>
            <span style={{ color: '#B3A692' }}>Powered by Nous Research</span>
          </div>
        </div>

        {/* H1 */}
        <h1
          className="mx-auto"
          style={{ maxWidth: '900px', margin: '32px auto 24px' }}
        >
          <span
            style={{
              display: 'block',
              fontSize: '72px',
              fontWeight: 900,
              color: '#D4A574',
              textTransform: 'uppercase',
              letterSpacing: '-1.44px',
              lineHeight: 1,
            }}
          >
            HERMES-AGENT
          </span>
          <span
            style={{
              display: 'block',
              fontSize: '72px',
              fontWeight: 800,
              color: '#ECE4D7',
              textTransform: 'uppercase',
              letterSpacing: '-1.44px',
              lineHeight: 1,
              marginTop: '8px',
            }}
          >
            IN ONE CLICK
          </span>
        </h1>

        {/* Subheading */}
        <p
          className="mx-auto"
          style={{
            fontSize: '24px',
            fontWeight: 500,
            color: 'rgba(236,228,215,0.7)',
            maxWidth: '600px',
            marginBottom: '40px',
          }}
        >
          One minute and your self-improving AI agent is live 24/7
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-row items-center justify-center gap-4 flex-wrap">
          <a
            href="#cloud"
            className={cn(
              'inline-flex items-center justify-center gap-2 rounded-full',
              'font-medium transition-all duration-400',
              'hover:brightness-110'
            )}
            style={{
              backgroundColor: '#D4A574',
              color: '#14110D',
              fontSize: '20px',
              fontWeight: 500,
              padding: '18px 36px',
              minWidth: '240px',
              transitionDuration: '0.4s',
            }}
          >
            <Cloud size={20} aria-hidden="true" />
            Run in Cloud
          </a>

          <a
            href="#download"
            className={cn(
              'inline-flex items-center justify-center gap-2 rounded-full',
              'font-medium transition-all',
              'hover:brightness-110'
            )}
            style={{
              backgroundColor: '#D4A574',
              color: '#14110D',
              fontSize: '20px',
              fontWeight: 500,
              padding: '18px 36px',
              minWidth: '240px',
              transitionDuration: '0.4s',
            }}
          >
            <Download size={20} aria-hidden="true" />
            Download App
          </a>
        </div>

        {/* Hero Image */}
        <div
          className="relative mt-12"
          style={{ borderRadius: '16px', overflow: 'hidden' }}
        >
          <Image
            src="/images/hermes-hero-img.webp"
            alt="Hermes Agent interface"
            width={1276}
            height={720}
            className="w-full block"
            style={{ borderRadius: '16px' }}
            priority
          />
          {/* Gradient overlay fading bottom to page background */}
          <div
            className="absolute bottom-0 left-0 right-0 pointer-events-none"
            style={{
              height: '40%',
              background: 'linear-gradient(to bottom, transparent, #14110D)',
            }}
          />
        </div>
      </div>
    </section>
  );
}
