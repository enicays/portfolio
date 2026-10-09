import { siteData } from '@/data';
import Link from 'next/link';

export const metadata = {
  title: `Our Services | ${siteData.name}`,
  description: `Explore the services offered by ${siteData.name}.`,
};

export default function Services() {
  return (
    <div className="bg-gray-50 py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">Our Services</h1>
          <p className="mt-4 text-xl text-gray-500 max-w-3xl mx-auto">
            Comprehensive solutions to help your business grow and succeed in the digital world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteData.services.map(service => (
            <div key={service.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow p-8 border border-gray-100">
              <div className="text-5xl mb-6">{service.icon}</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h2>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <Link href="/contact" className="text-blue-600 font-medium hover:text-blue-800 inline-flex items-center">
                Get a quote
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
