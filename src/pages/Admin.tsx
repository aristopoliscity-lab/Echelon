import React, { useState } from 'react';
import { Card, Button, Modal } from "@/src/components/ui-base";
import { 
  Shield, 
  Users, 
  Activity, 
  Database, 
  Zap, 
  Settings, 
  Lock, 
  Globe, 
  AlertCircle, 
  CheckCircle2, 
  TrendingUp, 
  MoreHorizontal,
  ArrowRight,
  Search,
  Filter,
  Download
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { motion } from 'motion/react';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { label: "Active Users", value: "1,242", trend: "+12%", icon: Users, color: "text-primary-container" },
    { label: "AI Inferences", value: "842k", trend: "+42%", icon: Zap, color: "text-tertiary-fixed" },
    { label: "System Health", value: "99.9%", trend: "Stable", icon: Activity, color: "text-on-tertiary-container" },
    { label: "Data Ingested", value: "4.2 TB", trend: "+8%", icon: Database, color: "text-on-surface" }
  ];

  const recentUsers = [
    { name: "Alex Rivera", email: "alex@echelon.ai", role: "Admin", status: "Active", lastActive: "2m ago" },
    { name: "Jordan Smith", email: "jordan@echelon.ai", role: "Editor", status: "Active", lastActive: "15m ago" },
    { name: "Sam Wilson", email: "sam@echelon.ai", role: "Viewer", status: "Inactive", lastActive: "2d ago" },
    { name: "Sarah Chen", email: "sarah@echelon.ai", role: "Admin", status: "Active", lastActive: "1h ago" }
  ];

  return (
    <div className="p-6 lg:p-12 space-y-12 max-w-7xl mx-auto">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <span className="bg-error text-white text-[10px] font-bold uppercase tracking-[0.2em] px-2 py-1 rounded mb-4 inline-block">Admin Terminal</span>
          <h2 className="text-5xl font-headline font-extrabold tracking-tighter text-primary-container mt-2">System Administration</h2>
          <p className="text-on-surface-variant text-lg">Global control over organizational data, user permissions, and AI model parameters.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="machined"><Download className="w-4 h-4 mr-2" /> Export Logs</Button>
          <Button variant="secondary"><Settings className="w-4 h-4 mr-2" /> System Config</Button>
        </div>
      </section>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} variant="lowest" className="p-6 border border-surface-container-highest/10">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 machined-satin rounded-xl flex items-center justify-center">
                <stat.icon className={cn("w-5 h-5", stat.color)} />
              </div>
              <span className={cn("text-[10px] font-bold px-2 py-1 rounded", 
                stat.trend.startsWith('+') ? 'bg-tertiary-fixed/10 text-tertiary-fixed' : 'bg-surface-container-highest text-on-surface-variant'
              )}>{stat.trend}</span>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">{stat.label}</p>
            <p className="text-3xl font-black text-primary-container">{stat.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
        {/* User Management */}
        <Card variant="low" className="xl:col-span-8 p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <h3 className="text-2xl font-headline font-extrabold text-primary-container">User Management</h3>
            <div className="flex gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                <input type="text" placeholder="Search users..." className="pl-10 pr-4 py-2 bg-surface-container-lowest border border-surface-container-highest/20 rounded-xl text-sm font-bold text-primary-container" />
              </div>
              <Button variant="secondary" size="sm"><Filter className="w-4 h-4" /></Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left border-b border-surface-container-highest/10">
                  <th className="pb-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">User</th>
                  <th className="pb-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Role</th>
                  <th className="pb-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Status</th>
                  <th className="pb-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Last Active</th>
                  <th className="pb-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-highest/10">
                {recentUsers.map((user, i) => (
                  <tr key={i} className="group hover:bg-surface-container-highest/5 transition-colors">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center text-xs font-bold text-primary-container">
                          {user.name[0]}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-primary-container">{user.name}</p>
                          <p className="text-[10px] text-on-surface-variant">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">{user.role}</span>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <div className={cn("w-1.5 h-1.5 rounded-full", user.status === 'Active' ? 'bg-tertiary-fixed' : 'bg-on-surface-variant')}></div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">{user.status}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">{user.lastActive}</span>
                    </td>
                    <td className="py-4 text-right">
                      <Button variant="secondary" size="sm"><MoreHorizontal className="w-4 h-4" /></Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Button variant="secondary" className="w-full mt-10">View All Users</Button>
        </Card>

        {/* System Logs */}
        <div className="xl:col-span-4 space-y-8">
          <Card variant="lowest" className="p-8 border border-surface-container-highest/10">
            <h3 className="text-xl font-headline font-bold mb-8">Critical System Logs</h3>
            <div className="space-y-6">
              {[
                { type: 'security', msg: 'Failed login attempt from 192.168.1.1', time: '2m ago', color: 'text-error' },
                { type: 'system', msg: 'Database migration completed', time: '15m ago', color: 'text-tertiary-fixed' },
                { type: 'auth', msg: 'New SSO provider configured', time: '1h ago', color: 'text-primary-container' },
                { type: 'ai', msg: 'Model Echelon-9 updated to v2.4', time: '4h ago', color: 'text-on-tertiary-container' }
              ].map((log, i) => (
                <div key={i} className="flex items-start gap-4 group">
                  <div className={cn("w-2 h-2 rounded-full mt-1.5 shrink-0", log.color.replace('text-', 'bg-'))}></div>
                  <div>
                    <p className="text-sm font-bold text-primary-container group-hover:text-tertiary-fixed transition-colors">{log.msg}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[8px] font-bold uppercase tracking-widest text-on-surface-variant">{log.type}</span>
                      <span className="text-[8px] font-bold uppercase tracking-widest text-on-surface-variant opacity-50">•</span>
                      <span className="text-[8px] font-bold uppercase tracking-widest text-on-surface-variant">{log.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="secondary" className="w-full mt-10" size="sm">View Audit Trail</Button>
          </Card>

          <Card variant="ai" className="p-8">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-on-tertiary-container fill-current" />
              <span className="text-[10px] font-bold tracking-widest uppercase text-on-surface-variant">Admin AI Insight</span>
            </div>
            <h4 className="text-lg font-headline font-bold mb-4">Anomalous Activity</h4>
            <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
              Detected unusual data export volume from <span className="text-primary-container font-bold">Marketing Hub</span>. AI recommends temporary restriction of bulk export permissions.
            </p>
            <Button variant="machined" size="sm" className="w-full">Apply Restriction</Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Admin;
