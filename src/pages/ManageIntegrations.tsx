import React from 'react';
import { Zap, Users, ArrowRight, CheckCircle2, Activity, Shield, Layers, Cpu, Search, Filter, MoreVertical, MessageSquare, Github, Database, Briefcase, Mail, Globe, Plus, Settings } from 'lucide-react';
import { Button, Card } from '../components/ui-base';
import { motion } from 'motion/react';

const ManageIntegrations = () => {
  const integrations = [
    { id: "1", name: "Slack", status: "Connected", lastSync: "2m ago", signals: "1.2k/day", icon: MessageSquare, type: "Communication" },
    { id: "2", name: "Microsoft Teams", status: "Connected", lastSync: "5m ago", signals: "850/day", icon: MessageSquare, type: "Communication" },
    { id: "3", name: "GitHub", status: "Connected", lastSync: "10m ago", signals: "450/day", icon: Github, type: "Engineering" },
    { id: "4", name: "Jira", status: "Connected", lastSync: "15m ago", signals: "320/day", icon: Briefcase, type: "Engineering" },
    { id: "5", name: "Salesforce", status: "Pending", lastSync: "N/A", signals: "0/day", icon: Database, type: "Revenue" },
    { id: "6", name: "HubSpot", status: "Disconnected", lastSync: "2d ago", signals: "0/day", icon: Database, type: "Revenue" },
  ];

  return (
    <div className="p-6 lg:p-12 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Data Sync & Connectivity</span>
          <h1 className="text-4xl font-headline font-extrabold tracking-tighter text-primary-container">Manage Integrations</h1>
          <p className="text-on-surface-variant text-lg">Connect and orchestrate your organizational signal streams.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm">View API Logs</Button>
          <Button variant="machined" size="sm" className="flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add Integration
          </Button>
        </div>
      </div>

      {/* Integration Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Active Integrations", value: "4 Connected", icon: Zap, color: "text-tertiary-fixed" },
          { label: "Daily Signal Volume", value: "2.8k Signals", icon: Activity, color: "text-tertiary-fixed" },
          { label: "System Health", value: "99.9% Uptime", icon: Shield, color: "text-tertiary-fixed" },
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

      {/* Integration Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map((integration, i) => (
          <motion.div
            key={integration.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card variant="low" className="p-8 space-y-6 hover:border-tertiary-fixed/30 transition-all cursor-pointer group relative overflow-hidden">
              <div className="flex items-start justify-between">
                <div className="w-14 h-14 rounded-2xl bg-surface-container-highest/10 flex items-center justify-center group-hover:bg-tertiary-fixed group-hover:text-white transition-colors duration-500">
                  <integration.icon className="w-7 h-7" />
                </div>
                <div className={cn("text-[8px] font-bold uppercase px-3 py-1 rounded-full border", 
                  integration.status === 'Connected' ? 'text-tertiary-fixed border-tertiary-fixed/30 bg-tertiary-fixed/5' : 
                  integration.status === 'Pending' ? 'text-on-surface-variant border-surface-container-highest/30 bg-surface-container-highest/5' : 
                  'text-error border-error/30 bg-error/5'
                )}>
                  {integration.status}
                </div>
              </div>
              
              <div className="space-y-1">
                <h3 className="font-headline font-bold text-primary-container group-hover:text-tertiary-fixed transition-colors text-xl">{integration.name}</h3>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{integration.type}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-surface-container-highest/10">
                <div className="space-y-1">
                  <div className="text-[8px] font-bold text-on-surface-variant uppercase tracking-widest">Last Sync</div>
                  <div className="text-xs font-bold text-primary-container">{integration.lastSync}</div>
                </div>
                <div className="space-y-1 text-right">
                  <div className="text-[8px] font-bold text-on-surface-variant uppercase tracking-widest">Daily Signals</div>
                  <div className="text-xs font-bold text-primary-container">{integration.signals}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4">
                <Button variant="secondary" size="sm" className="flex-grow">Configure</Button>
                <Button variant="secondary" size="sm" className="p-2 h-auto rounded-xl">
                  <Settings className="w-4 h-4" />
                </Button>
              </div>

              <div className={cn("absolute left-0 top-0 w-1 h-full", 
                integration.status === 'Connected' ? 'bg-tertiary-fixed' : 
                integration.status === 'Pending' ? 'bg-on-surface-variant/30' : 
                'bg-error'
              )} />
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Custom Integration CTA */}
      <Card variant="low" className="p-12 bg-surface-container-lowest border border-surface-container-highest/10 text-center space-y-8">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-tertiary-fixed/10 flex items-center justify-center mx-auto">
            <Globe className="w-8 h-8 text-tertiary-fixed" />
          </div>
          <h2 className="font-headline text-3xl font-extrabold text-primary-container tracking-tighter">Custom Intelligence Connectors</h2>
          <p className="text-on-surface-variant text-lg leading-relaxed">
            Need to connect a proprietary data stream? Our Intelligence Architects can build 
            custom connectors for your unique organizational signals. Unify your entire 
            strategic oversight into a single source of truth.
          </p>
          <div className="flex justify-center gap-4">
            <Button variant="machined" size="lg">Contact Architecture Team</Button>
            <Button variant="secondary" size="lg">View API Docs</Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

export default ManageIntegrations;
