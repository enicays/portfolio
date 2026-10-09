import { siteData } from '@/data';
import Image from 'next/image';

export const metadata = {
  title: `Our Work & Projects | ${siteData.name}`,
  description: `View the latest projects and gallery of ${siteData.name}.`,
};

export default function Projects() {
  return (
    <div className="py-16 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">Our Projects</h1>
          <p className="mt-4 text-xl text-gray-500 max-w-3xl mx-auto">
            A selection of our recent work and successful collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteData.projects.map((project) => (
            <div key={project.id} className="group rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="relative h-64 w-full bg-gray-200">
                 {/* Next.js Image component needs domain config, using regular img for external unsplash placeholders for simplicity */}
                 <img 
                   src={project.image} 
                   alt={project.title}
                   className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                 />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
