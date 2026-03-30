import React from 'react';
import { FileText, Zap, Users, ArrowRight, CheckCircle2, Activity, Shield, Layers, Cpu, Search, Filter, MoreVertical, Download, Eye, Share2, Clock } from 'lucide-react';
import { Button, Card } from '../components/ui-base';
import { motion } from 'motion/react';

const Reports = () => {
  const reports = [
    { id: "1", title: "Q1 2026 Organizational Health Synthesis", date: "Mar 15, 2026", type: "Executive Summary", status: "Finalized", author: "AI Synthesis Engine" },
    { id: "2", title: "Core Engine Velocity Analysis", date: "Mar 10, 2026", type: "Technical Deep-Dive", status: "Finalized", author: "Marcus Thorne" },
    { id: "3", title: "Global Talent Heatmap - Q1 Update", date: "Mar 05, 2026", type: "Strategic Briefing", status: "Draft", author: "Sarah Chen" },
    { id: "4", title: "Infrastructure Cost Optimization Report", date: "Feb 28, 2026", type: "Financial Audit", status: "Finalized", author: "AI Synthesis Engine" },
    { id: "5", title: "Burnout Risk & Attrition Forecast", date: "Feb 20, 2026", type: "Risk Assessment", status: "Finalized", author: "AI Synthesis Engine" },
  ];

  return (
    <div className="p-6 lg:p-12 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Board-Level Summaries</span>
          <h1 className="text-4xl font-headline font-extrabold tracking-tighter text-primary-container">Executive Reports</h1>
          <p className="text-on-surface-variant text-lg">AI-synthesized organizational briefs and strategic summaries.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm">Schedule Report</Button>
          <Button variant="machined" size="sm">Generate New Brief</Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Reports Finalized", value: "45", icon: FileText, color: "text-tertiary-fixed" },
          { label: "AI Synthesized", value: "32", icon: Zap, color: "text-tertiary-fixed" },
          { label: "Avg Generation Time", value: "1.2s", icon: Clock, color: "text-tertiary-fixed" },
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

      {/* Report List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-6 py-4 bg-surface-container-low rounded-2xl border border-surface-container-highest/10">
          <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest flex-grow">Report Title</div>
          <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest w-48 text-center">Type</div>
          <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest w-32 text-center">Status</div>
          <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest w-32 text-center">Date</div>
          <div className="w-48"></div>
        </div>

        {reports.map((report, i) => (
          <motion.div
            key={report.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card variant="low" className="p-6 flex flex-col md:flex-row items-center gap-6 hover:border-tertiary-fixed/30 transition-all cursor-pointer group">
              <div className="flex-grow space-y-1">
                <div className="flex items-center gap-3">
                  <h3 className="font-headline font-bold text-primary-container group-hover:text-tertiary-fixed transition-colors">{report.title}</h3>
                  {report.author === 'AI Synthesis Engine' && (
                    <span className="text-[8px] font-bold uppercase px-2 py-0.5 rounded-full bg-tertiary-fixed/10 text-tertiary-fixed flex items-center gap-1">
                      <Zap className="w-2 h-2" /> AI Synthesized
                    </span>
                  )}
                </div>
                <p className="text-xs text-on-surface-variant font-medium">Authored by {report.author}</p>
              </div>
              
              <div className="w-48 text-center">
                <div className="text-[10px] font-bold text-primary-container uppercase tracking-widest">{report.type}</div>
              </div>

              <div className="w-32 text-center">
                <div className={cn("text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border", report.status === 'Finalized' ? 'text-tertiary-fixed border-tertiary-fixed/30 bg-tertiary-fixed/5' : 'text-on-surface-variant border-surface-container-highest/30 bg-surface-container-highest/5')}>
                  {report.status}
                </div>
              </div>

              <div className="w-32 text-center">
                <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{report.date}</div>
              </div>

              <div className="w-48 flex justify-end gap-2">
                <Button variant="secondary" size="sm" className="p-2 h-auto rounded-full hover:bg-tertiary-fixed/10 hover:text-tertiary-fixed">
                  <Eye className="w-4 h-4" />
                </Button>
                <Button variant="secondary" size="sm" className="p-2 h-auto rounded-full hover:bg-tertiary-fixed/10 hover:text-tertiary-fixed">
                  <Download className="w-4 h-4" />
                </Button>
                <Button variant="secondary" size="sm" className="p-2 h-auto rounded-full hover:bg-tertiary-fixed/10 hover:text-tertiary-fixed">
                  <Share2 className="w-4 h-4" />
                </Button>
                <Button variant="secondary" size="sm" className="p-2 h-auto rounded-full">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* AI Report Generation CTA */}
      <Card variant="low" className="p-12 bg-surface-container-lowest border border-surface-container-highest/10 text-center space-y-8">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-tertiary-fixed/10 flex items-center justify-center mx-auto">
            <Cpu className="w-8 h-8 text-tertiary-fixed" />
          </div>
          <h2 className="font-headline text-3xl font-extrabold text-primary-container tracking-tighter">Automated Executive Synthesis</h2>
          <p className="text-on-surface-variant text-lg leading-relaxed">
            Echelon can automatically generate board-level executive summaries from your 
            organizational signals. Schedule weekly, monthly, or quarterly briefs to 
            maintain absolute strategic oversight.
          </p>
          <div className="flex justify-center gap-4">
            <Button variant="machined" size="lg">Schedule Automated Brief</Button>
            <Button variant="secondary" size="lg">View Report Templates</Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

export default Reports;
