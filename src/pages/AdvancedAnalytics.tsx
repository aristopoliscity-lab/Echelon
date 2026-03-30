import React from 'react';
import { BarChart3, TrendingUp, Zap, Users, ArrowRight, CheckCircle2, Activity, Shield, Layers, Cpu, Search, Filter, MoreVertical, Globe, PieChart, LineChart } from 'lucide-react';
import { Button, Card } from '../components/ui-base';
import { motion } from 'motion/react';

const AdvancedAnalytics = () => {
  const analyticsData = [
    { label: "Global Health Index", value: "94.2", change: "+2.4%", icon: Globe },
    { label: "Organizational Velocity", value: "88.7", change: "+1.1%", icon: Zap },
    { label: "Talent Density Score", value: "91.4", change: "-0.5%", icon: Users },
    { label: "Innovation Index", value: "96.8", change: "+4.2%", icon: Cpu },
  ];

  const chartData = [
    { name: "Q1 2026", value: 85, status: "Peak" },
    { name: "Q2 2026", value: 92, status: "Peak" },
    { name: "Q3 2026", value: 88, status: "High" },
    { name: "Q4 2026", value: 95, status: "Peak" },
  ];

  return (
    <div className="p-6 lg:p-12 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Deep Strategic Oversight</span>
          <h1 className="text-4xl font-headline font-extrabold tracking-tighter text-primary-container">Advanced Analytics</h1>
          <p className="text-on-surface-variant text-lg">Deep-dive visualization of organizational health, velocity, and alignment.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm">Export Data</Button>
          <Button variant="machined" size="sm">Custom Report</Button>
        </div>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {analyticsData.map((data, i) => (
          <Card key={i} variant="low" className="p-8 space-y-4 relative overflow-hidden group">
            <div className="flex items-center justify-between relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-tertiary-fixed/10 flex items-center justify-center group-hover:bg-tertiary-fixed group-hover:text-white transition-colors duration-500">
                <data.icon className="w-6 h-6" />
              </div>
              <div className={cn("text-xs font-bold px-2 py-1 rounded-full", data.change.startsWith('+') ? 'bg-tertiary-fixed/10 text-tertiary-fixed' : 'bg-error/10 text-error')}>
                {data.change}
              </div>
            </div>
            <div className="space-y-1 relative z-10">
              <div className="text-4xl font-headline font-black text-primary-container tracking-tighter">{data.value}</div>
              <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{data.label}</div>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-tertiary-fixed/10 group-hover:bg-tertiary-fixed transition-colors" />
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart Placeholder */}
        <Card variant="low" className="lg:col-span-2 p-8 space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="font-headline text-2xl font-extrabold text-primary-container tracking-tighter">Organizational Trends</h3>
            <div className="flex gap-2">
              {['24h', '7d', '30d', '90d'].map(t => (
                <button key={t} className={cn("text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border transition-all", t === '30d' ? 'bg-tertiary-fixed text-white border-tertiary-fixed' : 'border-surface-container-highest/20 text-on-surface-variant hover:border-tertiary-fixed/30')}>{t}</button>
              ))}
            </div>
          </div>
          
          <div className="aspect-[2/1] bg-surface-container-lowest rounded-3xl border border-surface-container-highest/10 relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tertiary-fixed)_0%,_transparent_70%)]" />
            <div className="text-center space-y-4 relative z-10">
              <LineChart className="w-12 h-12 text-tertiary-fixed/30 mx-auto" />
              <p className="text-on-surface-variant text-sm font-medium">Interactive Trend Visualization</p>
              <Button variant="secondary" size="sm">Expand View</Button>
            </div>
          </div>
        </Card>

        {/* Secondary Chart Placeholder */}
        <Card variant="low" className="p-8 space-y-8">
          <h3 className="font-headline text-2xl font-extrabold text-primary-container tracking-tighter">Alignment Synthesis</h3>
          <div className="aspect-square bg-surface-container-lowest rounded-3xl border border-surface-container-highest/10 relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tertiary-fixed)_0%,_transparent_70%)]" />
            <div className="text-center space-y-4 relative z-10">
              <PieChart className="w-12 h-12 text-tertiary-fixed/30 mx-auto" />
              <p className="text-on-surface-variant text-sm font-medium">Alignment Heatmap</p>
              <Button variant="secondary" size="sm">Expand View</Button>
            </div>
          </div>
          <div className="space-y-4">
            {[
              { label: "Strategic Alignment", value: "92%", color: "bg-tertiary-fixed" },
              { label: "Operational Velocity", value: "88%", color: "bg-secondary-fixed" },
              { label: "Talent Density", value: "91%", color: "bg-primary-container" },
            ].map((item, i) => (
              <div key={i} className="space-y-2">
                <div className="flex items-center justify-between text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                  <span>{item.label}</span>
                  <span>{item.value}</span>
                </div>
                <div className="h-1 w-full bg-surface-container-highest/20 rounded-full overflow-hidden">
                  <div className={cn("h-full", item.color)} style={{ width: item.value }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* AI Analytics Insight */}
      <Card variant="low" className="p-12 bg-primary-container text-on-primary-container space-y-8 relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Zap className="w-8 h-8" />
              <h3 className="font-headline text-3xl font-extrabold tracking-tighter">AI Analytics Synthesis</h3>
            </div>
            <p className="text-on-primary-container/80 text-lg leading-relaxed">
              Our engine has synthesized 1.2M+ signals from the last 30 days. Overall organizational 
              health is at a peak of 94.2, driven by a 15% increase in cross-functional alignment. 
              We recommend prioritizing the Core Engine scaling by increasing node allocation by 15%.
            </p>
            <div className="flex gap-4">
              <Button variant="machined" size="lg">Generate Executive Brief</Button>
              <Button variant="secondary" size="lg" className="bg-white/10 border-white/20 hover:bg-white/20 text-white">View Full Analysis</Button>
            </div>
          </div>
          <div className="bg-white/5 p-8 rounded-[32px] border border-white/10 backdrop-blur-sm space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-tertiary-fixed/20 flex items-center justify-center">
                <Activity className="w-5 h-5 text-tertiary-fixed" />
              </div>
              <div className="h-4 w-1/2 bg-white/20 rounded-full"></div>
            </div>
            <div className="space-y-3">
              <div className="h-3 w-full bg-white/10 rounded-full"></div>
              <div className="h-3 w-3/4 bg-white/10 rounded-full"></div>
              <div className="h-3 w-1/2 bg-white/10 rounded-full"></div>
            </div>
            <div className="flex justify-end pt-4">
              <div className="h-8 w-32 bg-tertiary-fixed/30 rounded-xl border border-tertiary-fixed/50"></div>
            </div>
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

export default AdvancedAnalytics;
