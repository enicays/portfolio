'use client';

import Link from 'next/link';
import { siteData } from '@/data';
import { 
  Code2, 
  Terminal, 
  Briefcase, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles,
  Layers,
  Cpu,
  ShieldCheck,
  type LucideIcon
} from 'lucide-react';
import GithubIcon from '@/components/GithubIcon';
import { useLanguage } from '@/context/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  const philosophyIcons: LucideIcon[] = [Zap, Layers, Cpu, ShieldCheck];

  return (
    <div className="py-16 sm:py-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. Personal Profile Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          {/* Portrait Column (5 cols) */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] bg-gray-100">
                <img
                  src={siteData.avatar}
                  alt={siteData.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Status Tag Overlay */}
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-6 bg-white/95 backdrop-blur-md px-5 py-3 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 whitespace-nowrap">
                <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
                <div>
                  <div className="text-xs font-bold text-gray-900 leading-none">{t.common.status}</div>
                  <div className="text-[11px] text-emerald-600 font-semibold">{t.common.availability}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Bio Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.about.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-950 tracking-tight leading-tight">
              {t.about.heading}
            </h1>

            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              {t.about.bioParagraph1}
            </p>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              {t.about.bioParagraph2}
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-gray-100">
              {t.stats.map((stat, i) => (
                <div key={i}>
                  <div className="text-2xl sm:text-3xl font-extrabold text-gray-950">{stat.value}</div>
                  <div className="text-xs text-gray-500 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md shadow-blue-600/25 transition-all"
              >
                <span>{t.about.ctaButton}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={siteData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gray-900 hover:bg-gray-800 text-white font-semibold text-sm transition-all"
              >
                <GithubIcon className="w-4 h-4 text-white" />
                <span>GitHub (@enicays)</span>
              </a>
            </div>
          </div>
        </div>

        {/* 2. Technical Stack & Toolkit */}
        <div className="mb-24 p-8 sm:p-12 rounded-3xl bg-gray-50/70 border border-gray-200/70">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold mb-2">
              <Terminal className="w-3.5 h-3.5" />
              <span>{t.about.skillsBadge}</span>
            </div>
            <h2 className="text-3xl font-extrabold text-gray-950 tracking-tight">
              {t.about.skillsTitle}
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              {t.about.skillsSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Frontend */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                <Code2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-gray-950 mb-3">{t.about.frontendTitle}</h3>
              <ul className="space-y-2">
                {siteData.skills.frontend.map((skill, idx) => (
                  <li key={idx} className="flex items-center text-xs sm:text-sm text-gray-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 mr-2 flex-shrink-0" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Backend & Data */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-gray-950 mb-3">{t.about.backendTitle}</h3>
              <ul className="space-y-2">
                {siteData.skills.backend.map((skill, idx) => (
                  <li key={idx} className="flex items-center text-xs sm:text-sm text-gray-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 mr-2 flex-shrink-0" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tools & Deployment */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-gray-950 mb-3">{t.about.toolsTitle}</h3>
              <ul className="space-y-2">
                {siteData.skills.tools.map((skill, idx) => (
                  <li key={idx} className="flex items-center text-xs sm:text-sm text-gray-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mr-2 flex-shrink-0" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 3. My Engineering Philosophy */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.about.philosophyBadge}</span>
            </div>
            <h2 className="text-3xl font-extrabold text-gray-950 tracking-tight">
              {t.about.philosophyTitle}
            </h2>
            <p className="mt-2 text-gray-600 text-sm">
              {t.about.philosophySub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.philosophies.map((item, idx) => {
              const Icon = philosophyIcons[idx] || Sparkles;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-2xl bg-white border border-gray-200/80 hover:border-blue-300 hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-950 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. Experience & Career Milestones */}
        <div className="mb-24 max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-2">
              <Briefcase className="w-3.5 h-3.5" />
              <span>{t.about.timelineBadge}</span>
            </div>
            <h2 className="text-3xl font-extrabold text-gray-950 tracking-tight">
              {t.about.timelineTitle}
            </h2>
            <p className="mt-2 text-gray-600 text-sm">
              {t.about.timelineSub}
            </p>
          </div>

          <div className="space-y-8 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-gray-200">
            {t.experiencesList.map((exp, idx) => (
              <div key={idx} className="relative flex items-start pl-10 group">
                {/* Timeline dot */}
                <div className="absolute left-1.5 top-1.5 w-4 h-4 rounded-full bg-white border-4 border-blue-600"></div>

                <div className="bg-gray-50/70 hover:bg-white p-6 sm:p-7 rounded-2xl border border-gray-200/70 hover:shadow-md transition-all w-full">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-lg font-bold text-gray-950">
                      {exp.role} <span className="text-blue-600 font-semibold">@ {exp.company}</span>
                    </h3>
                    <span className="text-xs font-bold px-3 py-1 bg-white text-gray-600 rounded-full border border-gray-200 shadow-2xs">
                      {exp.year}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Bottom Callout Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-3xl p-10 sm:p-14 text-center">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4">
            {t.about.ctaTitle}
          </h2>
          <p className="text-blue-100 text-sm sm:text-base max-w-xl mx-auto mb-8">
            {t.about.ctaSub}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-full bg-white text-blue-700 font-bold text-sm shadow-md hover:bg-blue-50 transition-all"
            >
              {t.about.ctaButton}
            </Link>
            <Link
              href="/projects"
              className="px-8 py-3.5 rounded-full bg-blue-700 text-white border border-blue-400 font-semibold text-sm hover:bg-blue-800 transition-all"
            >
              {t.common.viewProjects}
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
