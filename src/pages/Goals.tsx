import React from 'react';
import { Target, TrendingUp, Zap, Users, ArrowRight, CheckCircle2, Activity, Shield, Layers, Cpu, Flag, MoreVertical } from 'lucide-react';
import { Button, Card } from '../components/ui-base';
import { motion } from 'motion/react';

const Goals = () => {
  const goals = [
    { id: "1", title: "Scale Core Engine to 1B Signals/Day", team: "Core Engine", progress: 85, status: "On Track", deadline: "Q2 2026", priority: "Critical" },
    { id: "2", title: "Reduce Global Attrition by 15%", team: "Leadership", progress: 62, status: "At Risk", deadline: "Q4 2026", priority: "High" },
    { id: "3", title: "Launch AI Synthesis 2.0", team: "AI Synthesis", progress: 45, status: "On Track", deadline: "Q3 2026", priority: "Critical" },
    { id: "4", title: "Achieve 98% Team Alignment", team: "Product", progress: 92, status: "On Track", deadline: "Q2 2026", priority: "High" },
    { id: "5", title: "Optimize Infrastructure Costs by 20%", team: "Infrastructure", progress: 30, status: "Delayed", deadline: "Q3 2026", priority: "Medium" },
  ];

  return (
    <div className="p-6 lg:p-12 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Strategic Alignment</span>
          <h1 className="text-4xl font-headline font-extrabold tracking-tighter text-primary-container">Goals & OKRs</h1>
          <p className="text-on-surface-variant text-lg">Organizational objective mapping and progress synthesis.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm">Export OKRs</Button>
          <Button variant="machined" size="sm">Create New Goal</Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Overall Completion", value: "74.2%", icon: Target, color: "text-tertiary-fixed" },
          { label: "Critical Path Goals", value: "12 Active", icon: Flag, color: "text-error" },
          { label: "Team Alignment", value: "92.4%", icon: Zap, color: "text-tertiary-fixed" },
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

      {/* Goal List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-6 py-4 bg-surface-container-low rounded-2xl border border-surface-container-highest/10">
          <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest flex-grow">Objective</div>
          <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest w-32 text-center">Team</div>
          <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest w-48 text-center">Progress</div>
          <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest w-32 text-center">Status</div>
          <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest w-32 text-center">Deadline</div>
          <div className="w-10"></div>
        </div>

        {goals.map((goal, i) => (
          <motion.div
            key={goal.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card variant="low" className="p-6 flex flex-col md:flex-row items-center gap-6 hover:border-tertiary-fixed/30 transition-all cursor-pointer group">
              <div className="flex-grow space-y-1">
                <div className="flex items-center gap-3">
                  <h3 className="font-headline font-bold text-primary-container group-hover:text-tertiary-fixed transition-colors">{goal.title}</h3>
                  <span className={cn("text-[8px] font-bold uppercase px-2 py-0.5 rounded-full", goal.priority === 'Critical' ? 'bg-error/10 text-error' : 'bg-tertiary-fixed/10 text-tertiary-fixed')}>
                    {goal.priority}
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant font-medium">Strategic organizational objective.</p>
              </div>
              
              <div className="w-32 text-center">
                <div className="text-[10px] font-bold text-primary-container uppercase tracking-widest">{goal.team}</div>
              </div>

              <div className="w-48 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                  <span>{goal.progress}%</span>
                  <span>Target</span>
                </div>
                <div className="h-1.5 w-full bg-surface-container-highest/20 rounded-full overflow-hidden">
                  <div 
                    className={cn("h-full transition-all duration-1000", goal.status === 'At Risk' ? 'bg-error' : goal.status === 'Delayed' ? 'bg-on-surface-variant/50' : 'bg-tertiary-fixed')} 
                    style={{ width: `${goal.progress}%` }} 
                  />
                </div>
              </div>

              <div className="w-32 text-center">
                <div className={cn("text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border", goal.status === 'At Risk' ? 'text-error border-error/30 bg-error/5' : goal.status === 'On Track' ? 'text-tertiary-fixed border-tertiary-fixed/30 bg-tertiary-fixed/5' : 'text-on-surface-variant border-surface-container-highest/30 bg-surface-container-highest/5')}>
                  {goal.status}
                </div>
              </div>

              <div className="w-32 text-center">
                <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{goal.deadline}</div>
              </div>

              <div className="w-10 flex justify-end">
                <Button variant="secondary" size="sm" className="p-2 h-auto rounded-full">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* AI Alignment Insight */}
      <Card variant="low" className="p-8 bg-primary-container text-on-primary-container space-y-6 relative overflow-hidden">
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-3">
            <Zap className="w-6 h-6" />
            <h3 className="font-headline text-2xl font-extrabold tracking-tighter">AI Alignment Synthesis</h3>
          </div>
          <p className="text-on-primary-container/80 text-lg leading-relaxed max-w-3xl">
            Our engine detects a 12% misalignment between the "Scale Core Engine" goal and the current 
            "Infrastructure Cost Optimization" trajectory. To maintain architectural precision, 
            we recommend prioritizing the Core Engine scaling by increasing node allocation by 15%.
          </p>
          <div className="flex gap-4">
            <Button variant="machined" size="sm">Execute Alignment Adjustment</Button>
            <Button variant="secondary" size="sm" className="bg-white/10 border-white/20 hover:bg-white/20 text-white">View Full Analysis</Button>
          </div>
        </div>
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-tertiary-fixed/20 blur-[120px] -z-0"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-fixed/20 blur-[120px] -z-0"></div>
      </Card>
    </div>
  );
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

export default Goals;
