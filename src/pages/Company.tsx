import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Zap, TrendingUp, Users, BarChart3, ArrowRight, CheckCircle2, Globe, Heart, Target, Rocket } from 'lucide-react';
import { Button } from '../components/ui-base';
import { motion } from 'motion/react';

const Company = () => {
  const values = [
    {
      title: "Architectural Precision",
      desc: "We believe in the power of surgical accuracy. Every signal matters, and every decision should be architected for impact.",
      icon: Target
    },
    {
      title: "Radical Transparency",
      desc: "Intelligence should be accessible and understandable. We bridge the gap between complex data and executive clarity.",
      icon: Eye
    },
    {
      title: "Privacy by Design",
      desc: "Organizational intelligence is a sacred trust. We architect our systems with privacy and security as the foundation.",
      icon: Shield
    }
  ];

  return (
    <div className="min-h-screen bg-surface pt-24 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-32 space-y-6">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Our Mission</span>
          <h1 className="font-headline text-5xl md:text-8xl font-extrabold tracking-tighter text-primary-container leading-[0.9]">
            Architecting the Future of Organizational Intelligence
          </h1>
          <p className="text-on-surface-variant max-w-3xl mx-auto text-lg md:text-2xl font-light leading-relaxed">
            Echelon was founded on a simple premise: high-performance organizations 
            require a new layer of intelligence—one that is predictive, 
            architectural, and surgically precise.
          </p>
        </div>

        {/* Story Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div className="space-y-8">
            <h2 className="font-headline text-4xl font-extrabold text-primary-container tracking-tighter">The Echelon Story</h2>
            <div className="space-y-6 text-on-surface-variant leading-relaxed text-lg">
              <p>
                In an era of massive organizational noise, the most successful leaders 
                are those who can synthesize signals faster than their competitors. 
                But legacy tools were built for administration, not intelligence.
              </p>
              <p>
                Echelon was built to bridge this gap. We've architected a decision 
                engine that transforms unstructured data streams into a high-fidelity 
                organizational mirror.
              </p>
              <p>
                Today, Echelon powers the intelligence layer for the world's most 
                ambitious organizations, from high-growth startups to global enterprises.
              </p>
            </div>
            <Link to="/demo">
              <Button variant="machined" size="lg">Join the Mission <ArrowRight className="w-4 h-4 ml-2" /></Button>
            </Link>
          </div>
          <div className="aspect-square bg-surface-container-low rounded-[48px] overflow-hidden border border-surface-container-highest/20 shadow-2xl relative">
            <img 
              src="https://picsum.photos/seed/company/1000/1000" 
              alt="Echelon Team" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-container/40 to-transparent"></div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-32 px-12 lg:px-24 rounded-[48px] bg-surface-container-lowest border border-surface-container-highest/10">
          <div className="text-center mb-20">
            <h2 className="font-headline text-4xl font-extrabold text-primary-container tracking-tighter">Our Core Architecture</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map((value, i) => (
              <div key={value.title} className="space-y-6 text-center">
                <div className="w-16 h-16 rounded-2xl bg-tertiary-fixed/10 flex items-center justify-center mx-auto">
                  <value.icon className="w-8 h-8 text-tertiary-fixed" />
                </div>
                <h3 className="font-headline text-2xl font-bold text-primary-container">{value.title}</h3>
                <p className="text-on-surface-variant leading-relaxed text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Global Presence */}
        <section className="mt-32 text-center space-y-12">
          <div className="max-w-3xl mx-auto space-y-6">
            <Globe className="w-12 h-12 text-tertiary-fixed mx-auto" />
            <h2 className="font-headline text-4xl font-extrabold text-primary-container">A Global Intelligence Network</h2>
            <p className="text-on-surface-variant text-lg">
              Operating with architectural precision across 4 continents and 20+ countries. 
              Echelon is a remote-first organization built for global impact.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Founded", value: "2024" },
              { label: "Team Members", value: "120+" },
              { label: "Countries", value: "22" },
              { label: "Capital Raised", value: "$85M+" }
            ].map(stat => (
              <div key={stat.label} className="p-8 rounded-3xl bg-surface-container-low border border-surface-container-highest/10">
                <div className="text-3xl font-headline font-black text-primary-container tracking-tight">{stat.value}</div>
                <div className="text-[10px] font-headline uppercase tracking-widest text-on-surface-variant font-bold">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

// Helper for Eye icon which I missed in imports
const Eye = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
);

export default Company;
