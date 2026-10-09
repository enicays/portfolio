'use client';

import Link from 'next/link';
import { siteData } from '@/data';
import { 
  Check, 
  ArrowRight, 
  HelpCircle, 
  Sparkles, 
  Code2, 
  Palette, 
  ShoppingBag, 
  TrendingUp, 
  ShieldCheck, 
  Zap,
  type LucideIcon
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Services() {
  const { t } = useLanguage();

  const iconMap: Record<string, LucideIcon> = {
    Code2,
    Palette,
    ShoppingBag,
    TrendingUp,
    ShieldCheck,
    Sparkles,
  };

  return (
    <div className="py-16 sm:py-24 bg-white">
      {/* 1. Header Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-4">
            <Zap className="w-3.5 h-3.5" />
            <span>{t.services.badge}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-950 tracking-tight">
            {t.services.heading}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-600">
            {t.services.sub}
          </p>
        </div>

        {/* 2. Detailed Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.servicesList.map((service, idx) => {
            const origService = siteData.services[idx] || siteData.services[0];
            const Icon = iconMap[origService.iconName] || Sparkles;
            return (
              <div
                key={service.id}
                className="bg-white rounded-3xl p-8 border border-gray-200/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-bold bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-100">
                      {service.timeframe}
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-gray-950 mb-3">
                    {service.title}
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="mb-6 pt-4 border-t border-gray-100">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                      {t.services.whatsIncluded}
                    </p>
                    <ul className="space-y-2.5">
                      {service.deliverables.map((item, dIdx) => (
                        <li key={dIdx} className="flex items-start text-xs font-medium text-gray-700">
                          <Check className="w-4 h-4 text-emerald-500 mr-2.5 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold block">{t.services.investment}</span>
                    <span className="text-lg font-extrabold text-gray-950">{service.startingPrice}</span>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-colors"
                  >
                    <span>{t.services.inquireBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3. Pricing Packages */}
        <div className="mt-32">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-2">
              {t.services.pricingBadge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight">
              {t.services.pricingTitle}
            </h2>
            <p className="mt-3 text-gray-600 text-base">
              {t.services.pricingSub}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {t.pricingPlans.map((plan, i) => (
              <div
                key={i}
                className={`rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 relative ${
                  plan.popular
                    ? 'bg-gray-950 text-white shadow-2xl ring-2 ring-blue-500 scale-105 z-10'
                    : 'bg-white border border-gray-200/80 text-gray-900 shadow-sm'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-blue-600 text-white text-xs font-bold tracking-wide uppercase shadow-md">
                    {plan.badge}
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold">{plan.name}</h3>
                    {!plan.popular && (
                      <span className="text-xs font-semibold px-3 py-1 bg-gray-100 text-gray-600 rounded-full">
                        {plan.badge}
                      </span>
                    )}
                  </div>
                  <p className={`text-xs sm:text-sm mb-6 ${plan.popular ? 'text-gray-400' : 'text-gray-500'}`}>
                    {plan.description}
                  </p>
                  <div className="mb-8">
                    <span className="text-4xl sm:text-5xl font-black">{plan.price}</span>
                  </div>

                  <div className="space-y-3 mb-8">
                    <p className={`text-xs font-bold uppercase tracking-wider ${plan.popular ? 'text-gray-300' : 'text-gray-400'}`}>
                      {t.services.whatsIncluded}
                    </p>
                    <ul className="space-y-3">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start text-xs sm:text-sm">
                          <Check className={`w-4 h-4 mr-2.5 flex-shrink-0 mt-0.5 ${plan.popular ? 'text-blue-400' : 'text-blue-600'}`} />
                          <span className={plan.popular ? 'text-gray-200' : 'text-gray-700'}>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <Link
                    href="/contact"
                    className={`w-full py-4 rounded-full font-bold text-sm text-center inline-block transition-all shadow-md ${
                      plan.popular
                        ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/30'
                        : 'bg-gray-900 hover:bg-gray-800 text-white'
                    }`}
                  >
                    {plan.ctaText}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Frequently Asked Questions (FAQ) */}
        <div className="mt-32 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-extrabold text-gray-950 tracking-tight">
              {t.services.faqTitle}
            </h2>
            <p className="mt-2 text-gray-600 text-sm">
              {t.services.faqSub}
            </p>
          </div>

          <div className="space-y-4">
            {t.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-gray-50/70 border border-gray-200/70 rounded-2xl p-6 sm:p-7 hover:border-blue-200 transition-colors"
              >
                <h3 className="text-base sm:text-lg font-bold text-gray-950 mb-2">
                  {faq.q}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
