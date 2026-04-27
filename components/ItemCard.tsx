'use client';

import { useState } from 'react';
import { Item } from '@/data/categories';

interface ItemCardProps {
  item: Item;
  index: number;
  color: string;
}

export default function ItemCard({ item, index, color }: ItemCardProps) {
  const [hovered, setHovered] = useState(false);

  const content = (
    <div
      className="relative group h-full p-6 rounded-2xl border border-brand-border bg-brand-card overflow-hidden cursor-default transition-all duration-300"
      style={{
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered ? `0 20px 40px ${color}22` : 'none',
        borderColor: hovered ? color + '55' : undefined,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Number watermark */}
      <div
        className="absolute top-4 right-5 text-7xl font-black opacity-5 select-none"
        style={{ fontFamily: 'Space Grotesk, sans-serif', color: color }}
      >
        {String(index + 1).padStart(2, '0')}
      </div>

      {/* Tag */}
      <span
        className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-4"
        style={{
          backgroundColor: color + '1a',
          color: color,
        }}
      >
        {item.tag}
      </span>

      {/* Name */}
      <h3
        className="text-brand-white text-lg font-bold mb-2 leading-snug"
        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
      >
        {item.name}
      </h3>

      {/* Description */}
      <p className="text-brand-muted text-sm leading-relaxed">{item.description}</p>

      {/* Link arrow */}
      {item.link && (
        <div
          className="mt-4 flex items-center gap-1 text-xs font-semibold transition-all duration-200"
          style={{ color: color }}
        >
          <span>Visit</span>
          <span
            className="transition-transform duration-200"
            style={{ transform: hovered ? 'translateX(4px)' : 'translateX(0)' }}
          >
            →
          </span>
        </div>
      )}

      {/* Hover glow top border */}
      <div
        className="absolute top-0 left-0 right-0 h-px transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          opacity: hovered ? 1 : 0,
        }}
      />
    </div>
  );

  if (item.link) {
    return (
      <a
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full"
        style={{ textDecoration: 'none' }}
      >
        {content}
      </a>
    );
  }

  return <div className="h-full">{content}</div>;
}
