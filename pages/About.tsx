
import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, Shield, Zap, Award } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-slate-950 py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/id/111/1920/1080')] bg-cover opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 italic">Trust, Integrity, and Excellence.</h1>
          <p className="text-slate-300 max-w-3xl mx-auto text-lg leading-relaxed">
            Founded on the principle that true security requires a multi-disciplinary approach, Gacus Security Solutions bridges the critical gaps between law, technology, and physical protection.
          </p>
        </div>
      </section>

      {/* Mission & Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6 italic">The Gacus Standard</h2>
              <div className="h-1 w-16 bg-blue-600 mb-8"></div>
              <p className="text-slate-600 mb-6 leading-relaxed">
                In an increasingly volatile world, standard security measures are no longer sufficient. Gacus Security Solutions was established to provide an "elite yet approachable" alternative—solutions that are sophisticated in their engineering but simple for our clients to manage.
              </p>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Led by Atty. Gregor U. Gacus, we emphasize legal compliance as much as physical hardening. Our philosophy is that a secure organization must be built on a foundation of ethical standards and regulatory integrity.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-sm">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold text-slate-900">Certified Excellence</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-sm">
                    <Scale className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold text-slate-900">Legal Precision</span>
                </div>
              </div>
            </div>
            <div className="rounded-sm overflow-hidden shadow-2xl">
              <img src="https://picsum.photos/id/160/800/600" alt="Professional Office Environment" className="w-full h-auto object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Core Values</h2>
            <p className="text-slate-500">The pillars of our operational excellence.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-10 rounded-sm shadow-sm border border-slate-100">
              <Shield className="w-12 h-12 text-blue-900 mx-auto mb-6" />
              <h3 className="text-xl font-bold mb-4">Integrity</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                We act with absolute honesty and transparency, ensuring that our recommendations are always in our clients' best long-term interests.
              </p>
            </div>
            <div className="bg-white p-10 rounded-sm shadow-sm border border-slate-100">
              <Zap className="w-12 h-12 text-blue-900 mx-auto mb-6" />
              <h3 className="text-xl font-bold mb-4">Innovation</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                We continuously evolve, integrating AI, robotics, and advanced cyber protocols to stay ahead of modern threats.
              </p>
            </div>
            <div className="bg-white p-10 rounded-sm shadow-sm border border-slate-100">
              <Scale className="w-12 h-12 text-blue-900 mx-auto mb-6" />
              <h3 className="text-xl font-bold mb-4">Compliance</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Every security measure we implement is vetted for legal robustness, protecting our clients from liability and regulatory risk.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Call to action */}
      <section className="bg-blue-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-8 italic">Partner with Leadership You Can Trust.</h2>
          <Link to="/contact" className="px-10 py-4 bg-white text-blue-900 font-bold rounded-sm hover:bg-slate-100 transition-all inline-block shadow-xl">
            Meet With Our Team
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
