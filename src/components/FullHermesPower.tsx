export function FullHermesPower() {
  return (
    <section
      style={{ padding: '80px 82px', textAlign: 'center' }}
    >
      <div className="relative inline-block mb-12">
        <img
          src="/images/stars-left.svg"
          alt=""
          className="absolute -left-16 top-1/2 -translate-y-1/2 w-[100px] opacity-80"
        />
        <img
          src="/images/hermes-img2.png"
          alt="Hermes Agent + myhermes.cloud"
          className="w-[560px] max-w-full rounded-3xl"
        />
        <img
          src="/images/stars-right.svg"
          alt=""
          className="absolute -right-16 top-1/2 -translate-y-1/2 w-[100px] opacity-80"
        />
      </div>

      <h2
        className="text-[64px] font-black uppercase mb-4"
        style={{ color: '#ECE4D7', letterSpacing: '-0.02em' }}
      >
        FULL HERMES POWER
      </h2>
      <p
        className="text-[20px] max-w-[580px] mx-auto"
        style={{ color: '#B3A692' }}
      >
        All the same capabilities as Hermes Agent now in a user-friendly native interface
      </p>
    </section>
  );
}
