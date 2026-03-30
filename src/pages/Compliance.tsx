import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Globe, Lock, FileCheck, CheckCircle2, ArrowRight, Database, UserCheck, AlertCircle, Activity } from 'lucide-react';
import { Button } from '../components/ui-base';
import { motion } from 'motion/react';

const Compliance = () => {
  const sections = [
    {
      title: "GDPR",
      desc: "European General Data Protection Regulation compliance.",
      icon: Globe,
      items: ["Right to access", "Right to be forgotten", "Data portability"]
    },
    {
      title: "SOC 2",
      desc: "Security, Availability, and Confidentiality standards.",
      icon: Shield,
      items: ["Security", "Availability", "Confidentiality"]
    },
    {
      title: "PIPEDA",
      desc: "Canadian Personal Information Protection and Electronic Documents Act.",
      icon: Lock,
      items: ["Canadian privacy compliance", "Data protection standards"]
    },
    {
      title: "HIPAA-Ready",
      desc: "Optional future compliance for healthcare data.",
      icon: Activity,
      items: ["HIPAA-ready (planned)", "Healthcare data protection"]
    },
    {
      title: "Data Processing Agreement (DPA)",
      desc: "Available upon request for all customers.",
      icon: FileCheck,
      items: ["Available upon request", "Standard contractual clauses"]
    },
    {
      title: "Subprocessors",
      desc: "Our trusted infrastructure partners.",
      icon: Database,
      items: ["AWS / GCP", "Analytics tools", "Security monitoring services"]
    }
  ];

  return (
    <div className="min-h-screen bg-surface pt-24 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-24 space-y-4">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Compliance</span>
          <h1 className="font-headline text-5xl md:text-8xl font-extrabold tracking-tighter text-primary-container leading-[0.9]">
            Built for Global Compliance
          </h1>
          <p className="text-on-surface-variant max-w-2xl mx-auto text-lg md:text-xl">
            Echelon is designed to meet the most stringent global data protection and privacy standards.
          </p>
        </div>

        {/* Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {sections.map((section, i) => (
            <motion.div 
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group p-10 rounded-[40px] bg-surface-container-low border border-surface-container-highest/10 hover:border-tertiary-fixed/30 transition-all duration-500 hover:shadow-2xl"
            >
              <div className="w-16 h-16 rounded-2xl bg-tertiary-fixed/10 flex items-center justify-center group-hover:bg-tertiary-fixed group-hover:text-white transition-colors duration-500 mb-8">
                <section.icon className="w-8 h-8" />
              </div>
              <h3 className="font-headline text-2xl font-extrabold text-primary-container mb-6">{section.title}</h3>
              <ul className="space-y-4">
                {section.items.map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-tertiary-fixed mt-0.5 shrink-0" />
                    <span className="text-on-surface-variant text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* DPA Section */}
        <section className="relative p-12 lg:p-24 rounded-[48px] bg-surface-container-lowest border border-surface-container-highest/10 overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Legal Framework</span>
              <h2 className="font-headline text-5xl font-extrabold tracking-tighter text-primary-container leading-[1.1]">Data Processing Agreement</h2>
              <p className="text-on-surface-variant text-lg leading-relaxed">
                Our DPA is designed to meet the requirements of the GDPR and other global privacy laws. 
                It outlines our commitment to data security and the protection of your personal data.
              </p>
              <Link to="/demo">
                <Button variant="machined" size="lg">Request DPA <ArrowRight className="w-4 h-4 ml-2" /></Button>
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-square bg-surface-container-low rounded-full border border-surface-container-highest/10 flex items-center justify-center p-12 animate-pulse-slow">
                <FileCheck className="w-full h-full text-tertiary-fixed/20" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Shield className="w-32 h-32 text-tertiary-fixed" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Compliance;
