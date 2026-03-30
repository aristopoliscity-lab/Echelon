import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Zap, TrendingUp, Users, BarChart3, ArrowRight, CheckCircle2, BookOpen, FileText, Video, Mic } from 'lucide-react';
import { Button } from '../components/ui-base';
import { motion } from 'motion/react';

const Resources = () => {
  const categories = [
    { name: "Whitepapers", icon: FileText, count: 12 },
    { name: "Case Studies", icon: BookOpen, count: 45 },
    { name: "Videos", icon: Video, count: 28 },
    { name: "Podcast", icon: Mic, count: 15 }
  ];

  const featured = [
    {
      title: "The Architecture of Intelligence 4.0",
      type: "Whitepaper",
      desc: "A deep dive into the predictive models powering the next generation of organizational decision making.",
      img: "https://picsum.photos/seed/resource1/800/600"
    },
    {
      title: "Scaling Culture in Remote-First Organizations",
      type: "Guide",
      desc: "How to maintain cultural synthesis and team velocity in a distributed executive environment.",
      img: "https://picsum.photos/seed/resource2/800/600"
    },
    {
      title: "The ROI of Predictive Attrition",
      type: "Case Study",
      desc: "How HEXA saved $12M in talent replacement costs using Echelon's prediction engine.",
      img: "https://picsum.photos/seed/resource3/800/600"
    }
  ];

  return (
    <div className="min-h-screen bg-surface pt-24 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-24 space-y-4">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Executive Insights</span>
          <h1 className="font-headline text-5xl md:text-8xl font-extrabold tracking-tighter text-primary-container leading-[0.9]">
            The Echelon Resource Library
          </h1>
          <p className="text-on-surface-variant max-w-2xl mx-auto text-lg md:text-xl">
            Architectural intelligence for the modern executive. 
            Guides, whitepapers, and insights to help you build the future.
          </p>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {categories.map((cat, i) => (
            <div key={cat.name} className="p-8 rounded-3xl bg-surface-container-low border border-surface-container-highest/10 hover:border-tertiary-fixed/30 transition-all cursor-pointer group">
              <div className="w-12 h-12 rounded-2xl bg-tertiary-fixed/10 flex items-center justify-center mb-6 group-hover:bg-tertiary-fixed group-hover:text-white transition-colors">
                <cat.icon className="w-6 h-6" />
              </div>
              <h3 className="font-headline text-xl font-bold text-primary-container">{cat.name}</h3>
              <p className="text-xs text-on-surface-variant uppercase tracking-widest font-bold mt-1">{cat.count} Resources</p>
            </div>
          ))}
        </div>

        {/* Featured Section */}
        <div className="space-y-12">
          <div className="flex items-end justify-between border-b border-surface-container-highest/10 pb-8">
            <h2 className="font-headline text-4xl font-extrabold text-primary-container tracking-tighter">Featured Intelligence</h2>
            <Link to="/docs">
              <Button variant="secondary" size="sm">View All Resources <ArrowRight className="w-4 h-4 ml-2" /></Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {featured.map((item, i) => (
              <motion.div 
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group space-y-6"
              >
                <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-surface-container-highest/10 shadow-xl">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                </div>
                <div className="space-y-3">
                  <span className="text-[10px] font-bold text-tertiary-fixed uppercase tracking-widest">{item.type}</span>
                  <h3 className="font-headline text-2xl font-extrabold text-primary-container leading-tight group-hover:text-tertiary-fixed transition-colors">{item.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
                </div>
                <Button variant="secondary" size="sm" className="group-hover:bg-tertiary-fixed group-hover:text-white">
                  Read More <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Newsletter CTA */}
        <section className="mt-32 p-12 lg:p-24 rounded-[48px] bg-surface-container-lowest border border-surface-container-highest/10 text-center space-y-8">
          <div className="max-w-2xl mx-auto space-y-8">
            <Mail className="w-12 h-12 text-tertiary-fixed mx-auto" />
            <h2 className="font-headline text-4xl font-extrabold text-primary-container tracking-tighter">The Weekly Synthesis</h2>
            <p className="text-on-surface-variant text-lg">
              Join 25,000+ executives receiving our weekly architectural brief on 
              organizational intelligence and predictive leadership.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="marcus@hexa.com" 
                className="flex-grow bg-surface-container-low border border-surface-container-highest/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-tertiary-fixed"
              />
              <Button variant="machined" className="px-8">Subscribe</Button>
            </div>
            <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">No spam. Just architectural intelligence.</p>
          </div>
        </section>
      </div>
    </div>
  );
};

// Helper for Mail icon
const Mail = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
);

export default Resources;
