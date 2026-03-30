import React from 'react';
import { Zap, TrendingUp, BarChart3, Users, Shield, ArrowRight, CheckCircle2, Globe, Cpu, Layers } from 'lucide-react';
import { Button } from '../components/ui-base';
import { motion } from 'motion/react';

import { Link } from 'react-router-dom';

const ProductOverview = () => {
  const features = [
    {
      title: "Performance Scoring",
      desc: "Architectural evaluation of every node in your organization. Real-time signal synthesis.",
      icon: BarChart3,
      link: "/product/performance-scoring"
    },
    {
      title: "AI Insights Feed",
      desc: "Unstructured data streams transformed into actionable executive intelligence.",
      icon: Zap,
      link: "/product/ai-insights"
    },
    {
      title: "Prediction Engine",
      desc: "Forecast attrition, market shifts, and talent gaps with 98.4% surgical accuracy.",
      icon: TrendingUp,
      link: "/product/prediction-engine"
    },
    {
      title: "Automation Engine",
      desc: "One-click orchestration of organizational responses and strategic adjustments.",
      icon: Cpu,
      link: "/product/automation-engine"
    },
    {
      title: "Employee Mirror",
      desc: "Digital twin technology for simulating organizational scenarios and team dynamics.",
      icon: Users,
      link: "/product/employee-mirror"
    },
    {
      title: "Advanced Analytics",
      desc: "Deep-dive visualization of organizational health, velocity, and alignment.",
      icon: Layers,
      link: "/product/analytics"
    }
  ];

  return (
    <div className="min-h-screen bg-surface pt-24 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-32 space-y-6">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">The Intelligence Layer</span>
          <h1 className="font-headline text-5xl md:text-8xl font-extrabold tracking-tighter text-primary-container leading-[0.9]">
            Architectural Precision for the Modern Enterprise
          </h1>
          <p className="text-on-surface-variant max-w-3xl mx-auto text-lg md:text-2xl font-light leading-relaxed">
            Echelon is more than a dashboard. It's a real-time synthesis engine that transforms 
            massive organizational signals into surgical executive action.
          </p>
          <div className="flex justify-center gap-4 mt-12">
            <Link to="/demo">
              <Button variant="machined" size="lg" className="px-12 py-6 text-lg">Get Executive Demo</Button>
            </Link>
            <Link to="/docs">
              <Button variant="secondary" size="lg" className="px-12 py-6 text-lg">View Technical Spec</Button>
            </Link>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {features.map((feature, i) => (
            <motion.div 
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link to={feature.link} className="block h-full">
                <div className="group h-full p-8 rounded-3xl bg-surface-container-low border border-surface-container-highest/10 hover:border-tertiary-fixed/30 transition-all duration-500 hover:shadow-2xl">
                  <div className="w-14 h-14 rounded-2xl bg-tertiary-fixed/10 flex items-center justify-center group-hover:bg-tertiary-fixed group-hover:text-white transition-colors duration-500 mb-6">
                    <feature.icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-headline text-2xl font-extrabold text-primary-container mb-4">{feature.title}</h3>
                  <p className="text-on-surface-variant leading-relaxed text-sm mb-8">{feature.desc}</p>
                  <Button variant="secondary" size="sm" className="group-hover:bg-tertiary-fixed group-hover:text-white">
                    Learn More <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Interactive Preview Section */}
        <section className="relative p-12 lg:p-24 rounded-[48px] bg-primary-container text-on-primary-container overflow-hidden">
          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 space-y-8">
              <span className="text-on-primary-container/70 font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Real-time Synthesis</span>
              <h2 className="font-headline text-5xl font-extrabold tracking-tighter leading-[1.1]">The Signal-to-Action Pipeline</h2>
              <p className="text-on-primary-container/80 text-lg leading-relaxed">
                Our proprietary AI decision engine ingests unstructured signals from Slack, 
                Salesforce, Jira, and GitHub to create a unified organizational mirror. 
                Predict attrition, evaluate performance, and act with surgical accuracy.
              </p>
              <div className="space-y-4">
                {[
                  "98.4% Predictive Accuracy",
                  "Real-time Signal Synthesis",
                  "One-click Orchestration",
                  "Architectural Precision"
                ].map(item => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-on-primary-container" />
                    <span className="font-bold">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="aspect-video bg-white/10 rounded-3xl border border-white/20 shadow-2xl backdrop-blur-xl overflow-hidden group">
                <img 
                  src="https://picsum.photos/seed/product-preview/1200/800" 
                  alt="Product Preview" 
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-tertiary-fixed/20 blur-[120px] -z-0"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-fixed/20 blur-[120px] -z-0"></div>
        </section>

        {/* Global Scale Section */}
        <section className="mt-32 text-center space-y-12">
          <div className="max-w-3xl mx-auto space-y-6">
            <Globe className="w-12 h-12 text-tertiary-fixed mx-auto" />
            <h2 className="font-headline text-4xl font-extrabold text-primary-container">Architected for Global Scale</h2>
            <p className="text-on-surface-variant text-lg">
              Whether you're a 50-person startup or a 50,000-person enterprise, 
              Echelon provides the intelligence layer needed to maintain architectural precision.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Nodes Tracked", value: "50M+" },
              { label: "Signals Processed", value: "1.2B+" },
              { label: "Decisions Optimized", value: "450k+" },
              { label: "ROI Delivered", value: "$2.4B+" }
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

export default ProductOverview;
