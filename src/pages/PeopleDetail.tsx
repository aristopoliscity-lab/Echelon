import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Card, Button, Modal } from "@/src/components/ui-base";
import { 
  User, 
  Zap, 
  TrendingUp, 
  MessageSquare, 
  Share2, 
  MoreHorizontal, 
  Loader2, 
  CheckCircle2, 
  ShieldCheck, 
  Clock, 
  RefreshCw,
  Target,
  Award,
  Activity,
  ArrowLeft,
  Calendar,
  Mail,
  Slack,
  Github,
  Linkedin,
  FileText,
  Briefcase
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { motion } from 'motion/react';

const PeopleDetail = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');

  const employee = {
    name: "Sarah Chen",
    role: "VP Engineering",
    email: "sarah.chen@echelon.ai",
    location: "San Francisco, CA",
    tenure: "3.5 Years",
    team: "Engineering Hub",
    manager: "Alex Rivera",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdmB1SY2WzIRiQCxSBh9Mb1tkc3ZDWyYvOno_npyzKMlDTJ7q-t_4TcGEuFgC0RfiL4oXh9YfFxuS6U9meQb9MwcI75lt-io3wam1K5n__LRODNKqzFXmDnHhzzEO4VeE5wFMFg7_qXNlQeXSox5U0cS38VDkIAO6XYYZkVD-3ftIJyczBU3Ea4lzkjNDLRhKQWyzWIdXJqXHLfv7WywbjseimpVBaqJ2PPR52Ok7VhMsboCQjwCf7MqXpkPrqr_JWZSehFM0FohKo",
    metrics: {
      performance: 98,
      velocity: 94,
      collaboration: 88,
      burnoutRisk: 12
    },
    skills: ["Distributed Systems", "AI Infrastructure", "Leadership", "Strategic Planning", "Go", "Python"],
    recentActivity: [
      { type: 'code', desc: 'Merged PR #1242: Core Decision Engine Optimization', time: '2h ago' },
      { type: 'meeting', desc: 'Strategic Planning: Q3 Infrastructure Roadmap', time: '4h ago' },
      { type: 'slack', desc: 'Resolved critical incident in #eng-alerts', time: '6h ago' }
    ]
  };

  return (
    <div className="p-6 lg:p-12 space-y-12 max-w-7xl mx-auto">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-start justify-between gap-8">
        <div className="flex items-center gap-8">
          <div className="relative">
            <img 
              src={employee.img} 
              alt={employee.name} 
              className="w-32 h-32 rounded-[40px] object-cover border-4 border-surface-container-highest/20"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-2 -right-2 w-10 h-10 machined-satin rounded-xl flex items-center justify-center border-2 border-surface-container-lowest">
              <ShieldCheck className="w-5 h-5 text-tertiary-fixed" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-4xl font-headline font-extrabold tracking-tighter text-primary-container">{employee.name}</h1>
              <span className="bg-tertiary-fixed/10 text-tertiary-fixed text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded">Top 1% Performer</span>
            </div>
            <p className="text-xl text-on-surface-variant font-medium mb-4">{employee.role} • {employee.team}</p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-xs text-on-surface-variant font-bold uppercase tracking-widest">
                <Mail className="w-3 h-3" /> {employee.email}
              </div>
              <div className="flex items-center gap-2 text-xs text-on-surface-variant font-bold uppercase tracking-widest">
                <Calendar className="w-3 h-3" /> {employee.tenure}
              </div>
              <div className="flex items-center gap-2 text-xs text-on-surface-variant font-bold uppercase tracking-widest">
                <Briefcase className="w-3 h-3" /> Reports to {employee.manager}
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="machined">Generate Performance Review</Button>
          <Button variant="secondary"><Share2 className="w-4 h-4" /></Button>
        </div>
      </section>

      {/* Tabs */}
      <div className="flex border-b border-surface-container-highest/20">
        {['Overview', 'Performance', 'Collaboration', 'Predictions', 'History'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab.toLowerCase())}
            className={cn(
              "px-8 py-4 text-sm font-bold uppercase tracking-widest transition-all border-b-2",
              activeTab === tab.toLowerCase() 
                ? "border-tertiary-fixed text-primary-container" 
                : "border-transparent text-on-surface-variant hover:text-primary-container"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
        {/* Left Column: Metrics & Skills */}
        <div className="xl:col-span-4 space-y-10">
          <Card variant="lowest" className="p-8 space-y-8">
            <h3 className="text-xl font-headline font-bold">Real-time Performance</h3>
            <div className="space-y-6">
              {[
                { label: "Performance Score", value: employee.metrics.performance, color: "bg-tertiary-fixed" },
                { label: "Velocity Index", value: employee.metrics.velocity, color: "bg-on-tertiary-container" },
                { label: "Collaboration Sync", value: employee.metrics.collaboration, color: "bg-primary-container" },
                { label: "Burnout Risk", value: employee.metrics.burnoutRisk, color: "bg-error" }
              ].map((metric, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                    <span className="text-on-surface-variant">{metric.label}</span>
                    <span className="text-primary-container">{metric.value}%</span>
                  </div>
                  <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                    <div className={cn("h-full transition-all duration-1000", metric.color)} style={{ width: `${metric.value}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card variant="lowest" className="p-8">
            <h3 className="text-xl font-headline font-bold mb-6">Skill Matrix</h3>
            <div className="flex flex-wrap gap-2">
              {employee.skills.map((skill, i) => (
                <span key={i} className="px-3 py-1.5 bg-surface-container-low border border-surface-container-highest/10 rounded-lg text-xs font-bold text-on-surface-variant">
                  {skill}
                </span>
              ))}
            </div>
            <Button variant="secondary" className="w-full mt-8" size="sm">View Full Matrix</Button>
          </Card>
        </div>

        {/* Right Column: Activity & AI Insights */}
        <div className="xl:col-span-8 space-y-10">
          <Card variant="ai" className="p-10">
            <div className="flex items-center gap-3 mb-6">
              <Zap className="w-6 h-6 text-on-tertiary-container fill-current" />
              <h3 className="text-2xl font-headline font-extrabold text-primary-container">Echelon-9 Synthesis</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <p className="text-lg text-on-surface-variant leading-relaxed">
                  Sarah is currently operating at <span className="text-primary-container font-bold">peak architectural efficiency</span>. Her recent contributions to the Decision Engine have reduced system latency by 22%.
                </p>
                <div className="p-4 bg-surface-container-lowest rounded-2xl border border-surface-container-highest/10">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Next Strategic Move</h4>
                  <p className="text-sm text-primary-container font-medium">Transition to CTO role within 90 days. High probability of organizational velocity increase.</p>
                </div>
              </div>
              <div className="space-y-6">
                <h4 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Key Observations</h4>
                <ul className="space-y-4">
                  {[
                    "High cross-functional influence in Slack #eng-alerts",
                    "Exceptional code-to-meeting ratio (4.2:1)",
                    "Low burnout risk despite high velocity",
                    "Primary mentor for 4 senior engineers"
                  ].map((obs, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-on-surface-variant">
                      <CheckCircle2 className="w-4 h-4 text-tertiary-fixed shrink-0 mt-0.5" />
                      {obs}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>

          <Card variant="low" className="p-8">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-headline font-bold">Integrated Activity Feed</h3>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm"><Slack className="w-4 h-4" /></Button>
                <Button variant="secondary" size="sm"><Github className="w-4 h-4" /></Button>
                <Button variant="secondary" size="sm"><Target className="w-4 h-4" /></Button>
              </div>
            </div>
            <div className="space-y-8">
              {employee.recentActivity.map((act, i) => (
                <div key={i} className="flex items-start gap-6 group">
                  <div className="w-12 h-12 machined-satin rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    {act.type === 'code' ? <Github className="w-5 h-5 text-tertiary-fixed" /> : 
                     act.type === 'meeting' ? <Calendar className="w-5 h-5 text-on-tertiary-container" /> : 
                     <Slack className="w-5 h-5 text-primary-container" />}
                  </div>
                  <div className="flex-1 border-b border-surface-container-highest/10 pb-6">
                    <div className="flex justify-between items-start mb-1">
                      <p className="font-bold text-primary-container">{act.desc}</p>
                      <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{act.time}</span>
                    </div>
                    <p className="text-xs text-on-surface-variant">Integrated via {act.type === 'code' ? 'GitHub' : act.type === 'meeting' ? 'Google Calendar' : 'Slack'}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="secondary" className="w-full mt-8">View Full Activity Log</Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PeopleDetail;
