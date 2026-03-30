import React, { useState } from 'react';
import { Play, Calendar, Zap, Shield, TrendingUp, Users, BarChart3, ArrowRight, CheckCircle2, Mail, Building, User } from 'lucide-react';
import { Button } from '../components/ui-base';
import { motion } from 'motion/react';

const Demo = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl w-full p-12 rounded-[48px] bg-surface-container-low border border-surface-container-highest/10 text-center space-y-8 shadow-2xl"
        >
          <div className="w-20 h-20 rounded-full bg-tertiary-fixed/10 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10 text-tertiary-fixed" />
          </div>
          <h1 className="font-headline text-4xl font-extrabold text-primary-container tracking-tighter">Request Received</h1>
          <p className="text-on-surface-variant text-lg leading-relaxed">
            An Echelon Intelligence Architect will reach out within 24 hours to schedule 
            your personalized executive walkthrough.
          </p>
          <Button variant="machined" size="lg" className="w-full" onClick={() => window.location.href = '/'}>Return to Home</Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface pt-24 pb-32 px-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
        {/* Left Side: Content */}
        <div className="lg:w-1/2 space-y-12">
          <div className="space-y-4">
            <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Executive Walkthrough</span>
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter text-primary-container leading-[1.1]">
              Experience the Future of Decision Making
            </h1>
            <p className="text-on-surface-variant text-lg md:text-2xl font-light leading-relaxed">
              See how Echelon transforms massive organizational signals into architectural precision. 
              Get a personalized walkthrough of the intelligence layer.
            </p>
          </div>

          <div className="space-y-8">
            {[
              { title: "Predictive Attrition", desc: "See how we forecast churn with 98.4% accuracy." },
              { title: "Signal Synthesis", desc: "Watch unstructured data transform into executive briefs." },
              { title: "ROI Modeling", desc: "Calculate the impact of architectural precision on your bottom line." }
            ].map((item, i) => (
              <div key={i} className="flex gap-6">
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-tertiary-fixed/10 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-tertiary-fixed" />
                </div>
                <div>
                  <h3 className="font-headline text-xl font-bold text-primary-container">{item.title}</h3>
                  <p className="text-sm text-on-surface-variant">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-8 rounded-3xl bg-surface-container-low border border-surface-container-highest/10 flex items-center gap-6">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-tertiary-fixed">
              <img src="https://picsum.photos/seed/ceo/200/200" alt="CEO" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div>
              <p className="text-sm italic text-on-surface-variant mb-2">
                "Echelon provided the architectural clarity we needed to scale from 200 to 1,000 employees without losing our edge."
              </p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-primary-container">Marcus Thorne, CEO of HEXA</p>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:w-1/2">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-12 rounded-[48px] bg-surface-container-low border border-surface-container-highest/10 shadow-2xl space-y-8"
          >
            <h2 className="font-headline text-3xl font-extrabold text-primary-container tracking-tighter">Request Executive Demo</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50" />
                  <input 
                    required 
                    type="text" 
                    placeholder="Marcus Thorne" 
                    className="w-full bg-surface-container-lowest border border-surface-container-highest/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-tertiary-fixed transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-2">Work Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50" />
                  <input 
                    required 
                    type="email" 
                    placeholder="marcus@hexa.com" 
                    className="w-full bg-surface-container-lowest border border-surface-container-highest/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-tertiary-fixed transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-2">Organization</label>
                <div className="relative">
                  <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50" />
                  <input 
                    required 
                    type="text" 
                    placeholder="HEXA Intelligence" 
                    className="w-full bg-surface-container-lowest border border-surface-container-highest/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-tertiary-fixed transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-2">Team Size</label>
                <select className="w-full bg-surface-container-lowest border border-surface-container-highest/10 rounded-2xl py-4 px-4 focus:outline-none focus:border-tertiary-fixed transition-colors appearance-none">
                  <option>50 - 250 employees</option>
                  <option>251 - 1,000 employees</option>
                  <option>1,001 - 5,000 employees</option>
                  <option>5,000+ employees</option>
                </select>
              </div>
              <Button variant="machined" size="lg" className="w-full py-6 text-lg">Request Walkthrough <ArrowRight className="w-4 h-4 ml-2" /></Button>
              <p className="text-[10px] text-center text-on-surface-variant uppercase tracking-widest">
                By requesting a demo, you agree to our privacy policy and terms of service.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Demo;
