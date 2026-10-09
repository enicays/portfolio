'use client';

import { siteData } from '@/data';
import { 
  Mail, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Send, 
  Sparkles, 
  CheckCircle2 
} from 'lucide-react';
import GithubIcon from '@/components/GithubIcon';
import { useLanguage } from '@/context/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();

  return (
    <div className="py-16 sm:py-24 bg-gray-50/60 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>{t.contact.badge}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-950 tracking-tight">
            {t.contact.heading}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-600">
            {t.contact.sub}
          </p>
        </div>

        {/* 2. Main Grid: Left Details & Right Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Channels & Maps (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            {/* Quick Contact Cards */}
            <div className="bg-white rounded-3xl p-8 border border-gray-200/80 shadow-xs space-y-6">
              <h2 className="text-xl font-bold text-gray-950">
                {t.contact.directChannels}
              </h2>

              <div className="space-y-4">
                {/* Direct Email */}
                <a
                  href={`mailto:${siteData.email}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-blue-50 border border-blue-200/60 hover:bg-blue-100/60 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm shadow-blue-500/20 group-hover:scale-105 transition-transform">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-blue-800 uppercase tracking-wide">
                      {t.contact.primaryInquiries}
                    </div>
                    <div className="text-sm font-semibold text-gray-950">
                      {siteData.email}
                    </div>
                    <div className="text-xs text-blue-600 font-medium">
                      {t.contact.replies24h}
                    </div>
                  </div>
                </a>

                {/* GitHub Profile */}
                <a
                  href={siteData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-200/60 hover:bg-gray-100/60 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gray-900 text-white flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    <GithubIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                      {t.contact.reposLabel}
                    </div>
                    <div className="text-sm font-semibold text-gray-950">
                      github.com/enicays
                    </div>
                    <div className="text-xs text-gray-500">
                      {t.contact.reposSub}
                    </div>
                  </div>
                </a>
              </div>

              {/* Office Location & Hours */}
              <div className="pt-6 border-t border-gray-100 space-y-3 text-xs text-gray-600">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>{t.common.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span>{t.common.workingHours}</span>
                </div>
                <div className="flex items-center gap-2.5 text-emerald-600 font-medium">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span>{t.common.availability}</span>
                </div>
              </div>
            </div>

            {/* Interactive Google Map Embed pointing to Boumerdes */}
            <div className="bg-white rounded-3xl p-3 border border-gray-200/80 shadow-xs overflow-hidden">
              <div className="w-full h-72 rounded-2xl overflow-hidden relative">
                <iframe
                  src="https://maps.google.com/maps?q=Boumerdes,%20Algeria&t=&z=12&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Boumerdes Algeria Map"
                ></iframe>
              </div>
              <div className="p-3 text-center">
                <a
                  href="https://maps.google.com/?q=Boumerdes,+Algeria"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-blue-600 hover:text-blue-800"
                >
                  Google Maps ({t.common.address}) &rarr;
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Comprehensive Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-12 border border-gray-200/80 shadow-sm">
            <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              <span>{t.contact.formTitle}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950 mb-2">
              {t.contact.heading}
            </h2>
            <p className="text-sm text-gray-600 mb-8">
              {t.contact.formSub}
            </p>

            <form
              action="https://formspree.io/f/YOUR_FORM_ID"
              method="POST"
              className="space-y-6"
            >
              {/* Name & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-gray-800 uppercase tracking-wide mb-2">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder={t.contact.namePlaceholder}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-gray-800 uppercase tracking-wide mb-2">
                    {t.contact.emailLabel}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder={t.contact.emailPlaceholder}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Service Required Dropdown */}
              <div>
                <label htmlFor="service" className="block text-xs font-bold text-gray-800 uppercase tracking-wide mb-2">
                  {t.contact.projectTypeLabel}
                </label>
                <select
                  id="service"
                  name="service"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                >
                  {t.contact.projectTypes.map((type, i) => (
                    <option key={i} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Budget Range Radio Buttons */}
              <div>
                <label className="block text-xs font-bold text-gray-800 uppercase tracking-wide mb-3">
                  {t.contact.budgetLabel}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {["<$500", "$500 - $1,000", "$1,000 - $2,500", "$2,500+"].map((range, idx) => (
                    <label
                      key={idx}
                      className="flex items-center justify-center p-3 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700 cursor-pointer hover:border-blue-600 hover:bg-blue-50/40 has-checked:border-blue-600 has-checked:bg-blue-50 has-checked:text-blue-700 transition-all text-center"
                    >
                      <input
                        type="radio"
                        name="budget"
                        value={range}
                        defaultChecked={idx === 1}
                        className="sr-only"
                      />
                      <span>{range}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Message / Project Scope */}
              <div>
                <label htmlFor="message" className="block text-xs font-bold text-gray-800 uppercase tracking-wide mb-2">
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder={t.contact.messagePlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-4 px-8 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-base shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/35 transition-all transform hover:-translate-y-0.5"
                >
                  <span>{t.contact.submitBtn}</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>

              {/* Security & Direct Privacy Note */}
              <div className="flex items-center justify-center gap-2 text-xs text-gray-500 pt-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Direct delivery to {siteData.email}</span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
