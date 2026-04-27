'use client';

import { useState } from 'react';
import Hero from '@/components/Hero';
import Nav from '@/components/Nav';
import CategorySection from '@/components/CategorySection';
import Footer from '@/components/Footer';
import { categories } from '@/data/categories';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filtered =
    activeCategory === 'all'
      ? categories
      : categories.filter((c) => c.id === activeCategory);

  return (
    <main className="min-h-screen bg-brand-black">
      <Nav activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      <Hero />
      <section id="lists" className="px-6 md:px-12 lg:px-24 py-20 max-w-screen-2xl mx-auto">
        {filtered.map((cat) => (
          <CategorySection key={cat.id} category={cat} />
        ))}
      </section>
      <Footer />
    </main>
  );
}
