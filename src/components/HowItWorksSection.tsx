'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

const steps = [
  // Tab 0: On your computer
  [
    { title: 'DOWNLOAD & INSTALL', image: '/images/how-card1-myhermes.svg' },
    { title: 'CONNECT SKILLS & SERVICES', image: '/images/how-card2.webp' },
    { title: 'MEET YOUR 24/7 COWORKER', image: '/images/how-card3-myhermes.svg' },
  ],
  // Tab 1: In the cloud
  [
    { title: 'SIGN IN WITH GOOGLE', image: '/images/how-card1-cloud.webp' },
    { title: 'CONNECT SKILLS & SERVICES', image: '/images/how-card2.webp' },
    { title: 'MEET YOUR 24/7 COWORKER', image: '/images/how-card3-myhermes.svg' },
  ],
] as const;

const tabs = ['On your computer', 'In the cloud'] as const;

export function HowItWorksSection() {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <section
      id="how-it-works"
      className="text-center"
      style={{ background: '#D4A574', padding: '80px 82px' }}
    >
      <h2
        className="font-black uppercase"
        style={{ fontSize: '64px', fontWeight: 800, color: '#14110D', marginBottom: '12px' }}
      >
        HOW IT WORKS
      </h2>
      <p
        className="mb-10"
        style={{ fontSize: '20px', color: 'rgba(20,17,13,0.7)', marginBottom: '40px' }}
      >
        From zero to ready — fast
      </p>

      {/* Tab pills */}
      <div
        className="inline-flex rounded-full p-1 gap-1 mb-12"
        style={{ background: 'rgba(20,17,13,0.15)', marginBottom: '48px' }}
      >
        {tabs.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            className={cn(
              'px-7 py-3 rounded-full font-medium text-[16px] transition-all cursor-pointer flex items-center gap-2'
            )}
            style={
              activeTab === i
                ? { background: '#14110D', color: '#D4A574' }
                : { background: 'transparent', color: 'rgba(20,17,13,0.8)' }
            }
          >
            {tab}
            {i === 0 && (
              <span
                className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                style={{ background: 'rgba(20,17,13,0.2)', color: 'rgba(20,17,13,0.6)' }}
              >
                Soon
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Steps grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {steps[activeTab].map((step, i) => (
          <div
            key={step.title}
            className="rounded-2xl overflow-hidden flex flex-col items-center pb-6"
            style={{ background: 'oklch(0.14 0.012 65)' }}
          >
            <img
              src={step.image}
              alt={step.title}
              className="w-full object-cover"
              style={{ aspectRatio: '4/3' }}
            />
            <div className="px-4 pt-5 flex flex-col items-center gap-4 w-full">
              <h3
                className="font-black text-[20px] uppercase text-center"
                style={{ color: '#ECE4D7' }}
              >
                {step.title}
              </h3>
              <div className="flex items-center w-full px-4">
                {i > 0 && (
                  <div
                    className="flex-1 h-px"
                    style={{ background: 'rgba(212,165,116,0.3)' }}
                  />
                )}
                <div
                  className="w-8 h-8 rounded-full border flex items-center justify-center text-[13px] font-bold mx-2"
                  style={{ borderColor: '#D4A574', color: '#D4A574' }}
                >
                  {i + 1}
                </div>
                {i < 2 && (
                  <div
                    className="flex-1 h-px"
                    style={{ background: 'rgba(212,165,116,0.3)' }}
                  />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA button */}
      {activeTab === 0 ? (
        <span
          className="inline-block font-semibold cursor-default"
          style={{
            background: 'rgba(20,17,13,0.15)',
            color: 'rgba(20,17,13,0.5)',
            border: '1px solid rgba(20,17,13,0.2)',
            padding: '16px 40px',
            borderRadius: '9999px',
            fontSize: '20px',
          }}
        >
          App Coming Soon
        </span>
      ) : (
        <a
          href="#cloud"
          className="inline-block font-semibold transition-opacity hover:opacity-90"
          style={{
            background: '#14110D',
            color: '#D4A574',
            border: '1px solid #D4A574',
            padding: '16px 40px',
            borderRadius: '9999px',
            fontSize: '20px',
          }}
        >
          Run in Cloud
        </a>
      )}
    </section>
  );
}
