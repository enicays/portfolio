'use client';

import Link from 'next/link';
import { siteData } from '@/data';
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Star, 
  ArrowUpRight, 
  Code2, 
  Palette, 
  ShoppingBag, 
  TrendingUp, 
  ShieldCheck, 
  Mail,
  MapPin,
  Terminal,
  type LucideIcon
} from 'lucide-react';
import GithubIcon from '@/components/GithubIcon';
import { useLanguage } from '@/context/LanguageContext';

export default function Home() {
  const { t } = useLanguage();

  const iconMap: Record<string, LucideIcon> = {
    Code2,
    Palette,
    ShoppingBag,
    TrendingUp,
    ShieldCheck,
    Sparkles,
  };

  const techStackList = [
    { name: "Next.js (App Router)", tag: "Framework" },
    { name: "React 18", tag: "UI Library" },
    { name: "TypeScript", tag: "Type Safety" },
    { name: "Tailwind CSS", tag: "Styling" },
    { name: "Node.js & Express", tag: "Backend APIs" },
    { name: "MongoDB & Postgres", tag: "Databases" },
    { name: "Git & GitHub", tag: "Version Control" },
  ];

  return (
    <div className="overflow-hidden bg-white text-gray-900">
      {/* 1. PERSONAL DEVELOPER HERO SECTION */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 bg-gradient-to-b from-blue-50/60 via-white to-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column (7 cols) */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Badges Row */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold shadow-xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>{t.common.availability}</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gray-100 border border-gray-200 text-gray-700 text-xs font-medium">
                  <MapPin className="w-3.5 h-3.5 text-blue-600" />
                  <span>{t.common.address}</span>
                </div>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-950 tracking-tight leading-[1.15]">
                {t.home.heroGreeting} <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 bg-clip-text text-transparent">{siteData.name}</span>
                <span className="block text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mt-2">
                  {t.home.heroSubtitle}
                </span>
              </h1>

              {/* Sub-copy */}
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {t.home.heroTagline}
              </p>

              {/* Primary Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/projects"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/35 transition-all transform hover:-translate-y-0.5"
                >
                  <span>{t.home.exploreProjectsBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-gray-50 text-gray-800 font-semibold text-base border border-gray-200 shadow-xs hover:border-gray-300 transition-all"
                >
                  <span>{t.home.hireMeBtn}</span>
                </Link>
                <a
                  href={siteData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full bg-gray-900 hover:bg-gray-800 text-white font-semibold text-base shadow-xs transition-all"
                >
                  <GithubIcon className="w-5 h-5 text-white" />
                  <span>@enicays</span>
                </a>
              </div>

              {/* Key Highlights */}
              <div className="pt-6 border-t border-gray-100 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-gray-500 font-medium">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  2-3+ Years Experience
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Direct 1-on-1 Communication
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Hostinger-Ready Static Export
                </span>
              </div>
            </div>

            {/* Right Developer Avatar Card Column (5 cols) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm sm:max-w-md">
                {/* Glow Backdrop */}
                <div className="absolute -inset-2 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-3xl blur-xl opacity-20"></div>

                {/* Profile Card */}
                <div className="relative bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-xl space-y-6">
                  <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-gray-100 border-2 border-gray-100 shadow-inner">
                    <img
                      src={siteData.avatar}
                      alt={siteData.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-xl font-bold text-gray-950">{siteData.name}</h3>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700">
                        Full-Stack
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">
                      {t.common.address}
                    </p>
                  </div>

                  {/* Contact Summary Box */}
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-200/60 space-y-2 text-xs">
                    <div className="flex items-center justify-between text-gray-600">
                      <span>Primary Email:</span>
                      <a href={`mailto:${siteData.email}`} className="font-semibold text-blue-600 hover:underline">
                        {siteData.email}
                      </a>
                    </div>
                    <div className="flex items-center justify-between text-gray-600">
                      <span>GitHub:</span>
                      <a href={siteData.socials.github} target="_blank" rel="noopener noreferrer" className="font-semibold text-gray-900 hover:underline">
                        github.com/enicays
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Stats Ribbon */}
          <div className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {t.stats.map((stat, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs text-center hover:shadow-md transition-shadow"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-gray-800 mt-1">
                  {stat.label}
                </div>
                <div className="text-xs text-blue-600 font-medium mt-0.5">
                  {stat.change}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. CORE TECH STACK BAND */}
      <section className="py-12 bg-gray-50/70 border-b border-gray-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">
            {t.home.techStackHeading}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-4xl mx-auto">
            {techStackList.map((tech, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-gray-200/80 shadow-2xs hover:border-blue-400 hover:shadow-xs transition-all"
              >
                <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                <span className="text-xs sm:text-sm font-bold text-gray-800">{tech.name}</span>
                <span className="text-[10px] text-gray-400 font-medium bg-gray-100 px-2 py-0.5 rounded-md ml-1">
                  {tech.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED PORTFOLIO PROJECTS */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-2">
                {t.home.projectsBadge}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight">
                {t.home.projectsHeading}
              </h2>
              <p className="mt-3 text-gray-600 max-w-xl text-base">
                {t.home.projectsSub}
              </p>
            </div>
            <div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-800 transition-colors group text-sm"
              >
                <span>{t.home.projectsViewAll}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.projectsList.slice(0, 3).map((project, idx) => {
              const origProject = siteData.projects[idx] || siteData.projects[0];
              return (
                <div
                  key={project.id}
                  className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Image Wrap */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                    <img
                      src={origProject.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-gray-800 shadow-sm">
                      {project.category}
                    </div>
                    <div className="absolute bottom-4 right-4 bg-gray-950/85 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-emerald-400 border border-emerald-500/20">
                      {project.metrics}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs text-gray-400 font-medium mb-2">
                        <span>{project.client}</span>
                        <span>{project.year}</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-950 group-hover:text-blue-600 transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm text-gray-600 line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 2).map((tag, i) => (
                          <span key={i} className="text-[11px] font-medium bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <a
                        href={origProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. ABOUT YACINE SUMMARY SPOTLIGHT */}
      <section className="py-20 bg-gray-50/70 border-y border-gray-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-14 border border-gray-200/80 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 text-center">
              <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl overflow-hidden mx-auto shadow-lg border-4 border-white mb-4">
                <img
                  src={siteData.avatar}
                  alt={siteData.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-950">{siteData.name}</h3>
              <p className="text-xs font-semibold text-blue-600 mb-1">{t.common.developerTitle}</p>
              <p className="text-xs text-gray-500">{t.common.address}</p>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">
                <Terminal className="w-3.5 h-3.5" />
                <span>{t.home.meetBadge}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight">
                {t.home.meetHeading}
              </h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {t.home.meetBio1}
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                {t.home.meetBio2}
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-md transition-all"
                >
                  <span>{t.home.meetStoryBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold text-xs transition-all"
                >
                  <span>{t.common.getInTouch}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SERVICES & CAPABILITIES */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-2">
              {t.home.servicesBadge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight">
              {t.home.servicesHeading}
            </h2>
            <p className="mt-3 text-gray-600 text-base">
              {t.home.servicesSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.servicesList.map((service, idx) => {
              const origService = siteData.services[idx] || siteData.services[0];
              const IconComponent = iconMap[origService.iconName] || Sparkles;
              return (
                <div
                  key={service.id}
                  className="bg-white rounded-2xl p-8 border border-gray-200/80 shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-950 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-6">
                      {service.shortDesc}
                    </p>
                    <ul className="space-y-2.5 mb-6">
                      {service.deliverables.slice(0, 3).map((item, dIdx) => (
                        <li key={dIdx} className="flex items-start text-xs font-medium text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <span className="block text-[11px] font-medium text-gray-400 uppercase">{t.services.investment}</span>
                      <span className="text-xs font-semibold text-gray-800">{service.startingPrice}</span>
                    </div>
                    <Link
                      href="/services"
                      className="text-xs font-semibold text-blue-600 hover:text-blue-800 inline-flex items-center gap-1"
                    >
                      <span>{t.common.inquire}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. HOW I WORK (4-Step Process) */}
      <section className="py-20 lg:py-28 bg-gray-50/70 border-t border-gray-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-2">
              {t.home.workflowBadge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight">
              {t.home.workflowHeading}
            </h2>
            <p className="mt-3 text-gray-600 text-base">
              {t.home.workflowSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {t.processSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs relative group hover:border-blue-300 transition-colors"
              >
                <div className="text-4xl font-black text-blue-600/20 group-hover:text-blue-600/40 transition-colors mb-3">
                  {step.step}
                </div>
                <h3 className="text-lg font-bold text-gray-950 mb-2">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CLIENT REVIEWS */}
      <section className="py-20 lg:py-28 bg-gray-950 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-wider block mb-2">
              {t.home.testimonialsBadge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {t.home.testimonialsHeading}
            </h2>
            <p className="mt-3 text-gray-400 text-sm sm:text-base">
              {t.home.testimonialsSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-gray-900/80 border border-gray-800 rounded-2xl p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 text-amber-400 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <blockquote className="text-sm sm:text-base text-gray-300 leading-relaxed italic mb-8">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="flex items-center gap-4 pt-6 border-t border-gray-800">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    className="w-12 h-12 rounded-full object-cover border-2 border-blue-500/40"
                  />
                  <div>
                    <h4 className="font-bold text-white text-sm">
                      {testimonial.author}
                    </h4>
                    <p className="text-xs text-gray-400">
                      {testimonial.role}, <span className="text-blue-400">{testimonial.company}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. BOTTOM CALL TO ACTION */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            {t.home.ctaHeading}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-blue-100 max-w-2xl mx-auto">
            {t.home.ctaSub}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-blue-700 font-bold text-base shadow-lg hover:bg-blue-50 transition-all"
            >
              {t.home.ctaFormBtn}
            </Link>
            <a
              href={`mailto:${siteData.email}`}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-blue-700/60 hover:bg-blue-700 text-white font-semibold text-base border border-blue-400/40 transition-all flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>{t.home.ctaEmailBtn}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
