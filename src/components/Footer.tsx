import Link from 'next/link';
import { siteData } from '@/data';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} {siteData.name}. All rights reserved.
          </p>
        </div>
        <div className="flex space-x-6">
          <a href={siteData.socials.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-600">
            Facebook
          </a>
          <a href={siteData.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-600">
            Instagram
          </a>
          <a href={siteData.socials.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-600">
            Twitter
          </a>
        </div>
      </div>
    </footer>
  );
}
