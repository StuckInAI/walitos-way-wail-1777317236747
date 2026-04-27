'use client';

import { useState } from 'react';
import { categories } from '@/data/categories';

interface NavProps {
  activeCategory: string;
  onCategoryChange: (id: string) => void;
}

export default function Nav({ activeCategory, onCategoryChange }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const allTabs = [{ id: 'all', label: 'All', emoji: '✦' }, ...categories];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-black/90 backdrop-blur-md border-b border-brand-border">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-24 flex items-center justify-between h-16">
        <span
          className="text-brand-white font-bold text-lg tracking-tight"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          Walito&apos;s Way
        </span>

        {/* Desktop tabs */}
        <div className="hidden md:flex items-center gap-1">
          {allTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                onCategoryChange(tab.id);
                const el = document.getElementById('lists');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                activeCategory === tab.id
                  ? 'bg-brand-accent text-brand-black'
                  : 'text-brand-muted hover:text-brand-white hover:bg-brand-card'
              }`}
            >
              {tab.emoji} {tab.label}
            </button>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-brand-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-6 h-px bg-brand-white mb-1.5" />
          <div className="w-6 h-px bg-brand-white mb-1.5" />
          <div className="w-6 h-px bg-brand-white" />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-brand-card border-t border-brand-border px-6 py-4 flex flex-col gap-2">
          {allTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                onCategoryChange(tab.id);
                setMenuOpen(false);
                const el = document.getElementById('lists');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`text-left px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                activeCategory === tab.id
                  ? 'bg-brand-accent text-brand-black'
                  : 'text-brand-muted hover:text-brand-white'
              }`}
            >
              {tab.emoji} {tab.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
