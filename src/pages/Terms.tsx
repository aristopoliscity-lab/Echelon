import React from 'react';
import { FileText, Shield, Lock, CreditCard, UserX, AlertCircle, Globe, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui-base';
import { motion } from 'motion/react';

const Terms = () => {
  const sections = [
    {
      title: "1. Agreement",
      content: "By using Echelon AI, you agree to these terms. If you do not agree to these terms, you may not access or use the platform.",
      icon: FileText
    },
    {
      title: "2. Use of Service",
      content: "You agree NOT to: Misuse the platform, reverse engineer any part of the service, or violate any applicable laws or regulations.",
      icon: Shield
    },
    {
      title: "3. Account Responsibility",
      content: "You are responsible for your account and all activity that occurs under it. You must keep your credentials secure and notify us of any unauthorized use.",
      icon: Lock
    },
    {
      title: "4. Payment Terms",
      content: "Subscription billing is processed automatically. No refunds are available unless explicitly stated in our refund policy.",
      icon: CreditCard
    },
    {
      title: "5. Data Usage",
      content: "You retain ownership of your data. We process data solely to provide the service and as described in our Privacy Policy.",
      icon: Globe
    },
    {
      title: "6. Termination",
      content: "We may suspend or terminate accounts for violations of these terms or for any other reason at our sole discretion.",
      icon: UserX
    },
    {
      title: "7. Liability",
      content: "The service is provided “as is” without warranties of any kind. Our liability is limited to the maximum extent permitted by law.",
      icon: AlertCircle
    },
    {
      title: "8. Governing Law",
      content: "These terms are governed by the laws of Canada and the province of Quebec. Any disputes will be resolved in the courts of Montreal.",
      icon: Globe
    }
  ];

  return (
    <div className="min-h-screen bg-surface pt-24 pb-32 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-24 space-y-4">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Terms of Service</span>
          <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter text-primary-container leading-[0.9]">
            Clear Terms. No Surprises.
          </h1>
          <p className="text-on-surface-variant max-w-2xl mx-auto text-lg md:text-xl">
            Our commitment to transparency and fairness in every interaction.
          </p>
        </div>

        {/* Content */}
        <div className="space-y-12">
          {sections.map((section, i) => (
            <motion.section 
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="p-10 rounded-[32px] bg-surface-container-low border border-surface-container-highest/10"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-tertiary-fixed/10 flex items-center justify-center text-tertiary-fixed">
                  <section.icon className="w-6 h-6" />
                </div>
                <h2 className="font-headline text-2xl md:text-3xl font-extrabold text-primary-container">{section.title}</h2>
              </div>
              <p className="text-on-surface-variant text-lg leading-relaxed">{section.content}</p>
            </motion.section>
          ))}

          {/* Footer Note */}
          <div className="text-center pt-12 space-y-6">
            <p className="text-on-surface-variant text-sm">Last updated: March 30, 2026</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="machined">Download PDF Version</Button>
              <Button variant="outline">Contact Legal Team</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;
