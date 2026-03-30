import React, { useState } from 'react';
import { Card, Button, Modal } from "@/src/components/ui-base";
import { 
  Shield, 
  Lock, 
  Mail, 
  Globe, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  Zap, 
  Users, 
  Slack, 
  Github, 
  ArrowLeft,
  Target,
  Activity,
  Award,
  Database,
  Briefcase,
  TrendingUp,
  Settings,
  MoreHorizontal,
  Search,
  Filter,
  Download,
  Info,
  UserX,
  FileText,
  Linkedin,
  MessageSquare,
  Share2,
  Loader2,
  ShieldCheck,
  Clock,
  RefreshCw
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { motion, AnimatePresence } from 'motion/react';

const OnboardingFlow = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    orgName: '',
    industry: '',
    size: '',
    integrations: [] as string[],
    focusAreas: [] as string[]
  });

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const toggleIntegration = (id: string) => {
    setFormData(prev => ({
      ...prev,
      integrations: prev.integrations.includes(id) 
        ? prev.integrations.filter(i => i !== id) 
        : [...prev.integrations, id]
    }));
  };

  const toggleFocusArea = (id: string) => {
    setFormData(prev => ({
      ...prev,
      focusAreas: prev.focusAreas.includes(id) 
        ? prev.focusAreas.filter(i => i !== id) 
        : [...prev.focusAreas, id]
    }));
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-10"
          >
            <div className="space-y-4">
              <h2 className="text-4xl font-headline font-extrabold text-primary-container">Welcome to Echelon AI</h2>
              <p className="text-on-surface-variant text-lg">Let's configure your organization's neural architecture.</p>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Organization Name</label>
                <input 
                  type="text" 
                  className="w-full bg-surface-container p-4 rounded-xl border border-surface-container-highest/20 text-primary-container font-bold"
                  placeholder="e.g. Acme Corp"
                  value={formData.orgName}
                  onChange={(e) => setFormData({...formData, orgName: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Industry</label>
                  <select className="w-full bg-surface-container p-4 rounded-xl border border-surface-container-highest/20 text-primary-container font-bold appearance-none">
                    <option>Technology</option>
                    <option>Finance</option>
                    <option>Healthcare</option>
                    <option>Manufacturing</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Org Size</label>
                  <select className="w-full bg-surface-container p-4 rounded-xl border border-surface-container-highest/20 text-primary-container font-bold appearance-none">
                    <option>1-50</option>
                    <option>51-200</option>
                    <option>201-1000</option>
                    <option>1000+</option>
                  </select>
                </div>
              </div>
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-10"
          >
            <div className="space-y-4">
              <h2 className="text-4xl font-headline font-extrabold text-primary-container">Connect Your Ecosystem</h2>
              <p className="text-on-surface-variant text-lg">Echelon AI synthesizes data from your existing tools to build a real-time organizational mirror.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { id: 'slack', name: 'Slack', icon: Slack, color: 'text-primary-container' },
                { id: 'github', name: 'GitHub', icon: Github, color: 'text-on-surface' },
                { id: 'google', name: 'Google Workspace', icon: Globe, color: 'text-tertiary-fixed' },
                { id: 'jira', name: 'Jira', icon: Database, color: 'text-on-surface-variant' }
              ].map((integration) => (
                <button
                  key={integration.id}
                  onClick={() => toggleIntegration(integration.id)}
                  className={cn(
                    "flex items-center gap-4 p-6 rounded-2xl border transition-all text-left",
                    formData.integrations.includes(integration.id)
                      ? "bg-primary-container text-white border-primary-container shadow-xl"
                      : "bg-surface-container-low text-on-surface-variant border-surface-container-highest/10 hover:border-tertiary-fixed/30"
                  )}
                >
                  <integration.icon className={cn("w-6 h-6", formData.integrations.includes(integration.id) ? "text-tertiary-fixed" : integration.color)} />
                  <span className="font-bold text-sm uppercase tracking-widest">{integration.name}</span>
                </button>
              ))}
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-10"
          >
            <div className="space-y-4">
              <h2 className="text-4xl font-headline font-extrabold text-primary-container">Define Focus Areas</h2>
              <p className="text-on-surface-variant text-lg">What strategic outcomes are most critical for your organization right now?</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { id: 'burnout', name: 'Burnout Prevention', icon: Activity },
                { id: 'churn', name: 'Churn Prediction', icon: UserX },
                { id: 'performance', name: 'Performance Velocity', icon: Zap },
                { id: 'succession', name: 'Succession Planning', icon: Award }
              ].map((area) => (
                <button
                  key={area.id}
                  onClick={() => toggleFocusArea(area.id)}
                  className={cn(
                    "flex items-center gap-4 p-6 rounded-2xl border transition-all text-left",
                    formData.focusAreas.includes(area.id)
                      ? "bg-primary-container text-white border-primary-container shadow-xl"
                      : "bg-surface-container-low text-on-surface-variant border-surface-container-highest/10 hover:border-tertiary-fixed/30"
                  )}
                >
                  <area.icon className={cn("w-6 h-6", formData.focusAreas.includes(area.id) ? "text-tertiary-fixed" : "text-on-surface-variant")} />
                  <span className="font-bold text-sm uppercase tracking-widest">{area.name}</span>
                </button>
              ))}
            </div>
          </motion.div>
        );
      case 4:
        return (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-10"
          >
            <div className="w-24 h-24 machined-satin rounded-[40px] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-12 h-12 text-tertiary-fixed" />
            </div>
            <div className="space-y-4">
              <h2 className="text-5xl font-headline font-extrabold text-primary-container">Neural Sync Complete</h2>
              <p className="text-on-surface-variant text-xl">Echelon AI is now initializing your organizational mirror. This process may take up to 24 hours to synthesize all data points.</p>
            </div>
            <div className="p-6 bg-surface-container-low rounded-3xl border border-surface-container-highest/10 max-w-md mx-auto">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2">
                <span className="text-on-surface-variant">Initialization Progress</span>
                <span className="text-primary-container">84%</span>
              </div>
              <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-tertiary-fixed w-[84%] animate-pulse"></div>
              </div>
            </div>
            <Button variant="machined" className="w-full max-w-sm">Enter Dashboard</Button>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-surface-container-lowest flex flex-col items-center justify-center p-6">
      <div className="max-w-3xl w-full">
        {/* Progress Bar */}
        {step < 4 && (
          <div className="flex gap-2 mb-12">
            {[1, 2, 3].map((s) => (
              <div 
                key={s} 
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-all duration-500",
                  step >= s ? "bg-tertiary-fixed" : "bg-surface-container-highest"
                )}
              ></div>
            ))}
          </div>
        )}

        <Card variant="lowest" className="p-12 shadow-2xl border border-surface-container-highest/10 relative overflow-hidden min-h-[500px] flex flex-col justify-center">
          {/* Background Decoration */}
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-tertiary-fixed/5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-primary-container/5 rounded-full blur-3xl"></div>
          
          <AnimatePresence mode="wait">
            {renderStep()}
          </AnimatePresence>

          {step < 4 && (
            <div className="flex justify-between mt-12 pt-12 border-t border-surface-container-highest/10">
              <Button variant="secondary" onClick={prevStep} disabled={step === 1}>
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </Button>
              <Button variant="machined" onClick={nextStep}>
                {step === 3 ? 'Finalize Setup' : 'Continue'} <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}
        </Card>
        
        <div className="mt-8 text-center">
          <p className="text-xs text-on-surface-variant font-bold uppercase tracking-[0.2em]">Echelon AI • Organizational Mirror v2.4</p>
        </div>
      </div>
    </div>
  );
};

export default OnboardingFlow;
