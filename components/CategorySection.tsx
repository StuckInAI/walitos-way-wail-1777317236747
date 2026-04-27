'use client';

import { Category } from '@/data/categories';
import ItemCard from '@/components/ItemCard';

interface CategorySectionProps {
  category: Category;
}

export default function CategorySection({ category }: CategorySectionProps) {
  return (
    <div className="mb-24">
      {/* Section header */}
      <div className="flex items-center gap-4 mb-10">
        <div
          className="w-1 h-12 rounded-full"
          style={{ backgroundColor: category.color }}
        />
        <div>
          <p className="text-brand-muted text-xs uppercase tracking-[0.25em] mb-1">
            Walito&apos;s picks
          </p>
          <h2
            className="text-4xl md:text-5xl font-black text-brand-white tracking-tight"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            {category.emoji} {category.label}
          </h2>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {category.items.map((item, i) => (
          <ItemCard key={item.name} item={item} index={i} color={category.color} />
        ))}
      </div>
    </div>
  );
}
