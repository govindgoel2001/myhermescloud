'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { MessageCircle, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';

// Inline SVG icons for brand logos removed from lucide-react v1.x
function XTwitterIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.73-8.835L2.014 2.25h6.944l4.265 5.638L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

const navLinks: { label: string; href: string }[] = [
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Features', href: '/#features' },
  { label: 'Comparison', href: '/#comparison' },
  { label: 'Download', href: '/#download' },
];

interface SocialLink {
  label: string;
  href: string;
  icon: ReactNode;
}

const iconClass = 'w-6 h-6 text-[#ECE4D7]';

const socialLinks: SocialLink[] = [
  {
    label: 'Discord',
    href: 'https://discord.gg/2TXafRV69m',
    icon: <MessageCircle className={iconClass} size={24} />,
  },
  {
    label: 'X / Twitter',
    href: 'https://x.com/myhermes_cloud',
    icon: <XTwitterIcon className={iconClass} />,
  },
  {
    label: 'Facebook',
    href: 'https://facebook.com/myhermes.cloud',
    icon: <FacebookIcon className={iconClass} />,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/company/myhermes-cloud',
    icon: <LinkedinIcon className={iconClass} />,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/myhermes-cloud',
    icon: <GithubIcon className={iconClass} />,
  },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-[199] flex items-center"
      style={{ height: '72px', backgroundColor: '#14110D' }}
    >
      <div
        className="w-full flex items-center justify-between px-[82px] py-4"
        style={{ maxWidth: '1276px', margin: '0 auto' }}
      >
        {/* Logo */}
        <Link
          href="/"
          className="font-bold text-[20px] leading-none select-none"
          style={{ color: '#D4A574', fontFamily: 'var(--font-geist-sans)' }}
        >
          myhermes.cloud
        </Link>

        {/* Center nav — hidden on mobile */}
        <nav
          className="hidden md:flex items-center gap-6"
          aria-label="Main navigation"
        >
          {navLinks.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'text-[17px] transition-colors duration-200',
                'text-[#ECE4D7] hover:text-[#D4A574]'
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Right side — hidden on mobile */}
        <div className="hidden md:flex items-center gap-6">
          {/* Run in Cloud button */}
          <a
            href="#cloud"
            className={cn(
              'inline-flex items-center justify-center rounded-full border',
              'text-[15px] font-medium transition-colors duration-200',
              'px-5 py-2 whitespace-nowrap',
              'hover:brightness-110'
            )}
            style={{
              backgroundColor: '#D4A574',
              color: '#14110D',
              borderColor: '#F0C896',
            }}
          >
            Run in Cloud
          </a>

          {/* Social icon links */}
          <div className="flex items-center gap-6">
            {socialLinks.map(({ label, href, icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="opacity-70 hover:opacity-100 transition-opacity duration-200"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Mobile hamburger — shown only on mobile */}
        <button
          className="flex md:hidden items-center justify-center text-[#ECE4D7] hover:text-[#D4A574] transition-colors duration-200"
          aria-label="Open menu"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile nav drawer */}
      {mobileOpen && (
        <div
          className="md:hidden absolute top-[72px] left-0 right-0 flex flex-col gap-4 px-6 py-6 border-t border-[#3A322A]"
          style={{ backgroundColor: '#14110D' }}
        >
          {navLinks.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="text-[17px] text-[#ECE4D7] hover:text-[#D4A574] transition-colors duration-200"
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </Link>
          ))}
          <a
            href="#cloud"
            className="inline-flex items-center justify-center rounded-full border text-[15px] font-medium px-5 py-2 w-fit hover:brightness-110 transition-all duration-200"
            style={{
              backgroundColor: '#D4A574',
              color: '#14110D',
              borderColor: '#F0C896',
            }}
          >
            Run in Cloud
          </a>
        </div>
      )}
    </header>
  );
}
