'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What is Hermes Agent?',
    answer:
      'Hermes Agent is an open-source, self-improving AI agent built by Nous Research. It can learn from conversations, use tools, browse the web, manage files, and more. myhermes.cloud makes it easy to run Hermes without any technical setup.',
  },
  {
    question: "What's the difference between your cloud and self-hosting?",
    answer:
      "Cloud runs encrypted on our servers — sign in with Google and you're live in seconds. Self-hosting (local) runs entirely on your Mac or Windows machine for maximum privacy and control.",
  },
  {
    question: 'Which AI models does Hermes support?',
    answer:
      'Hermes supports Claude, GPT-4, Gemini, and other major providers. You can switch models at any time depending on your task and preference.',
  },
  {
    question: 'Can I talk to Hermes from my phone?',
    answer:
      'Yes — Hermes integrates with Telegram, WhatsApp, Discord, and other messengers so you can chat and give tasks from any device.',
  },
  {
    question: 'Is my data safe?',
    answer:
      'All cloud conversations are encrypted end-to-end. Local mode keeps everything on your device. Hermes is open-source — you can audit the code yourself at any time.',
  },
  {
    question: 'How much does it cost?',
    answer:
      'Hermes Agent is free and open-source. The managed cloud service has a free tier with optional paid plans for power users who need more capacity.',
  },
  {
    question: 'Do I need technical skills to set it up?',
    answer:
      "No. Our installer guides you through everything step-by-step. Cloud mode is one click — just sign in with Google and you're ready to go in under a minute.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section style={{ padding: '80px 82px' }}>
      <div className="grid grid-cols-1 gap-8 max-w-[1100px] mx-auto items-start md:grid-cols-[200px_1fr] md:gap-16">
        {/* Left: FAQ label */}
        <h2
          className="text-[48px] md:text-[80px] font-black uppercase md:sticky md:top-24"
          style={{ color: '#ECE4D7' }}
        >
          FAQ
        </h2>

        {/* Right: accordion list */}
        <div className="flex flex-col">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b" style={{ borderColor: '#3A322A' }}>
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex items-center justify-between w-full py-6 text-left gap-4"
              >
                <span className="text-[18px] font-medium" style={{ color: '#ECE4D7' }}>
                  {faq.question}
                </span>
                <ChevronDown
                  className="w-5 h-5 flex-shrink-0 transition-transform duration-300"
                  style={{
                    color: '#B3A692',
                    transform: openIndex === i ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}
                />
              </button>
              {openIndex === i && (
                <div
                  className="pb-6 text-[16px] leading-relaxed"
                  style={{ color: '#B3A692' }}
                >
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
