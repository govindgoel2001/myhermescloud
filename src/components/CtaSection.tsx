export function CtaSection() {
  return (
    <section style={{ padding: '80px 82px', textAlign: 'center' }}>
      <div className="relative inline-flex items-center justify-center">
        {/* Left decoration */}
        <img
          src="/images/cta-left-logos.svg"
          alt=""
          className="absolute -left-44 top-1/2 -translate-y-1/2 w-[160px] opacity-60"
        />

        {/* CTA pill button */}
        <a
          href="#cloud"
          className="relative flex items-center gap-4 px-14 py-7 rounded-full font-bold text-[32px] transition-all hover:scale-[1.02]"
          style={{
            background: '#D4A574',
            color: '#14110D',
            border: '2px solid #F0C896',
          }}
        >
          <img src="/images/cta-arrow.svg" alt="" className="w-8 h-8" />
          Run myhermes.cloud
        </a>

        {/* Right decoration */}
        <img
          src="/images/cta-right-logos.svg"
          alt=""
          className="absolute -right-44 top-1/2 -translate-y-1/2 w-[160px] opacity-60"
        />
      </div>
    </section>
  );
}
