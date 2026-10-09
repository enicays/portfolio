'use client';

import { siteData } from '@/data';
import { Mail } from 'lucide-react';
import GithubIcon from '@/components/GithubIcon';
import { useLanguage } from '@/context/LanguageContext';

export default function FloatingButtons() {
  const { t } = useLanguage();

  return (
    <aside aria-label="Quick contact" className="fixed bottom-6 right-5 sm:right-6 flex flex-col items-end space-y-3 z-50 pointer-events-none">
      {/* GitHub Quick Button */}
      <div className="relative group flex items-center pointer-events-auto">
        <span className="hidden sm:inline-block mr-3 px-3 py-1.5 rounded-lg bg-gray-900/90 text-white text-xs font-medium shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
          {t.common.quickGithub}
        </span>
        <a
          href={siteData.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-gray-900 text-white flex items-center justify-center shadow-lg shadow-gray-900/30 hover:bg-gray-800 hover:scale-110 active:scale-95 transition-all duration-200"
          aria-label={t.common.quickGithub}
        >
          <GithubIcon className="w-5 h-5" />
        </a>
      </div>

      {/* Direct Email Button */}
      <div className="relative group flex items-center pointer-events-auto">
        <span className="hidden sm:inline-block mr-3 px-3 py-1.5 rounded-lg bg-gray-900/90 text-white text-xs font-medium shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
          {t.common.quickEmail}
        </span>
        <a
          href={`mailto:${siteData.email}`}
          className="relative w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/30 hover:bg-blue-700 hover:scale-110 active:scale-95 transition-all duration-200"
          aria-label={t.common.quickEmail}
        >
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-blue-300 rounded-full animate-ping opacity-75"></span>
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-blue-400 rounded-full border-2 border-white"></span>
          <Mail className="w-6 h-6 sm:w-7 sm:h-7" />
        </a>
      </div>
    </aside>
  );
}
