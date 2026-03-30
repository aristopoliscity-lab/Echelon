import React from 'react';
import { Video, Zap, Users, ArrowRight, CheckCircle2, Activity, Shield, Layers, Cpu, Calendar, Clock, MapPin, MoreVertical, Play, FileText, MessageSquare } from 'lucide-react';
import { Button, Card } from '../components/ui-base';
import { motion } from 'motion/react';

const Meetings = () => {
  const meetings = [
    { id: "1", title: "Executive Strategy Synthesis", time: "10:00 AM - 11:30 AM", date: "Today", attendees: 8, status: "Upcoming", type: "Strategic" },
    { id: "2", title: "Core Engine Velocity Review", time: "2:00 PM - 3:00 PM", date: "Today", attendees: 12, status: "Upcoming", type: "Operational" },
    { id: "3", title: "AI Synthesis 2.0 Architectural Review", time: "9:00 AM - 10:30 AM", date: "Tomorrow", attendees: 6, status: "Upcoming", type: "Technical" },
    { id: "4", title: "Global Talent Heatmap Analysis", time: "11:00 AM - 12:00 PM", date: "Tomorrow", attendees: 15, status: "Upcoming", type: "Strategic" },
    { id: "5", title: "Infrastructure Cost Optimization Briefing", time: "4:00 PM - 5:00 PM", date: "Tomorrow", attendees: 4, status: "Upcoming", type: "Financial" },
  ];

  const pastMeetings = [
    { id: "6", title: "Q1 Performance Synthesis", date: "Yesterday", summary: "98.2% org velocity achieved. 15% alignment increase.", type: "Strategic" },
    { id: "7", title: "DevOps Burnout Signal Intervention", date: "2 days ago", summary: "1:1s scheduled for all Infrastructure nodes. Burnout risk reduced by 40%.", type: "Operational" },
  ];

  return (
    <div className="p-6 lg:p-12 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">AI-Assisted Orchestration</span>
          <h1 className="text-4xl font-headline font-extrabold tracking-tighter text-primary-container">Meetings & Briefings</h1>
          <p className="text-on-surface-variant text-lg">Intelligent scheduling and strategic action item synthesis.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm">View Calendar</Button>
          <Button variant="machined" size="sm">Schedule Briefing</Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Briefings Today", value: "2 Active", icon: Calendar, color: "text-tertiary-fixed" },
          { label: "Action Items Synthesized", value: "15 Pending", icon: Zap, color: "text-tertiary-fixed" },
          { label: "Meeting Efficiency", value: "94.2%", icon: Activity, color: "text-tertiary-fixed" },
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upcoming Meetings */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="font-headline text-2xl font-extrabold text-primary-container tracking-tighter">Upcoming Briefings</h2>
          <div className="space-y-4">
            {meetings.map((meeting, i) => (
              <motion.div
                key={meeting.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card variant="low" className="p-6 flex flex-col md:flex-row items-center gap-6 hover:border-tertiary-fixed/30 transition-all cursor-pointer group">
                  <div className="w-12 h-12 rounded-2xl bg-surface-container-highest/10 flex items-center justify-center shrink-0 group-hover:bg-tertiary-fixed group-hover:text-white transition-colors">
                    <Video className="w-6 h-6" />
                  </div>
                  <div className="flex-grow space-y-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-headline font-bold text-primary-container group-hover:text-tertiary-fixed transition-colors">{meeting.title}</h3>
                      <span className="text-[8px] font-bold uppercase px-2 py-0.5 rounded-full bg-tertiary-fixed/10 text-tertiary-fixed">
                        {meeting.type}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">
                      <div className="flex items-center gap-1"><Clock className="w-3 h-3" /> {meeting.time}</div>
                      <div className="flex items-center gap-1"><Users className="w-3 h-3" /> {meeting.attendees} Attendees</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button variant="secondary" size="sm">Join Briefing</Button>
                    <Button variant="secondary" size="sm" className="p-2 h-auto rounded-full">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* AI Synthesis Summary */}
        <div className="space-y-6">
          <h2 className="font-headline text-2xl font-extrabold text-primary-container tracking-tighter">Past Synthesis</h2>
          <div className="space-y-4">
            {pastMeetings.map((meeting, i) => (
              <Card key={i} variant="low" className="p-6 space-y-4 hover:border-tertiary-fixed/30 transition-all cursor-pointer group">
                <div className="flex items-center justify-between">
                  <div className="text-[10px] font-bold text-tertiary-fixed uppercase tracking-widest">{meeting.type}</div>
                  <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{meeting.date}</div>
                </div>
                <h3 className="font-headline font-bold text-primary-container group-hover:text-tertiary-fixed transition-colors leading-tight">{meeting.title}</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed italic">
                  "{meeting.summary}"
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <button className="text-[10px] font-bold text-tertiary-fixed uppercase tracking-widest hover:underline flex items-center gap-2">
                    <Play className="w-3 h-3" /> Watch Synthesis
                  </button>
                  <button className="text-[10px] font-bold text-tertiary-fixed uppercase tracking-widest hover:underline flex items-center gap-2">
                    <FileText className="w-3 h-3" /> View Brief
                  </button>
                </div>
              </Card>
            ))}
          </div>
          <Button variant="secondary" className="w-full">View All Past Synthesis <ArrowRight className="w-4 h-4 ml-2" /></Button>
        </div>
      </div>

      {/* AI Meeting Assistant CTA */}
      <Card variant="low" className="p-12 bg-primary-container text-on-primary-container space-y-8 relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Cpu className="w-8 h-8" />
              <h3 className="font-headline text-3xl font-extrabold tracking-tighter">AI Synthesis Assistant</h3>
            </div>
            <p className="text-on-primary-container/80 text-lg leading-relaxed">
              Our AI Assistant can automatically synthesize action items, sentiment signals, 
              and strategic decisions from your briefings. No more manual note-taking—just 
              pure architectural intelligence.
            </p>
            <div className="flex gap-4">
              <Button variant="machined" size="lg">Enable for All Briefings</Button>
              <Button variant="secondary" size="lg" className="bg-white/10 border-white/20 hover:bg-white/20 text-white">View Assistant Docs</Button>
            </div>
          </div>
          <div className="bg-white/5 p-8 rounded-[32px] border border-white/10 backdrop-blur-sm space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-tertiary-fixed/20 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-tertiary-fixed" />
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

export default Meetings;
