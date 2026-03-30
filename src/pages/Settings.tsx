import React, { useState } from 'react';
import { Card, Button, Modal } from "@/src/components/ui-base";
import { 
  Settings as SettingsIcon, 
  User, 
  Shield, 
  Bell, 
  Database, 
  Zap, 
  Globe, 
  Lock, 
  CreditCard, 
  Users, 
  Slack, 
  Github, 
  Mail,
  CheckCircle2,
  AlertCircle,
  ChevronRight
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { motion } from 'motion/react';

const Settings = () => {
  const [activeSection, setActiveSection] = useState('profile');

  const sections = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'integrations', label: 'Integrations', icon: Zap },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'compliance', label: 'Compliance', icon: Lock }
  ];

  return (
    <div className="p-6 lg:p-12 space-y-12 max-w-7xl mx-auto">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <span className="text-on-surface-variant font-headline text-[0.6875rem] uppercase tracking-[0.2em] font-bold">Organization Control</span>
          <h2 className="text-5xl font-headline font-extrabold tracking-tighter text-primary-container mt-2">Settings</h2>
          <p className="text-on-surface-variant text-lg">Manage your organization's AI parameters, security protocols, and integration ecosystem.</p>
        </div>
        <div className="flex items-center gap-4 bg-surface-container p-4 rounded-2xl border border-surface-container-highest/20">
          <div className="text-right">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">System Status</p>
            <p className="text-2xl font-black text-tertiary-fixed">Operational</p>
          </div>
          <div className="w-12 h-12 machined-satin rounded-xl flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-tertiary-fixed" />
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Sidebar */}
        <div className="lg:col-span-3 space-y-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={cn(
                "w-full flex items-center justify-between p-4 rounded-2xl transition-all group",
                activeSection === section.id 
                  ? "bg-primary-container text-white shadow-xl" 
                  : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-highest/10"
              )}
            >
              <div className="flex items-center gap-4">
                <section.icon className={cn("w-5 h-5", activeSection === section.id ? "text-tertiary-fixed" : "text-on-surface-variant")} />
                <span className="font-bold text-sm uppercase tracking-widest">{section.label}</span>
              </div>
              <ChevronRight className={cn("w-4 h-4 transition-transform", activeSection === section.id ? "translate-x-1" : "opacity-0 group-hover:opacity-100")} />
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div className="lg:col-span-9">
          <Card variant="lowest" className="p-10 space-y-12 border border-surface-container-highest/10">
            {activeSection === 'profile' && (
              <div className="space-y-10">
                <h3 className="text-3xl font-headline font-extrabold text-primary-container">Profile Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Display Name</label>
                    <input type="text" className="w-full bg-surface-container p-4 rounded-xl border border-surface-container-highest/20 text-primary-container font-bold" defaultValue="Echelon City" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Email Address</label>
                    <input type="email" className="w-full bg-surface-container p-4 rounded-xl border border-surface-container-highest/20 text-primary-container font-bold" defaultValue="aristopoliscity@gmail.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Organization Name</label>
                    <input type="text" className="w-full bg-surface-container p-4 rounded-xl border border-surface-container-highest/20 text-primary-container font-bold" defaultValue="Echelon AI" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Role</label>
                    <input type="text" className="w-full bg-surface-container p-4 rounded-xl border border-surface-container-highest/20 text-primary-container font-bold" defaultValue="CEO & Founder" />
                  </div>
                </div>
                <div className="pt-6 border-t border-surface-container-highest/10">
                  <Button variant="machined">Save Profile Changes</Button>
                </div>
              </div>
            )}

            {activeSection === 'integrations' && (
              <div className="space-y-10">
                <h3 className="text-3xl font-headline font-extrabold text-primary-container">Ecosystem Integrations</h3>
                <div className="grid grid-cols-1 gap-6">
                  {[
                    { id: 'slack', name: 'Slack', icon: Slack, status: 'Connected', color: 'text-primary-container' },
                    { id: 'github', name: 'GitHub', icon: Github, status: 'Connected', color: 'text-on-surface' },
                    { id: 'google', name: 'Google Workspace', icon: Globe, status: 'Pending', color: 'text-tertiary-fixed' },
                    { id: 'jira', name: 'Jira', icon: Database, status: 'Disconnected', color: 'text-on-surface-variant' }
                  ].map((integration) => (
                    <div key={integration.id} className="flex items-center justify-between p-6 bg-surface-container-low rounded-2xl border border-surface-container-highest/10 group hover:border-tertiary-fixed/30 transition-all">
                      <div className="flex items-center gap-6">
                        <div className="w-14 h-14 machined-satin rounded-xl flex items-center justify-center">
                          <integration.icon className={cn("w-7 h-7", integration.color)} />
                        </div>
                        <div>
                          <h4 className="text-xl font-headline font-bold text-primary-container">{integration.name}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <div className={cn("w-2 h-2 rounded-full", 
                              integration.status === 'Connected' ? 'bg-tertiary-fixed' : 
                              integration.status === 'Pending' ? 'bg-on-tertiary-container' : 'bg-on-surface-variant'
                            )}></div>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">{integration.status}</span>
                          </div>
                        </div>
                      </div>
                      <Button variant="secondary" size="sm">Configure</Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === 'security' && (
              <div className="space-y-10">
                <h3 className="text-3xl font-headline font-extrabold text-primary-container">Security Protocols</h3>
                <div className="space-y-8">
                  <div className="p-6 bg-surface-container-low rounded-2xl border border-surface-container-highest/10 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 machined-satin rounded-xl flex items-center justify-center">
                        <Lock className="w-6 h-6 text-tertiary-fixed" />
                      </div>
                      <div>
                        <h4 className="font-bold text-primary-container">Two-Factor Authentication</h4>
                        <p className="text-xs text-on-surface-variant">Add an extra layer of security to your account.</p>
                      </div>
                    </div>
                    <Button variant="machined" size="sm">Enable 2FA</Button>
                  </div>
                  <div className="p-6 bg-surface-container-low rounded-2xl border border-surface-container-highest/10 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 machined-satin rounded-xl flex items-center justify-center">
                        <Globe className="w-6 h-6 text-on-tertiary-container" />
                      </div>
                      <div>
                        <h4 className="font-bold text-primary-container">Single Sign-On (SSO)</h4>
                        <p className="text-xs text-on-surface-variant">Configure SAML or OIDC for your organization.</p>
                      </div>
                    </div>
                    <Button variant="secondary" size="sm">Configure SSO</Button>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Settings;
