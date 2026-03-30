import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Mail, Zap, Search, HelpCircle, ArrowRight, Activity, Users, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui-base';
import { motion } from 'motion/react';

const Support = () => {
  const contactOptions = [
    {
      title: "Live Chat",
      desc: "Instant support for technical and billing questions.",
      icon: MessageCircle,
      action: "Start Chat"
    },
    {
      title: "Email Support",
      desc: "support@echelonai.com",
      icon: Mail,
      action: "Send Email"
    },
    {
      title: "Priority Support",
      desc: "Exclusive for enterprise customers with 15-min SLA.",
      icon: Zap,
      action: "Enterprise Login"
    }
  ];

  const faqs = [
    { category: "Setup", items: ["How to connect Slack?", "Initial data sync", "Invite team members"] },
    { category: "Integrations", items: ["Microsoft Teams setup", "Salesforce connection", "Jira webhooks"] },
    { category: "Billing", items: ["Change subscription", "Update payment method", "Invoice history"] }
  ];

  return (
    <div className="min-h-screen bg-surface pt-24 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-24 space-y-8">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Support</span>
          <h1 className="font-headline text-5xl md:text-8xl font-extrabold tracking-tighter text-primary-container leading-[0.9]">
            We’re Here When It Matters
          </h1>
          
          <div className="max-w-2xl mx-auto relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50 group-focus-within:text-tertiary-fixed transition-colors" />
            <input 
              type="text" 
              placeholder="Search help center..." 
              className="w-full h-16 pl-16 pr-8 rounded-2xl bg-surface-container-low border border-surface-container-highest/10 focus:outline-none focus:border-tertiary-fixed/50 transition-all text-lg"
            />
          </div>
        </div>

        {/* Contact Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {contactOptions.map((opt, i) => (
            <motion.div 
              key={opt.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group p-10 rounded-[40px] bg-surface-container-low border border-surface-container-highest/10 hover:border-tertiary-fixed/30 transition-all duration-500"
            >
              <div className="w-16 h-16 rounded-2xl bg-tertiary-fixed/10 flex items-center justify-center group-hover:bg-tertiary-fixed group-hover:text-white transition-colors duration-500 mb-8">
                <opt.icon className="w-8 h-8" />
              </div>
              <h3 className="font-headline text-2xl font-extrabold text-primary-container mb-4">{opt.title}</h3>
              <p className="text-on-surface-variant mb-8 text-lg">{opt.desc}</p>
              <Button variant="machined" className="w-full">{opt.action}</Button>
            </motion.div>
          ))}
        </div>

        {/* Help Center / FAQs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
          <div className="space-y-12">
            <h2 className="font-headline text-4xl font-extrabold text-primary-container">Help Center</h2>
            <div className="space-y-8">
              {faqs.map(faq => (
                <div key={faq.category} className="space-y-4">
                  <h4 className="font-bold text-tertiary-fixed uppercase tracking-wider text-sm">{faq.category}</h4>
                  <div className="space-y-2">
                    {faq.items.map(item => (
                      <div key={item} className="p-6 rounded-2xl bg-surface-container-low border border-surface-container-highest/10 flex items-center justify-between hover:border-tertiary-fixed/30 transition-all cursor-pointer group">
                        <span className="font-bold text-primary-container">{item}</span>
                        <ChevronRight className="w-5 h-5 text-on-surface-variant group-hover:text-tertiary-fixed transition-colors" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-12">
            <h2 className="font-headline text-4xl font-extrabold text-primary-container">System Status</h2>
            <div className="p-12 rounded-[48px] bg-surface-container-low border border-surface-container-highest/10 space-y-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-4 h-4 rounded-full bg-green-500 animate-pulse" />
                  <span className="font-headline text-2xl font-extrabold text-primary-container">All Systems Operational</span>
                </div>
                <span className="text-on-surface-variant font-bold">99.99% Uptime</span>
              </div>
              
              <div className="space-y-4 pt-8 border-t border-surface-container-highest/10">
                {["API Layer", "Intelligence Engine", "Dashboard", "Integrations"].map(service => (
                  <div key={service} className="flex items-center justify-between">
                    <span className="text-on-surface-variant font-medium">{service}</span>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-24 bg-green-500/20 rounded-full overflow-hidden">
                        <div className="h-full w-full bg-green-500" />
                      </div>
                      <span className="text-[10px] font-bold text-green-500">ONLINE</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <Button variant="outline" className="w-full">View Detailed Status Page <Activity className="w-4 h-4 ml-2" /></Button>
            </div>

            <div className="p-12 rounded-[48px] bg-tertiary-fixed text-white space-y-6">
              <Users className="w-12 h-12 opacity-50" />
              <h3 className="font-headline text-3xl font-extrabold">Customer Success</h3>
              <p className="opacity-80">Enterprise customers get a dedicated manager and personalized onboarding support.</p>
              <Link to="/demo">
                <Button variant="machined" className="bg-white text-tertiary-fixed hover:bg-white/90">Learn More</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
