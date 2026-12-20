'use client';

import { useMemo } from 'react';
import type { ProjectCategory } from '../../../lib/data/caseStudies';
import { caseStudies } from '../../../lib/data/caseStudies';

interface ProjectsFilterSectionProps {
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
}

const categories: ProjectCategory[] = [
  'Todos',
  'Rust',
  'Servidores',
  'Migraciones',
  'Optimización',
  'Infraestructura',
];

export function ProjectsFilterSection({
  activeCategory,
  onSelectCategory,
}: ProjectsFilterSectionProps) {
  const counts = useMemo(() => {
    const map: Record<string, number> = { Todos: caseStudies.length };
    for (const study of caseStudies) {
      for (const cat of study.categories) {
        map[cat] = (map[cat] || 0) + 1;
      }
    }
    return map;
  }, []);

  return (
    <section className="py-6 border-b border-white/10 bg-[#050505]/95 backdrop-blur-sm sticky top-14 z-40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-wider border transition-all duration-300 cursor-pointer ${
                  activeCategory === category
                    ? 'bg-brand text-black border-brand font-bold'
                    : 'bg-transparent text-zinc-400 border-white/10 hover:border-white/30 hover:text-white'
                }`}
              >
                {category} <span className="opacity-60 ml-1">({counts[category] ?? 0})</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
