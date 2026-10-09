'use client';

import { useLanguage } from '@/context/LanguageContext';
import { Language } from '@/translations/translations';
import { Globe } from 'lucide-react';

interface LanguageSwitcherProps {
  className?: string;
  variant?: 'pill' | 'compact' | 'footer';
}

export default function LanguageSwitcher({ className = '', variant = 'pill' }: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();

  const options: Array<{ code: Language; label: string; short: string }> = [
    { code: 'en', label: 'English', short: 'EN' },
    { code: 'fr', label: 'Français', short: 'FR' },
    { code: 'ar', label: 'العربية', short: 'AR' },
  ];

  if (variant === 'footer') {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <Globe className="w-4 h-4 text-gray-400 flex-shrink-0" />
        <div className="flex items-center bg-gray-900 border border-gray-800 rounded-lg p-0.5">
          {options.map((opt) => (
            <button
              key={opt.code}
              onClick={() => setLanguage(opt.code)}
              className={`px-2.5 py-1 text-xs rounded-md font-medium transition-all ${
                language === opt.code
                  ? 'bg-blue-600 text-white font-bold shadow-xs'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/60'
              }`}
              title={opt.label}
              aria-label={`Switch language to ${opt.label}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center bg-gray-100/90 p-1 rounded-full border border-gray-200/80 shadow-xs ${className}`}>
      <span className="pl-1.5 pr-1 text-gray-400">
        <Globe className="w-3.5 h-3.5" />
      </span>
      {options.map((opt) => {
        const isActive = language === opt.code;
        return (
          <button
            key={opt.code}
            onClick={() => setLanguage(opt.code)}
            className={`px-2.5 py-1 text-xs rounded-full font-semibold transition-all duration-200 ${
              isActive
                ? 'bg-blue-600 text-white shadow-xs scale-102'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/70'
            }`}
            title={opt.label}
            aria-label={`Switch language to ${opt.label}`}
          >
            {opt.short}
          </button>
        );
      })}
    </div>
  );
}
