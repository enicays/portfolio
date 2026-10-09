import { siteData } from '@/data';

export const metadata = {
  title: `About Us | ${siteData.name}`,
  description: `Learn more about ${siteData.name} and our team.`,
};

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">About Us</h1>
        <p className="mt-4 text-xl text-gray-500 max-w-3xl mx-auto">
          We are dedicated to delivering excellence and innovation in every project we undertake.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="aspect-w-4 aspect-h-3 bg-gray-200 rounded-lg overflow-hidden shadow-lg">
             {/* Placeholder for an actual team or office photo */}
             <div className="w-full h-80 bg-gray-300 flex items-center justify-center text-gray-500">
               [Team Photo Here]
             </div>
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
          <div className="space-y-4 text-lg text-gray-600">
            <p>
              Founded with a vision to transform the digital landscape, {siteData.name} has grown from a small team of passionate creatives to a full-service agency.
            </p>
            <p>
              Our mission is to help businesses thrive by building robust, beautiful, and performant web solutions that captivate audiences and drive results.
            </p>
            <p>
              We believe in transparency, collaboration, and pushing the boundaries of what's possible on the web.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
