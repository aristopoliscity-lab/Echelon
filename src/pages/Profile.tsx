import { useState } from "react";
import { Card, Button, Modal } from "@/src/components/ui-base";
import { Zap, TrendingUp, Target, Award, ShieldAlert, MessageSquare, Mail, Linkedin, Twitter, Loader2, CheckCircle2, FileText, ShieldCheck, Database, LogOut } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useAuth } from "@/src/hooks/useAuth";
import { useFirestoreData } from "@/src/hooks/useFirestoreData";

export default function Profile() {
  const { user, logout } = useAuth();
  const { seedData, insights, decisions } = useFirestoreData();
  const [generatingReport, setGeneratingReport] = useState(false);
  const [reportGenerated, setReportGenerated] = useState(false);
  const [showBrief, setShowBrief] = useState(false);
  const [seeding, setSeeding] = useState(false);

  const handleGenerateReport = () => {
    setGeneratingReport(true);
    setTimeout(() => {
      setGeneratingReport(false);
      setReportGenerated(true);
    }, 2000);
  };

  const handleSeed = async () => {
    setSeeding(true);
    await seedData();
    setSeeding(false);
  };

  if (!user) return null;

  return (
    <div className="p-6 lg:p-12 space-y-12 max-w-6xl mx-auto">
      {/* Header / Identity */}
      <section className="flex flex-col md:flex-row items-center md:items-start gap-10">
        <div className="relative group cursor-pointer">
          <div className="w-48 h-48 rounded-2xl overflow-hidden border-4 border-surface-container-highest shadow-2xl transition-transform group-hover:scale-[1.02]">
            <img 
              src={user.photoURL || "https://picsum.photos/seed/profile/400/400"} 
              alt={user.displayName} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-4 -right-4 w-12 h-12 machined-satin rounded-xl flex items-center justify-center border-4 border-surface shadow-lg group-hover:rotate-12 transition-transform">
            <Zap className="w-6 h-6 text-tertiary-fixed fill-current" />
          </div>
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-headline font-extrabold tracking-tighter text-primary-container">{user.displayName}</h1>
              <p className="text-lg text-on-tertiary-container font-headline font-bold mt-1">{user.role === 'admin' ? 'System Administrator' : user.role} • Echelon-9 Certified</p>
            </div>
            <div className="flex gap-2 justify-center md:justify-start">
              <Button variant="machined" onClick={() => setShowBrief(true)}>Executive Brief</Button>
              <Button variant="secondary" size="sm" className="p-2 aspect-square" onClick={logout} title="Sign Out">
                <LogOut className="w-4 h-4 text-error" />
              </Button>
            </div>
          </div>
          
          <p className="text-on-surface-variant leading-relaxed max-w-2xl mb-8">
            Strategic leader within the Echelon network. {user.displayName} oversees critical organizational nodes, maintaining high efficiency ratings across all assigned sectors.
          </p>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-6">
            <div className="flex items-center gap-2 text-on-surface-variant hover:text-primary-container transition-colors cursor-pointer group">
              <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold uppercase tracking-widest">{user.email}</span>
            </div>
            {user.role === 'admin' && (
              <Button 
                variant="machined" 
                size="sm" 
                className="flex items-center gap-2"
                onClick={handleSeed}
                disabled={seeding || (insights.length > 0 && decisions.length > 0)}
              >
                <Database className="w-4 h-4" />
                {seeding ? "Seeding..." : (insights.length > 0 ? "Database Populated" : "Seed Initial Data")}
              </Button>
            )}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Intelligence Layer Stats */}
        <div className="lg:col-span-8 space-y-8">
          <div className="flex items-center gap-3 mb-6">
            <Zap className="w-6 h-6 text-on-tertiary-container fill-current" />
            <h2 className="text-2xl font-headline font-extrabold tracking-tight">Executive Intelligence</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card variant="lowest" className="border-l-4 border-tertiary-fixed hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-on-tertiary-container" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Performance Velocity</span>
              </div>
              <div className="text-3xl font-black text-primary-container tracking-tighter">94.2</div>
              <p className="text-[10px] text-on-tertiary-container font-bold mt-1">Top 2% Globally</p>
            </Card>
            <Card variant="lowest" className="border-l-4 border-tertiary-fixed hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-on-tertiary-container" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Impact Quotient</span>
              </div>
              <div className="text-3xl font-black text-primary-container tracking-tighter">8.9</div>
              <p className="text-[10px] text-on-tertiary-container font-bold mt-1">Strategic Multiplier</p>
            </Card>
            <Card variant="lowest" className="border-l-4 border-tertiary-fixed hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-4 h-4 text-on-tertiary-container" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Leadership Index</span>
              </div>
              <div className="text-3xl font-black text-primary-container tracking-tighter">Gold</div>
              <p className="text-[10px] text-on-tertiary-container font-bold mt-1">Elite Tier Status</p>
            </Card>
          </div>

          <Card variant="low" className="p-8">
            <h3 className="text-xl font-headline font-bold mb-8">AI Risk Matrix (Intelligence Layer)</h3>
            <div className="space-y-8">
              {[
                { label: "Burnout Probability", value: 12, color: "bg-tertiary-fixed" },
                { label: "Strategic Alignment", value: 98, color: "bg-on-tertiary-container" },
                { label: "Innovation Output", value: 85, color: "bg-tertiary-fixed-dim" },
                { label: "Retention Risk", value: 5, color: "bg-tertiary-fixed" },
              ].map((risk, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">{risk.label}</span>
                    <span className="text-sm font-black text-primary-container">{risk.value}%</span>
                  </div>
                  <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                    <div className={cn("h-full transition-all duration-1000", risk.color)} style={{ width: `${risk.value}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Sidebar Insights */}
        <div className="lg:col-span-4 space-y-8">
          <Card variant="ai" className="h-full">
            <div className="flex items-center gap-2 mb-6">
              <Zap className="w-4 h-4 text-on-tertiary-container fill-current" />
              <span className="text-[10px] font-bold tracking-widest uppercase text-on-surface-variant">Next-Phase Predictions</span>
            </div>
            
            <div className="space-y-8">
              <div className="p-4 bg-surface-container-low rounded-xl border border-surface-container-highest/10">
                <h4 className="font-bold text-primary-container mb-2">Promotion Readiness</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">Sarah is currently 92% ready for a <span className="text-on-tertiary-container font-bold">SVP Architecture</span> role. AI recommends a focus on cross-departmental financial modeling to reach 100%.</p>
              </div>
              
              <div className="p-4 bg-surface-container-low rounded-xl border border-surface-container-highest/10">
                <h4 className="font-bold text-primary-container mb-2">Feedback Synthesis</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">Direct reports consistently highlight Sarah's "Architectural Clarity" as her primary strength. 48% of feedback mentions "Strategic Calm".</p>
              </div>
              
              <div className="p-4 bg-error-container/20 rounded-xl border border-error/10">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldAlert className="w-4 h-4 text-error" />
                  <h4 className="font-bold text-error">Critical Observation</h4>
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed">Sarah's "Deep Work" sessions have decreased by 20% this month. Risk of tactical saturation is rising.</p>
              </div>
            </div>
            
            <Button 
              variant={reportGenerated ? "secondary" : "machined"} 
              className="w-full mt-10 flex items-center justify-center gap-2"
              onClick={handleGenerateReport}
              disabled={generatingReport || reportGenerated}
            >
              {generatingReport ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              {generatingReport ? "Synthesizing..." : reportGenerated ? "Report Ready" : "Generate Full Report"}
              {reportGenerated && <CheckCircle2 className="w-4 h-4" />}
            </Button>
            {reportGenerated && (
              <p className="text-[10px] text-center mt-2 text-on-surface-variant font-bold uppercase tracking-widest">Available in your secure vault</p>
            )}
          </Card>
        </div>
      </div>

      <Modal isOpen={showBrief} onClose={() => setShowBrief(false)} title={`Executive Brief: ${user.displayName}`}>
        <div className="space-y-8">
          <div className="flex items-center gap-4 p-6 bg-surface-container-low rounded-2xl border border-surface-container-highest/20">
            <div className="w-16 h-16 rounded-xl overflow-hidden shadow-lg">
              <img 
                src={user.photoURL || "https://picsum.photos/seed/profile/400/400"} 
                alt={user.displayName} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h4 className="text-xl font-headline font-bold text-primary-container">{user.displayName}</h4>
              <p className="text-sm text-on-tertiary-container font-bold">{user.role === 'admin' ? 'System Administrator' : user.role}</p>
            </div>
          </div>

          <div className="space-y-6">
            <section>
              <h5 className="font-headline font-bold text-primary-container mb-2 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-tertiary-fixed" />
                Strategic Summary
              </h5>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Sarah is a high-velocity leader with a primary focus on architectural scaling. 
                Her current Echelon-9 certification reflects her ability to manage complex, 
                distributed systems with 98.4% efficiency.
              </p>
            </section>

            <section>
              <h5 className="font-headline font-bold text-primary-container mb-2 flex items-center gap-2">
                <Target className="w-4 h-4 text-on-tertiary-container" />
                Key Achievements (Q1)
              </h5>
              <ul className="space-y-2">
                {[
                  "Reduced global latency by 14% through mesh optimization.",
                  "Successfully integrated 400+ new nodes into the core infrastructure.",
                  "Maintained a 94.2 Performance Velocity rating across all teams."
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-on-surface-variant">
                    <CheckCircle2 className="w-4 h-4 text-tertiary-fixed" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="p-4 bg-tertiary-fixed/5 rounded-xl border border-tertiary-fixed/20">
            <p className="text-xs text-on-surface-variant leading-relaxed italic">
              "Sarah's leadership has been instrumental in our transition to the Echelon Intelligence Layer. Her architectural clarity is a primary strategic asset."
            </p>
          </div>
        </div>
      </Modal>
    </div>
  );
}

