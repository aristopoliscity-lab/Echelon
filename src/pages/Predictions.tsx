import React, { useState } from 'react';
import { Card, Button, Modal } from "@/src/components/ui-base";
import { 
  TrendingUp, 
  UserX, 
  Award, 
  Zap, 
  ShieldAlert, 
  CheckCircle2, 
  ArrowRight, 
  Info,
  Users,
  Activity,
  Target
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { motion } from 'motion/react';

const Predictions = () => {
  const [selectedPrediction, setSelectedPrediction] = useState<any | null>(null);

  const predictionCategories = [
    {
      id: 'churn',
      title: "Churn Risk",
      icon: UserX,
      color: "text-error",
      bg: "bg-error/10",
      stats: "4 High Risk Nodes",
      desc: "AI-detected signals of disengagement and market poaching."
    },
    {
      id: 'promotion',
      title: "Promotion Readiness",
      icon: Award,
      color: "text-tertiary-fixed",
      bg: "bg-tertiary-fixed/10",
      stats: "12 Candidates",
      desc: "Neural mapping of high-velocity performance and leadership potential."
    },
    {
      id: 'burnout',
      title: "Burnout Detection",
      icon: Activity,
      color: "text-on-tertiary-container",
      bg: "bg-on-tertiary-container/10",
      stats: "8% Org-wide",
      desc: "Real-time monitoring of work patterns and collaboration fatigue."
    }
  ];

  const highRiskEmployees = [
    { name: "Alex Rivera", role: "Senior Architect", risk: 88, reason: "Decreased collaboration velocity", trend: "up" },
    { name: "Jordan Smith", role: "Product Lead", risk: 72, reason: "High meeting-to-code ratio", trend: "up" },
    { name: "Sam Wilson", role: "Engineering Manager", risk: 65, reason: "Consistent late-night activity", trend: "stable" }
  ];

  return (
    <div className="p-6 lg:p-12 space-y-12 max-w-7xl mx-auto">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <span className="bg-primary-container text-white text-[10px] font-bold uppercase tracking-[0.2em] px-2 py-1 rounded mb-4 inline-block">Predictive Synthesis</span>
          <h2 className="text-5xl font-headline font-extrabold tracking-tighter text-primary-container mb-2">Organizational Predictions</h2>
          <p className="text-on-surface-variant text-lg">Forecasting talent shifts, performance peaks, and cultural risks before they materialize.</p>
        </div>
        <div className="flex items-center gap-4 bg-surface-container p-4 rounded-2xl border border-surface-container-highest/20">
          <div className="text-right">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Prediction Confidence</p>
            <p className="text-2xl font-black text-on-tertiary-container">94.8%</p>
          </div>
          <div className="w-12 h-12 machined-satin rounded-xl flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-tertiary-fixed" />
          </div>
        </div>
      </section>

      {/* Categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {predictionCategories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card variant="lowest" className="p-8 group hover:shadow-2xl transition-all cursor-pointer border border-surface-container-highest/10">
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors", cat.bg, cat.color)}>
                <cat.icon className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-headline font-extrabold text-primary-container mb-2">{cat.title}</h3>
              <p className="text-sm text-on-surface-variant mb-6">{cat.desc}</p>
              <div className="flex items-center justify-between pt-6 border-t border-surface-container-highest/10">
                <span className={cn("font-bold text-sm", cat.color)}>{cat.stats}</span>
                <Button variant="secondary" size="sm">Explore <ArrowRight className="w-3 h-3 ml-2" /></Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Detailed View */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
        {/* High Risk List */}
        <div className="xl:col-span-4 space-y-6">
          <div className="flex items-center gap-3 mb-6">
            <ShieldAlert className="w-5 h-5 text-error" />
            <h3 className="text-xl font-headline font-bold tracking-tight">Critical Churn Alerts</h3>
          </div>
          
          <div className="space-y-4">
            {highRiskEmployees.map((emp, i) => (
              <Card key={i} variant="lowest" className="p-5 border border-surface-container-highest/10 hover:border-error/30 transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-primary-container">{emp.name}</h4>
                    <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">{emp.role}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-black text-error">{emp.risk}%</span>
                    <p className="text-[8px] uppercase font-bold text-on-surface-variant">Risk Score</p>
                  </div>
                </div>
                <p className="text-xs text-on-surface-variant mb-4">{emp.reason}</p>
                <Button variant="secondary" size="sm" className="w-full">View Mitigation Plan</Button>
              </Card>
            ))}
          </div>
        </div>

        {/* Promotion Pipeline */}
        <div className="xl:col-span-8 space-y-8">
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-6 h-6 text-tertiary-fixed" />
            <h3 className="text-xl font-headline font-bold tracking-tight">Promotion Pipeline Synthesis</h3>
          </div>

          <Card variant="low" className="p-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <h4 className="font-headline text-2xl font-extrabold text-primary-container">Top Candidates</h4>
                <div className="space-y-6">
                  {[
                    { name: "Sarah Chen", role: "VP Engineering", readiness: 98, impact: "Critical" },
                    { name: "Marcus Thorne", role: "Head of Product", readiness: 92, impact: "High" },
                    { name: "Elena Rodriguez", role: "Design Director", readiness: 88, impact: "High" }
                  ].map((cand, i) => (
                    <div key={i} className="flex items-center justify-between group">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-primary-container font-bold">
                          {cand.name[0]}
                        </div>
                        <div>
                          <p className="font-bold text-primary-container">{cand.name}</p>
                          <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">{cand.role}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-black text-tertiary-fixed">{cand.readiness}%</span>
                        <div className="w-16 h-1 bg-surface-container rounded-full mt-1 overflow-hidden">
                          <div className="h-full bg-tertiary-fixed" style={{ width: `${cand.readiness}%` }}></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="machined" className="w-full">Generate Promotion Briefs</Button>
              </div>

              <div className="p-8 bg-surface-container-lowest rounded-[32px] border border-surface-container-highest/10 space-y-6">
                <div className="flex items-center gap-2 text-tertiary-fixed">
                  <Zap className="w-5 h-5 fill-current" />
                  <span className="text-xs font-bold uppercase tracking-widest">AI Recommendation</span>
                </div>
                <h4 className="text-xl font-headline font-extrabold text-primary-container">Strategic Succession</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Echelon-9 models suggest a 92% organizational velocity increase if <span className="text-primary-container font-bold">Sarah Chen</span> is transitioned to <span className="text-primary-container font-bold">CTO</span> within the next 90 days.
                </p>
                <div className="pt-4 space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-on-surface-variant">Succession Confidence</span>
                    <span className="font-bold text-primary-container">98.4%</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                    <div className="h-full bg-tertiary-fixed w-[98.4%]"></div>
                  </div>
                </div>
                <Button variant="secondary" size="sm" className="w-full">View Succession Map</Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Predictions;
