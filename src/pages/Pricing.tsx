import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, Zap, Shield, Users, BarChart3, TrendingUp } from 'lucide-react';
import { Button } from '../components/ui-base';
import { motion } from 'motion/react';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  const tiers = [
    {
      name: "Starter",
      tagline: "For emerging teams",
      price: isAnnual ? "499" : "599",
      description: "Essential intelligence for teams up to 50 members looking to optimize performance.",
      features: [
        "Up to 50 tracked nodes",
        "Basic Sentiment Analysis",
        "Weekly Intelligence Briefs",
        "Slack & Teams Integration",
        "Standard Support"
      ],
      cta: "Start Free Trial",
      highlight: false
    },
    {
      name: "Executive",
      tagline: "The standard for scale",
      price: isAnnual ? "1,499" : "1,799",
      description: "Advanced predictive engine and real-time synthesis for high-growth organizations.",
      features: [
        "Up to 250 tracked nodes",
        "Full Prediction Engine",
        "Real-time Signal Synthesis",
        "Custom ROI Dashboards",
        "Priority Executive Support",
        "Advanced Security Layer"
      ],
      cta: "Get Executive Demo",
      highlight: true
    },
    {
      name: "Enterprise",
      tagline: "Architectural dominance",
      price: "Custom",
      description: "Unrestricted intelligence layer for global enterprises requiring surgical precision.",
      features: [
        "Unlimited tracked nodes",
        "Dedicated Intelligence Analyst",
        "Custom ML Model Training",
        "On-premise Deployment Options",
        "SLA & White-glove Onboarding",
        "Full API Access"
      ],
      cta: "Contact Sales",
      highlight: false
    }
  ];

  return (
    <div className="min-h-screen bg-surface pt-24 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20 space-y-4">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Investment Structure</span>
          <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter text-primary-container">Intelligence at Scale</h1>
          <p className="text-on-surface-variant max-w-2xl mx-auto text-lg">
            Choose the intelligence layer that matches your organizational complexity. 
            Transparent pricing for architectural precision.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4 mt-12">
            <span className={`text-sm font-bold ${!isAnnual ? 'text-primary-container' : 'text-on-surface-variant'}`}>Monthly</span>
            <button 
              onClick={() => setIsAnnual(!isAnnual)}
              className="w-14 h-8 bg-surface-container-highest rounded-full p-1 relative transition-colors"
            >
              <div className={`w-6 h-6 bg-tertiary-fixed rounded-full shadow-lg transition-transform duration-300 ${isAnnual ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </button>
            <span className={`text-sm font-bold ${isAnnual ? 'text-primary-container' : 'text-on-surface-variant'}`}>
              Annual <span className="text-tertiary-fixed ml-1 text-[10px] uppercase tracking-widest bg-tertiary-fixed/10 px-2 py-0.5 rounded">-20%</span>
            </span>
          </div>
        </div>

        {/* Tiers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {tiers.map((tier, i) => (
            <motion.div 
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative flex flex-col p-8 rounded-3xl border transition-all duration-500 ${
                tier.highlight 
                  ? 'bg-primary-container text-on-primary-container border-primary-container shadow-2xl scale-105 z-10' 
                  : 'bg-surface-container-low border-surface-container-highest/10 hover:border-tertiary-fixed/30'
              }`}
            >
              {tier.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-tertiary-fixed text-white text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-1 rounded-full">
                  Most Recommended
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="font-headline text-2xl font-extrabold mb-1">{tier.name}</h3>
                <p className={`text-[10px] font-bold uppercase tracking-widest ${tier.highlight ? 'text-on-primary-container/70' : 'text-tertiary-fixed'}`}>
                  {tier.tagline}
                </p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-headline font-black tracking-tighter">
                    {tier.price === "Custom" ? "" : "$"}
                    {tier.price}
                  </span>
                  {tier.price !== "Custom" && (
                    <span className={`text-sm font-medium ${tier.highlight ? 'text-on-primary-container/70' : 'text-on-surface-variant'}`}>
                      /mo
                    </span>
                  )}
                </div>
                <p className={`text-sm mt-4 leading-relaxed ${tier.highlight ? 'text-on-primary-container/80' : 'text-on-surface-variant'}`}>
                  {tier.description}
                </p>
              </div>

              <div className="space-y-4 mb-12 flex-grow">
                {tier.features.map(feature => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 shrink-0 ${tier.highlight ? 'text-on-primary-container' : 'text-tertiary-fixed'}`} />
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <Link to="/demo" className="w-full">
                <Button 
                  variant={tier.highlight ? 'machined' : 'secondary'} 
                  size="lg" 
                  className="w-full"
                >
                  {tier.cta} <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* ROI Calculator Placeholder */}
        <section className="mt-32 p-12 rounded-3xl bg-surface-container-lowest border border-surface-container-highest/10 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <BarChart3 className="w-12 h-12 text-tertiary-fixed mx-auto mb-4" />
            <h2 className="font-headline text-3xl font-extrabold text-primary-container">Calculate Your Intelligence ROI</h2>
            <p className="text-on-surface-variant">
              The cost of a bad hire or missed organizational signal can exceed $240k. 
              See how Echelon pays for itself in the first 90 days.
            </p>
            <Button variant="machined" className="mt-4">Launch ROI Calculator</Button>
          </div>
        </section>

        {/* FAQ Preview */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <h3 className="font-headline text-xl font-bold text-primary-container">How does the "node" pricing work?</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              A node represents any tracked entity—an employee, a project, or a strategic goal. 
              Our engine synthesizes signals across these nodes to provide your intelligence layer.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="font-headline text-xl font-bold text-primary-container">Can we switch plans at any time?</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Yes. Echelon is designed to scale with your organizational complexity. 
              Upgrades take effect immediately, while downgrades occur at the end of your billing cycle.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
