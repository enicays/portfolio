'use client';

import { useState } from 'react';
import Link from 'next/link';
import { siteData } from '@/data';
import { ExternalLink, Sparkles, ArrowRight, Layers } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Projects() {
  const { t, language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categoryFilters = [
    { key: 'All', label: t.projects.allFilter },
    { key: 'Full-Stack App', label: language === 'ar' ? 'تطبيقات متكاملة' : language === 'fr' ? 'Apps Full-Stack' : 'Full-Stack App' },
    { key: 'Web Development', label: language === 'ar' ? 'تطوير مواقع الويب' : language === 'fr' ? 'Développement Web' : 'Web Development' },
    { key: 'E-Commerce', label: language === 'ar' ? 'متاجر إلكترونية' : language === 'fr' ? 'E-Commerce' : 'E-Commerce' },
    { key: 'UI/UX Design', label: language === 'ar' ? 'تصميم واجهات' : language === 'fr' ? 'Design UI/UX' : 'UI/UX Design' },
  ];

  const filteredItems = siteData.projects
    .map((p, idx) => ({ ...p, originalIndex: idx }))
    .filter(p => activeCategory === 'All' || p.category === activeCategory);

  return (
    <div className="py-16 sm:py-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>{t.projects.badge}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-950 tracking-tight">
            {t.projects.heading}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-600">
            {t.projects.sub}
          </p>

          {/* Interactive Category Filter Pills */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {categoryFilters.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeCategory === cat.key
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200/80 hover:text-gray-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => {
            const loc = t.projectsList[item.originalIndex] || item;
            return (
              <div
                key={item.id}
                className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5"
              >
                {/* Media banner */}
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={loc.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-gray-800 shadow-sm">
                    {loc.category || item.category}
                  </div>
                  <div className="absolute bottom-4 right-4 bg-gray-950/85 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-emerald-400 border border-emerald-500/20">
                    {loc.metrics || item.metrics}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-gray-400 font-medium mb-2">
                      <span className="font-semibold text-gray-500">{item.client}</span>
                      <span>{item.year}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-950 group-hover:text-blue-600 transition-colors">
                      {loc.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600 line-clamp-3 leading-relaxed">
                      {loc.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-gray-100">
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {item.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-medium bg-gray-50 text-gray-600 border border-gray-200/60 px-2 py-0.5 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <a
                        href={item.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 group/link"
                      >
                        <span>GitHub</span>
                        <ExternalLink className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
                      </a>
                      <Link
                        href="/contact"
                        className="text-xs font-medium text-gray-400 hover:text-gray-700"
                      >
                        {t.common.inquire} &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-20 p-10 bg-gradient-to-r from-blue-50 to-indigo-50/40 rounded-3xl border border-blue-100 text-center max-w-4xl mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center mx-auto mb-4 shadow-md shadow-blue-500/20">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-gray-950">
            {t.projects.ctaTitle}
          </h3>
          <p className="mt-2 text-gray-600 text-sm max-w-xl mx-auto">
            {t.projects.ctaSub}
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md transition-all"
            >
              <span>{t.projects.ctaBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
