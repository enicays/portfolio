'use client';

import Link from 'next/link';
import { siteData } from '@/data';
import { Sparkles, Mail, MapPin, ArrowRight, ShieldCheck } from 'lucide-react';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-950 text-gray-300 border-t border-gray-800">
      {/* Top Banner Callout */}
      <div className="border-b border-gray-800/80 bg-gray-900/40 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-purple-900/20 border border-blue-500/20 rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 backdrop-blur-xs">
            <div className="max-w-xl text-center md:text-left">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-400/20 mb-3">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                {t.common.availability}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {t.home.ctaHeading}
              </h3>
              <p className="mt-2 text-gray-400 text-sm sm:text-base">
                {t.home.ctaSub}
              </p>
            </div>
            <div className="flex-shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-base shadow-lg shadow-blue-600/30 transition-all transform hover:-translate-y-0.5"
              >
                <span>{t.home.ctaFormBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-bold text-white tracking-tight block">
                  {siteData.name}
                </span>
                <span className="text-xs text-blue-400 font-medium">
                  {t.common.developerTitle}
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              {t.home.heroTagline}
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-gray-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{t.common.hostingerBadge}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {t.common.navigation}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">{t.nav.home}</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">{t.nav.about}</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">{t.nav.services}</Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">{t.nav.projects}</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">{t.nav.contact}</Link>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {t.common.capabilities}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {t.servicesList.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link href="/services" className="hover:text-white transition-colors">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {t.common.directContact}
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                <span>{t.common.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <a
                  href={`mailto:${siteData.email}`}
                  className="hover:text-white transition-colors"
                >
                  {siteData.email}
                </a>
              </li>
              <li className="pt-2">
                <div className="text-xs text-emerald-400 font-medium">
                  {t.common.repliesWithin}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Language Switcher */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} {siteData.name}. {t.common.allRightsReserved}</p>
          <div className="flex items-center gap-4">
            <LanguageSwitcher variant="footer" />
            <a
              href={siteData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              GitHub (@enicays)
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
