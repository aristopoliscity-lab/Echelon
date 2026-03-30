import React from 'react';
import { BarChart3, TrendingUp, Zap, Users, ArrowRight, CheckCircle2, Activity, Shield, Target, Layers, Cpu } from 'lucide-react';
import { Button, Card } from '../components/ui-base';
import { motion } from 'motion/react';

const Performance = () => {
  const metrics = [
    { label: "Org Velocity", value: "94.2", change: "+2.4%", icon: Zap },
    { label: "Alignment Score", value: "88.7", change: "+1.1%", icon: Target },
    { label: "Talent Density", value: "91.4", change: "-0.5%", icon: Users },
    { label: "Innovation Index", value: "96.8", change: "+4.2%", icon: Cpu },
  ];

  const teamPerformance = [
    { name: "Core Engine", score: 98, status: "Peak", trend: "up" },
    { name: "AI Synthesis", score: 95, status: "High", trend: "up" },
    { name: "Product Design", score: 92, status: "Stable", trend: "flat" },
    { name: "Infrastructure", score: 89, status: "Stable", trend: "down" },
    { name: "Marketing", score: 86, status: "Growth", trend: "up" },
  ];

  return (
    <div className="p-6 lg:p-12 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Real-time Scoring</span>
          <h1 className="text-4xl font-headline font-extrabold tracking-tighter text-primary-container">Organizational Performance</h1>
          <p className="text-on-surface-variant text-lg">Architectural evaluation of every node and signal.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm">Download Report</Button>
          <Button variant="machined" size="sm">Adjust Benchmarks</Button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, i) => (
          <Card key={i} variant="low" className="p-8 space-y-4 relative overflow-hidden group">
            <div className="flex items-center justify-between relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-tertiary-fixed/10 flex items-center justify-center group-hover:bg-tertiary-fixed group-hover:text-white transition-colors duration-500">
                <metric.icon className="w-6 h-6" />
              </div>
              <div className={cn("text-xs font-bold px-2 py-1 rounded-full", metric.change.startsWith('+') ? 'bg-tertiary-fixed/10 text-tertiary-fixed' : 'bg-error/10 text-error')}>
                {metric.change}
              </div>
            </div>
            <div className="space-y-1 relative z-10">
              <div className="text-4xl font-headline font-black text-primary-container tracking-tighter">{metric.value}</div>
              <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{metric.label}</div>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-tertiary-fixed/10 group-hover:bg-tertiary-fixed transition-colors" />
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Performance Heatmap Placeholder */}
        <Card variant="low" className="lg:col-span-2 p-8 space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="font-headline text-2xl font-extrabold text-primary-container tracking-tighter">Velocity Heatmap</h3>
            <div className="flex gap-2">
              {['24h', '7d', '30d', '90d'].map(t => (
                <button key={t} className={cn("text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border transition-all", t === '7d' ? 'bg-tertiary-fixed text-white border-tertiary-fixed' : 'border-surface-container-highest/20 text-on-surface-variant hover:border-tertiary-fixed/30')}>{t}</button>
              ))}
            </div>
          </div>
          
          <div className="aspect-[2/1] bg-surface-container-lowest rounded-3xl border border-surface-container-highest/10 relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tertiary-fixed)_0%,_transparent_70%)]" />
            <div className="text-center space-y-4 relative z-10">
              <BarChart3 className="w-12 h-12 text-tertiary-fixed/30 mx-auto" />
              <p className="text-on-surface-variant text-sm font-medium">Interactive Performance Visualization</p>
              <Button variant="secondary" size="sm">Expand View</Button>
            </div>
          </div>
        </Card>

        {/* Team Rankings */}
        <Card variant="low" className="p-8 space-y-8">
          <h3 className="font-headline text-2xl font-extrabold text-primary-container tracking-tighter">Team Rankings</h3>
          <div className="space-y-6">
            {teamPerformance.map((team, i) => (
              <div key={i} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-surface-container-highest/10 flex items-center justify-center font-headline font-black text-primary-container group-hover:bg-tertiary-fixed group-hover:text-white transition-colors">
                    {i + 1}
                  </div>
                  <div>
                    <div className="font-bold text-primary-container group-hover:text-tertiary-fixed transition-colors">{team.name}</div>
                    <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{team.status}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-headline font-black text-primary-container">{team.score}</div>
                  <div className={cn("text-[8px] font-bold uppercase", team.trend === 'up' ? 'text-tertiary-fixed' : team.trend === 'down' ? 'text-error' : 'text-on-surface-variant')}>
                    {team.trend === 'up' ? '▲ Trending' : team.trend === 'down' ? '▼ Trending' : '■ Stable'}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Button variant="secondary" className="w-full mt-4">View All Teams <ArrowRight className="w-4 h-4 ml-2" /></Button>
        </Card>
      </div>

      {/* Insights Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card variant="low" className="p-8 space-y-6 border-l-4 border-tertiary-fixed">
          <div className="flex items-center gap-3">
            <Zap className="w-6 h-6 text-tertiary-fixed" />
            <h3 className="font-headline text-xl font-extrabold text-primary-container tracking-tighter">AI Performance Synthesis</h3>
          </div>
          <p className="text-on-surface-variant leading-relaxed">
            The Core Engine team has reached a peak velocity of 98.2, driven by a 15% increase in 
            cross-functional alignment. We recommend re-allocating 2 nodes from Infrastructure 
            to AI Synthesis to maintain global momentum.
          </p>
          <div className="flex items-center gap-4 pt-4">
            <Button variant="machined" size="sm">Execute Re-allocation</Button>
            <Button variant="secondary" size="sm">Detailed Analysis</Button>
          </div>
        </Card>

        <Card variant="low" className="p-8 space-y-6 border-l-4 border-error">
          <div className="flex items-center gap-3">
            <TrendingDown className="w-6 h-6 text-error" />
            <h3 className="font-headline text-xl font-extrabold text-primary-container tracking-tighter">Risk Detection</h3>
          </div>
          <p className="text-on-surface-variant leading-relaxed">
            Infrastructure velocity has dropped by 4.2% in the last 72 hours. Our engine detects 
            a potential burnout signal in the DevOps sub-node. Immediate executive 1:1 intervention 
            is recommended to prevent mission-critical attrition.
          </p>
          <div className="flex items-center gap-4 pt-4">
            <Button variant="machined" size="sm" className="bg-error hover:bg-error/90">Schedule 1:1</Button>
            <Button variant="secondary" size="sm">View Burnout Signal</Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

const TrendingDown = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></svg>
);

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

export default Performance;
