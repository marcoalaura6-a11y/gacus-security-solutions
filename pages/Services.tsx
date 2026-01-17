
import React from 'react';
import { Shield, Lock, Briefcase, Check } from 'lucide-react';

const ServiceSection = ({ title, subtitle, icon, items, bgColor }: any) => (
  <section className={`py-24 ${bgColor}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row items-start gap-12">
        <div className="md:w-1/3">
          <div className="p-4 bg-white inline-block shadow-sm rounded-sm mb-6">
            {icon}
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">{title}</h2>
          <p className="text-slate-600 leading-relaxed mb-8">{subtitle}</p>
        </div>
        <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
          {items.map((item: any, i: number) => (
            <div key={i} className="bg-white p-6 rounded-sm border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <h4 className="font-bold text-slate-900 mb-3 flex items-center">
                <Check className="w-5 h-5 text-blue-600 mr-2" />
                {item.name}
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Services: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Header */}
      <div className="bg-slate-900 py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Elite Security Frameworks</h1>
        <p className="text-slate-400 max-w-2xl mx-auto px-4">
          Tailored protection solutions designed for modern enterprise complexity. We simplify security so you can focus on your core objectives.
        </p>
      </div>

      <ServiceSection 
        title="Physical Security Services"
        subtitle="Tangible protection for your most valuable physical assets, premises, and people."
        bgColor="bg-slate-50"
        icon={<Shield className="w-12 h-12 text-blue-600" />}
        items={[
          { name: "Access Control Systems", desc: "Biometric and smart-card systems to regulate movement within your facilities." },
          { name: "Surveillance Architectures", desc: "High-definition CCTV and AI-powered monitoring for real-time threat detection." },
          { name: "Infrastructure Security", desc: "Hardening of facility perimeters and critical entry points." }
        ]}
      />

      <ServiceSection 
        title="Cybersecurity & Data Protection"
        subtitle="Defending your digital footprint against evolving global cyber threats."
        bgColor="bg-white"
        icon={<Lock className="w-12 h-12 text-blue-600" />}
        items={[
          { name: "Threat Monitoring", desc: "24/7 Security Operations Center (SOC) support for your digital network." },
          { name: "Data Encryption & Privacy", desc: "Implementation of rigorous data protection protocols aligned with global standards." },
          { name: "Incident Response", desc: "Rapid deployment plans to contain and remediate security breaches." },
          { name: "Cloud Security", desc: "Securing distributed work environments and cloud-based infrastructure." }
        ]}
      />

      <ServiceSection 
        title="Consulting & Risk Assessment"
        subtitle="Strategic insight combining security expertise with legal compliance."
        bgColor="bg-slate-50"
        icon={<Briefcase className="w-12 h-12 text-blue-600" />}
        items={[
          { name: "Regulatory Compliance", desc: "Ensuring your security protocols meet all local and international legal standards." },
          { name: "Threat Vulnerability Audits", desc: "Comprehensive on-site and digital assessments to identify weak points." },
          { name: "Crisis Management", desc: "Development of high-level protocols for organizational resilience." },
          { name: "Legal Security Strategy", desc: "Advisory on intellectual property and legal aspects of physical security." }
        ]}
      />
    </div>
  );
};

export default Services;
