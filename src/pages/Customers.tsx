import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Zap, TrendingUp, Users, BarChart3, ArrowRight, CheckCircle2, Quote, Globe, Building2, Rocket } from 'lucide-react';
import { Button } from '../components/ui-base';
import { motion } from 'motion/react';

const Customers = () => {
  const testimonials = [
    {
      quote: "Echelon provided the architectural clarity we needed to scale from 200 to 1,000 employees without losing our edge. The predictive engine is a game changer.",
      author: "Marcus Thorne",
      role: "CEO of HEXA",
      img: "https://picsum.photos/seed/customer1/200/200"
    },
    {
      quote: "The ROI was immediate. We saved millions in talent replacement costs by predicting attrition before it happened. Echelon is our intelligence layer.",
      author: "Elena Vance",
      role: "CHRO of VANTAGE",
      img: "https://picsum.photos/seed/customer2/200/200"
    },
    {
      quote: "Finally, a tool that speaks the language of executives. Echelon synthesizes noise into actionable signals with surgical precision.",
      author: "David Chen",
      role: "COO of ORBITAL",
      img: "https://picsum.photos/seed/customer3/200/200"
    }
  ];

  const caseStudies = [
    {
      title: "HEXA: Scaling to 1,000 Nodes",
      desc: "How HEXA maintained 98% team alignment during a period of 500% growth.",
      metric: "98% Alignment",
      img: "https://picsum.photos/seed/case1/800/600"
    },
    {
      title: "VANTAGE: Reducing Attrition",
      desc: "Predicting churn risk saved VANTAGE $12M in annual talent replacement costs.",
      metric: "$12M Saved",
      img: "https://picsum.photos/seed/case2/800/600"
    },
    {
      title: "ORBITAL: Global Synthesis",
      desc: "Unifying signals across 12 global offices into a single executive dashboard.",
      metric: "12 Global Offices",
      img: "https://picsum.photos/seed/case3/800/600"
    }
  ];

  return (
    <div className="min-h-screen bg-surface pt-24 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-24 space-y-4">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Success Stories</span>
          <h1 className="font-headline text-5xl md:text-8xl font-extrabold tracking-tighter text-primary-container leading-[0.9]">
            Architecting Success with Echelon
          </h1>
          <p className="text-on-surface-variant max-w-2xl mx-auto text-lg md:text-xl">
            Join the organizations moving beyond legacy tracking to 
            architectural organizational intelligence.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          {testimonials.map((t, i) => (
            <motion.div 
              key={t.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-10 rounded-[40px] bg-surface-container-low border border-surface-container-highest/10 hover:border-tertiary-fixed/30 transition-all duration-500 hover:shadow-2xl flex flex-col"
            >
              <Quote className="w-10 h-10 text-tertiary-fixed/20 mb-8" />
              <p className="text-lg italic text-on-surface-variant leading-relaxed mb-8 flex-grow">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-tertiary-fixed">
                  <img src={t.img} alt={t.author} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h4 className="font-headline font-bold text-primary-container">{t.author}</h4>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Case Studies Section */}
        <div className="space-y-12">
          <div className="flex items-end justify-between border-b border-surface-container-highest/10 pb-8">
            <h2 className="font-headline text-4xl font-extrabold text-primary-container tracking-tighter">Architectural Case Studies</h2>
            <Link to="/resources">
              <Button variant="secondary" size="sm">View All Case Studies <ArrowRight className="w-4 h-4 ml-2" /></Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {caseStudies.map((study, i) => (
              <motion.div 
                key={study.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group space-y-6"
              >
                <div className="aspect-video rounded-3xl overflow-hidden border border-surface-container-highest/10 shadow-xl relative">
                  <img src={study.img} alt={study.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute top-4 right-4 bg-tertiary-fixed text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full shadow-lg">
                    {study.metric}
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="font-headline text-2xl font-extrabold text-primary-container leading-tight group-hover:text-tertiary-fixed transition-colors">{study.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{study.desc}</p>
                </div>
                <Button variant="secondary" size="sm" className="group-hover:bg-tertiary-fixed group-hover:text-white">
                  Read Case Study <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Logo Wall */}
        <section className="mt-32 py-20 bg-surface-container-lowest rounded-[48px] border border-surface-container-highest/10 text-center space-y-12">
          <p className="text-[10px] font-headline font-bold uppercase tracking-[0.4em] text-on-surface-variant">Architecting the future for industry leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
            {["HEXA", "VANTAGE", "ORBITAL", "STRATUM", "QUARK", "NEXUS", "APEX", "CORE"].map(logo => (
              <span key={logo} className="font-headline font-black text-3xl tracking-tighter hover:text-primary-container cursor-default">{logo}</span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Customers;
