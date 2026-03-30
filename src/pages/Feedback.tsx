import React, { useState } from 'react';
import { MessageSquare, Zap, Users, ArrowRight, CheckCircle2, Activity, Shield, Layers, Cpu, Search, Filter, MoreVertical, Send, Star, Quote } from 'lucide-react';
import { Button, Card } from '../components/ui-base';
import { motion } from 'motion/react';

const Feedback = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const feedbackItems = [
    { id: "1", author: "Sarah Chen", role: "VP Engineering", content: "The new AI Synthesis engine has significantly reduced our manual briefing time. Architectural precision is evident.", type: "Positive", team: "AI Synthesis", date: "2h ago" },
    { id: "2", author: "Marcus Thorne", role: "Principal Architect", content: "Infrastructure velocity is stable, but we need to address the burnout signal in the DevOps sub-node soon.", type: "Neutral", team: "Infrastructure", date: "5h ago" },
    { id: "3", author: "Elena Vance", role: "Head of Product", content: "The team alignment heatmaps are providing the strategic oversight we've been missing. Great work on the latest update.", type: "Positive", team: "Leadership", date: "1d ago" },
    { id: "4", author: "David Chen", role: "Senior Data Scientist", content: "We're seeing a 12% misalignment in the Core Engine scaling goals. Need to re-evaluate node allocation.", type: "Negative", team: "Core Engine", date: "2d ago" },
    { id: "5", author: "Julian Black", role: "UX Director", team: "Design", content: "The new dashboard layout is much more intuitive. The signal synthesis is very clear now.", type: "Positive", date: "3d ago" },
  ];

  return (
    <div className="p-6 lg:p-12 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Continuous Synthesis</span>
          <h1 className="text-4xl font-headline font-extrabold tracking-tighter text-primary-container">Feedback Loop</h1>
          <p className="text-on-surface-variant text-lg">AI-summarized organizational sentiment and performance signals.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm">Export Feedback</Button>
          <Button variant="machined" size="sm">Request Feedback</Button>
        </div>
      </div>

      {/* Sentiment Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Positive Sentiment", value: "82%", icon: Star, color: "text-tertiary-fixed" },
          { label: "Critical Signals", value: "4 Active", icon: Zap, color: "text-error" },
          { label: "Response Velocity", value: "2.4h Avg", icon: Activity, color: "text-tertiary-fixed" },
        ].map((stat, i) => (
          <Card key={i} variant="low" className="p-8 space-y-4 relative overflow-hidden group">
            <div className="flex items-center justify-between relative z-10">
              <div className={cn("w-12 h-12 rounded-2xl bg-surface-container-highest/10 flex items-center justify-center", stat.color)}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Real-time</div>
            </div>
            <div className="space-y-1 relative z-10">
              <div className="text-4xl font-headline font-black text-primary-container tracking-tighter">{stat.value}</div>
              <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{stat.label}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50" />
          <input 
            type="text" 
            placeholder="Search feedback signals..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface-container-low border border-surface-container-highest/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-tertiary-fixed transition-colors"
          />
        </div>
        <Button variant="secondary" className="flex items-center gap-2">
          <Filter className="w-4 h-4" /> Filters
        </Button>
      </div>

      {/* Feedback List */}
      <div className="space-y-6">
        {feedbackItems.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card variant="low" className="p-8 space-y-6 hover:border-tertiary-fixed/30 transition-all cursor-pointer group relative overflow-hidden">
              <div className="flex flex-col md:flex-row items-start justify-between gap-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-surface-container-highest group-hover:border-tertiary-fixed transition-colors">
                    <img src={`https://picsum.photos/seed/${item.author}/100/100`} alt={item.author} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h3 className="font-headline font-bold text-primary-container group-hover:text-tertiary-fixed transition-colors">{item.author}</h3>
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{item.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={cn("text-[8px] font-bold uppercase px-3 py-1 rounded-full border", item.type === 'Positive' ? 'text-tertiary-fixed border-tertiary-fixed/30 bg-tertiary-fixed/5' : item.type === 'Negative' ? 'text-error border-error/30 bg-error/5' : 'text-on-surface-variant border-surface-container-highest/30 bg-surface-container-highest/5')}>
                    {item.type}
                  </span>
                  <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{item.date}</span>
                  <Button variant="secondary" size="sm" className="p-2 h-auto rounded-full">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <div className="relative">
                <Quote className="absolute -left-2 -top-2 w-8 h-8 text-tertiary-fixed/10" />
                <p className="text-lg text-on-surface-variant leading-relaxed pl-6 italic">
                  "{item.content}"
                </p>
              </div>

              <div className="flex items-center gap-6 pt-6 border-t border-surface-container-highest/10">
                <div className="flex items-center gap-2 text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">
                  <Users className="w-3 h-3" /> {item.team || "General"}
                </div>
                <div className="flex items-center gap-2 text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">
                  <Zap className="w-3 h-3" /> Synthesis Active
                </div>
                <button className="ml-auto text-[10px] font-bold text-tertiary-fixed uppercase tracking-widest hover:underline flex items-center gap-2">
                  View Full Signal <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className={cn("absolute left-0 top-0 w-1 h-full", item.type === 'Positive' ? 'bg-tertiary-fixed' : item.type === 'Negative' ? 'bg-error' : 'bg-on-surface-variant/30')} />
            </Card>
          </motion.div>
        ))}
      </div>

      {/* AI Feedback Summary */}
      <Card variant="low" className="p-12 bg-surface-container-lowest border border-surface-container-highest/10 text-center space-y-8">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-tertiary-fixed/10 flex items-center justify-center mx-auto">
            <Layers className="w-8 h-8 text-tertiary-fixed" />
          </div>
          <h2 className="font-headline text-3xl font-extrabold text-primary-container tracking-tighter">Executive Feedback Synthesis</h2>
          <p className="text-on-surface-variant text-lg leading-relaxed">
            Our engine has synthesized 450+ signals from the last 7 days. Overall organizational 
            sentiment is 82% positive, with a 15% increase in "Architectural Clarity" mentions. 
            We recommend addressing the Infrastructure burnout signal within the next 48 hours.
          </p>
          <div className="flex justify-center gap-4">
            <Button variant="machined" size="lg">Generate Executive Brief</Button>
            <Button variant="secondary" size="lg">View Sentiment Trends</Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

export default Feedback;
