import React from 'react';
import { Shield, Lock, Eye, FileCheck, ArrowRight, Database, UserCheck, Trash2, Mail } from 'lucide-react';
import { Button } from '../components/ui-base';
import { motion } from 'motion/react';

const Privacy = () => {
  const sections = [
    {
      title: "1. Introduction",
      content: "Echelon AI (“we”, “our”, “us”) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information.",
      icon: Shield
    },
    {
      title: "2. Data We Collect",
      subsections: [
        { label: "User Data", items: ["Name, email, role", "Organization details"] },
        { label: "Usage Data", items: ["Platform interactions", "Feature usage", "Session data"] },
        { label: "Integrated Data", items: ["Slack / Teams messages (metadata, not private content unless authorized)", "Calendar events", "CRM activity"] }
      ],
      icon: Database
    },
    {
      title: "3. How We Use Data",
      content: "We use your data to deliver AI insights, improve product performance, generate analytics, and provide support. 👉 We do NOT sell or share your data for advertising.",
      icon: Eye
    },
    {
      title: "4. Data Ownership",
      content: "You own your data. Always. Full export is available at any time, and we offer full deletion on request.",
      icon: UserCheck
    },
    {
      title: "5. Data Retention",
      content: "Active accounts: data is retained. Deleted accounts: data is purged within 30 days.",
      icon: Trash2
    },
    {
      title: "6. Security Measures",
      content: "We employ encryption (AES-256 at rest, TLS in transit), role-based access control, and comprehensive audit logs.",
      icon: Lock
    },
    {
      title: "7. Your Rights",
      content: "You have the right to access, correction, deletion, and portability of your data.",
      icon: FileCheck
    }
  ];

  return (
    <div className="min-h-screen bg-surface pt-24 pb-32 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-24 space-y-4">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Privacy Policy</span>
          <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter text-primary-container leading-[0.9]">
            Privacy First. Always.
          </h1>
          <p className="text-on-surface-variant max-w-2xl mx-auto text-lg md:text-xl">
            Your organization’s data is never sold, never exposed, and always under your control.
          </p>
        </div>

        {/* Content */}
        <div className="space-y-16">
          {sections.map((section, i) => (
            <motion.section 
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="p-8 md:p-12 rounded-[32px] bg-surface-container-low border border-surface-container-highest/10"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-tertiary-fixed/10 flex items-center justify-center text-tertiary-fixed">
                  <section.icon className="w-6 h-6" />
                </div>
                <h2 className="font-headline text-2xl md:text-3xl font-extrabold text-primary-container">{section.title}</h2>
              </div>
              
              {section.content && (
                <p className="text-on-surface-variant text-lg leading-relaxed">{section.content}</p>
              )}

              {section.subsections && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
                  {section.subsections.map(sub => (
                    <div key={sub.label} className="space-y-3">
                      <h4 className="font-bold text-primary-container text-sm uppercase tracking-wider">{sub.label}</h4>
                      <ul className="space-y-2">
                        {sub.items.map(item => (
                          <li key={item} className="text-on-surface-variant text-sm flex items-start gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-tertiary-fixed mt-1.5 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </motion.section>
          ))}

          {/* Contact */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center p-12 rounded-[40px] bg-primary-container text-on-primary-container"
          >
            <Mail className="w-12 h-12 mx-auto mb-6 opacity-50" />
            <h2 className="font-headline text-3xl font-extrabold mb-4">Questions?</h2>
            <p className="mb-8 opacity-80 text-lg">Our privacy team is here to help you understand how we protect your data.</p>
            <a href="mailto:privacy@echelonai.com" className="inline-block">
              <Button variant="machined" size="lg">privacy@echelonai.com</Button>
            </a>
          </motion.section>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
