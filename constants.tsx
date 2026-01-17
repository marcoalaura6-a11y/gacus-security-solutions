
import React from 'react';
import { 
  Shield, 
  Lock, 
  Search, 
  Globe, 
  Scale, 
  Cpu, 
  Eye, 
  FileText, 
  Building, 
  UserCheck, 
  Server,
  Briefcase
} from 'lucide-react';
import { AreaOfFocus } from './types.ts';

export const AREAS_OF_FOCUS: AreaOfFocus[] = [
  { label: 'Cybersecurity & Data Privacy', icon: <Lock className="w-5 h-5" /> },
  { label: 'Industrial & Physical Security', icon: <Shield className="w-5 h-5" /> },
  { label: 'Artificial Intelligence & Robotics', icon: <Cpu className="w-5 h-5" /> },
  { label: 'Criminal Risk & Investigation', icon: <Search className="w-5 h-5" /> },
  { label: 'Real Estate Security', icon: <Building className="w-5 h-5" /> },
  { label: 'Intellectual Property Protection', icon: <Scale className="w-5 h-5" /> },
];

export const SERVICE_CATEGORIES = [
  {
    title: "Physical Security Services",
    description: "Robust on-site protection systems, access control, and tactical surveillance to safeguard tangible assets and personnel.",
    icon: <Eye className="w-12 h-12 text-blue-600 mb-4" />
  },
  {
    title: "Cybersecurity & Data Protection",
    description: "Advanced threat detection, incident response, and compliance frameworks to secure your digital infrastructure and sensitive data.",
    icon: <Server className="w-12 h-12 text-blue-600 mb-4" />
  },
  {
    title: "Security Consulting & Risk Assessment",
    description: "High-level strategic advisory combining legal expertise and security protocols to mitigate institutional risk and ensure compliance.",
    icon: <Briefcase className="w-12 h-12 text-blue-600 mb-4" />
  }
];
