
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ShieldCheck } from 'lucide-react';
import { AREAS_OF_FOCUS, SERVICE_CATEGORIES } from '../constants.tsx';
import Logo from '../components/Logo.tsx';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1920" 
            alt="Cybersecurity and Physical Tech" 
            className="w-full h-full object-cover filter brightness-[0.3]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-600/20 text-blue-400 text-xs font-semibold tracking-widest uppercase mb-6">
              Integrated Security Excellence
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-8">
              Securing Assets, <br />
              <span className="text-blue-500">Protecting Legacies.</span>
            </h1>
            <p className="text-lg text-slate-300 mb-10 leading-relaxed">
              Gacus Security Solutions delivers elite-level physical and cybersecurity integration, guided by expert legal oversight to ensure your organization is both safe and compliant.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <Link to="/contact" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-sm text-center transition-all shadow-lg shadow-blue-900/20">
                Request a Security Assessment
              </Link>
              <Link to="/services" className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm font-bold rounded-sm text-center border border-white/20 transition-all">
                Our Services
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
          <div className="w-6 h-10 rounded-full border-2 border-slate-500 flex justify-center pt-2">
            <div className="w-1 h-2 bg-slate-500 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Trust Metrics */}
      <section className="bg-white py-12 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">100%</div>
              <div className="text-xs uppercase tracking-widest text-slate-500 font-semibold">Compliance Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">24/7</div>
              <div className="text-xs uppercase tracking-widest text-slate-500 font-semibold">Elite Response</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 italic">Comprehensive Protection Framework</h2>
            <div className="h-1 w-20 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-slate-600 leading-relaxed">
              We move beyond traditional security silos. Our approach integrates technology, human intelligence, and legal compliance into a single cohesive shield.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICE_CATEGORIES.map((service, idx) => (
              <div key={idx} className="bg-white p-8 rounded-sm shadow-sm hover:shadow-xl transition-all border border-slate-100 group">
                {service.icon}
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <Link to="/services" className="inline-flex items-center text-blue-600 font-semibold text-sm hover:translate-x-1 transition-transform">
                  Learn more <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section - IMPORTANT */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Subtle Accent */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/5 -skew-x-12 translate-x-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-blue-400 text-xs font-bold tracking-[0.2em] uppercase mb-4 block">Leadership You Can Trust</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-2">Atty. Gregor U. Gacus</h2>
            <p className="text-blue-500 font-semibold text-lg mb-8 uppercase tracking-wide">Chief Executive Officer</p>
            
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {['Attorney at Law', 'Security Consultant', 'Registered Criminologist', 'Certified Security Professional'].map((cred, i) => (
                <span key={i} className="px-3 py-1 bg-white/10 rounded-sm text-xs font-medium border border-white/10">
                  {cred}
                </span>
              ))}
            </div>

            <div className="space-y-6 text-slate-300 leading-relaxed text-lg italic">
              <p>
                “Atty. Gregor U. Gacus brings together legal expertise, security leadership, and modern technology insight to guide Gacus Security Solutions. His approach is practical, ethical, and forward-thinking—focused on protecting people, assets, and organizations in an increasingly complex world.”
              </p>
              <p>
                “With experience across physical security, cybersecurity, and emerging technologies, he works closely with clients to deliver solutions that are effective, compliant, and easy to understand.”
              </p>
            </div>

            <div className="mt-10 max-w-2xl mx-auto">
              <h4 className="text-white font-bold text-sm uppercase tracking-widest border-b border-white/10 pb-2 mb-6 text-center">Areas of Focus</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-left">
                {AREAS_OF_FOCUS.map((area, idx) => (
                  <div key={idx} className="flex items-center space-x-3 text-slate-400 text-sm">
                    <span className="text-blue-500">{area.icon}</span>
                    <span>{area.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 pt-10 border-t border-white/10">
              <blockquote className="text-2xl font-light text-white italic">
                “Security works best when it’s clear, compliant, and built on trust.”
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Logo className="w-20 h-20 text-blue-900 mx-auto mb-8" color="#1e3a8a" />
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 italic">Ready to Fortify Your Assets?</h2>
          <p className="text-lg text-slate-600 mb-10 leading-relaxed">
            Every organization faces unique risks. We provide a customized assessment to identify vulnerabilities across your physical and digital environments.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link to="/contact" className="px-10 py-4 bg-blue-900 hover:bg-slate-900 text-white font-bold rounded-sm transition-all shadow-xl">
              Talk to a Security Consultant
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
