import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Lock, Eye, FileCheck, Server, Globe, CheckCircle2, ArrowRight, Zap, Database, UserCheck, AlertCircle, Activity } from 'lucide-react';
import { Button } from '../components/ui-base';
import { motion } from 'motion/react';

const Security = () => {
  const sections = [
    {
      title: "Infrastructure Security",
      desc: "Hosted on AWS / GCP with VPC isolation and zero-trust architecture.",
      icon: Server,
      items: ["Hosted on AWS / GCP", "VPC isolation", "Zero-trust architecture"]
    },
    {
      title: "Data Protection",
      desc: "Encryption at rest & in transit with secure key management.",
      icon: Database,
      items: ["Encryption at rest & in transit", "Secure key management", "Data segmentation per tenant"]
    },
    {
      title: "Access Control",
      desc: "Role-based permissions and SSO support.",
      icon: UserCheck,
      items: ["Role-based permissions", "SSO (SAML, OAuth)", "MFA support"]
    },
    {
      title: "Monitoring",
      desc: "Real-time threat detection and audit logs.",
      icon: Activity,
      items: ["Real-time threat detection", "Audit logs", "Anomaly detection"]
    },
    {
      title: "Certifications",
      desc: "SOC 2 Type II and GDPR compliant.",
      icon: FileCheck,
      items: ["SOC 2 Type II", "GDPR compliant", "ISO 27001 (planned)"]
    },
    {
      title: "Incident Response",
      desc: "24/7 monitoring and breach notification.",
      icon: AlertCircle,
      items: ["24/7 monitoring", "Breach notification within 72 hours"]
    }
  ];

  return (
    <div className="min-h-screen bg-surface pt-24 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-24 space-y-4">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Security</span>
          <h1 className="font-headline text-5xl md:text-8xl font-extrabold tracking-tighter text-primary-container leading-[0.9]">
            Enterprise-Grade Security by Design
          </h1>
          <p className="text-on-surface-variant max-w-2xl mx-auto text-lg md:text-xl">
            Echelon is built on a foundation of enterprise-grade security, 
            ensuring your organizational intelligence remains private, secure, and compliant.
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

        {/* Trust Badge Section */}
        <section className="mt-32 text-center space-y-12">
          <h2 className="font-headline text-4xl font-extrabold text-primary-container">Certified Intelligence</h2>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
            {["SOC2 TYPE II", "GDPR", "HIPAA", "ISO 27001", "CCPA"].map(badge => (
              <div key={badge} className="flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full border-2 border-primary-container flex items-center justify-center">
                  <Shield className="w-8 h-8" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest">{badge}</span>
              </div>
            ))}
          </div>
          <div className="pt-12">
            <Link to="/demo">
              <Button variant="machined" size="lg">Request Security Whitepaper <ArrowRight className="w-4 h-4 ml-2" /></Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Security;

