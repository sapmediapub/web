
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const FeatureCard: React.FC<{ title: string; description: string; icon: JSX.Element }> = ({ title, description, icon }) => (
  <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl flex items-start space-x-4 border border-white/20 hover:bg-white/20 transition-colors">
    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center text-white">
      {icon}
    </div>
    <div>
      <h3 className="text-lg font-bold text-white">{title}</h3>
      <p className="text-gray-300 text-sm">{description}</p>
    </div>
  </div>
);

const LandingPage: React.FC = () => {
  return (
    <div className="w-full">
      <div className="container mx-auto px-4 py-16 sm:py-24">
        <div className="relative isolate bg-gradient-to-br from-indigo-800 to-purple-900 rounded-3xl shadow-2xl overflow-hidden">
          {/* Background shapes */}
          <div className="absolute -top-1/2 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-1/4 -right-1/4 w-96 h-96 bg-indigo-500/20 rounded-full filter blur-3xl animate-pulse delay-1000"></div>

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-8 md:p-16">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
                Maximize Your <br />
                <span className="text-yellow-300">Music Revenue</span>
              </h1>
              <p className="mt-6 text-lg text-gray-200 max-w-lg mx-auto lg:mx-0">
                Professional music publishing platform trusted by artists, songwriters, and publishers worldwide. Manage your catalog, track royalties, and grow your music business.
              </p>
              <div className="mt-10">
                <Link to="/register">
                  <Button size="md" className="bg-white text-indigo-700 hover:bg-gray-200 text-base font-bold py-3 px-8 transform hover:scale-105 transition-transform">
                    Join Now &rarr;
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="space-y-6">
              <FeatureCard 
                title="Revenue Optimization"
                description="Maximize earnings with advanced royalty tracking and collection."
                icon={
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                }
              />
              <FeatureCard 
                title="Rights Protection"
                description="Comprehensive copyright management and protection services."
                icon={
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.944a11.955 11.955 0 019-2.606z" />
                  </svg>
                }
              />
              <FeatureCard 
                title="Global Distribution"
                description="Worldwide publishing administration and sync opportunities."
                icon={
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h8a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.737 10.5h8.526M7.737 13.5h8.526M6 10.5h.01M6 13.5h.01m5.98-5.98h.01M12 10.5h.01M12 13.5h.01M12 6.5h.01M18 10.5h.01M18 13.5h.01m-5.98 2.98h.01M12 16.5h.01" />
                  </svg>
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
