import { Card, Button, Modal } from "@/src/components/ui-base";
import { useState, useEffect } from "react";
import { Zap, Target, Users, TrendingUp, CheckCircle2, Clock, ArrowRight, ShieldCheck, Award, Loader2, Info } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useRealTimeSync } from "@/src/hooks/useRealTimeSync";
import { useFirestoreData, Decision } from "@/src/hooks/useFirestoreData";
import { useAuth } from "@/src/hooks/useAuth";

export default function DecisionEngine() {
  const { data: syncData } = useRealTimeSync();
  const { decisions, loading: firestoreLoading, updateDecisionStatus } = useFirestoreData();
  const { user } = useAuth();
  const [deploying, setDeploying] = useState<string | null>(null);
  const [selectedAnalysis, setSelectedAnalysis] = useState<any | null>(null);

  const handleDeploy = async (id: string) => {
    setDeploying(id);
    try {
      await updateDecisionStatus(id, 'In Progress');
      // Simulate deployment delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      await updateDecisionStatus(id, 'Completed');
    } catch (err) {
      console.error("Deployment failed:", err);
    } finally {
      setDeploying(null);
    }
  };

  const openAnalysis = (rec: Decision) => {
    setSelectedAnalysis(rec);
  };

  if (firestoreLoading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary-container animate-spin" />
      </div>
    );
  }

  const pendingDecisions = decisions.filter(d => d.status === 'Pending');
  const activeDecisions = decisions.filter(d => d.status !== 'Archived');

  return (
    <div className="p-6 lg:p-12 space-y-12 max-w-7xl mx-auto">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <span className="bg-primary-container text-white text-[10px] font-bold uppercase tracking-[0.2em] px-2 py-1 rounded mb-4 inline-block">Strategic Orchestration</span>
          <h2 className="text-5xl font-headline font-extrabold tracking-tighter text-primary-container mb-2">AI Decision Engine</h2>
          <p className="text-on-surface-variant text-lg">Automated recommendations synthesized from global organizational signals. High-impact actions ready for deployment.</p>
        </div>
        <div className="flex items-center gap-4 bg-surface-container p-4 rounded-2xl border border-surface-container-highest/20">
          <div className="text-right">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Intelligence Confidence</p>
            <p className="text-2xl font-black text-on-tertiary-container">{syncData ? (98.2 + (Math.random() * 0.5 - 0.25)).toFixed(1) : "98.2"}%</p>
          </div>
          <div className="w-12 h-12 machined-satin rounded-xl flex items-center justify-center">
            <ShieldCheck className="w-6 h-6 text-tertiary-fixed" />
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
        {/* Pending Analysis */}
        <div className="xl:col-span-4 space-y-6">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="w-5 h-5 text-on-surface-variant" />
            <h3 className="text-xl font-headline font-bold tracking-tight">Pending Analysis</h3>
          </div>
          
          {pendingDecisions.length === 0 ? (
            <p className="text-sm text-on-surface-variant italic">No pending analysis.</p>
          ) : (
            pendingDecisions.map((item, i) => (
              <Card key={item.id} variant="lowest" className="p-5 border border-surface-container-highest/10">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-bold text-primary-container text-sm">{item.title}</h4>
                  <span className="text-[9px] font-black uppercase tracking-widest text-on-tertiary-container">{item.status}</span>
                </div>
                <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-tertiary-fixed transition-all duration-500" style={{ width: `65%` }}></div>
                </div>
              </Card>
            ))
          )}
          
          <div className="p-6 bg-surface-container-low rounded-xl border border-dashed border-surface-container-highest text-center">
            <p className="text-xs text-on-surface-variant font-medium mb-4">Request custom simulation for specific organizational shifts.</p>
            <Button variant="secondary" size="sm" className="w-full">Initialize Simulation</Button>
          </div>
        </div>

        {/* Recommendations */}
        <div className="xl:col-span-8 space-y-8">
          <div className="flex items-center gap-3 mb-6">
            <Zap className="w-6 h-6 text-on-tertiary-container fill-current" />
            <h3 className="text-xl font-headline font-bold tracking-tight">Active Recommendations</h3>
          </div>

          <div className="space-y-6">
            {activeDecisions.length === 0 ? (
              <p className="text-sm text-on-surface-variant italic">No active recommendations.</p>
            ) : (
              activeDecisions.map((rec, i) => {
                const isDeployed = rec.status === 'Completed';
                const isDeploying = deploying === rec.id;
                const Icon = rec.priority === 'Critical' ? Target : (rec.priority === 'High' ? Users : Award);

                return (
                  <Card key={rec.id} variant="lowest" className={cn(
                    "group border transition-all duration-300",
                    isDeployed ? "border-tertiary-fixed bg-tertiary-fixed/5" : "border-surface-container-highest/10 hover:shadow-xl"
                  )}>
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 bg-tertiary-fixed/10")}>
                        <Icon className={cn("w-8 h-8 text-on-tertiary-container")} />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">{rec.priority} Priority</span>
                          <span className="px-2 py-0.5 bg-primary-container text-white text-[9px] font-bold rounded uppercase">Status: {rec.status}</span>
                          {isDeployed && (
                            <span className="px-2 py-0.5 bg-tertiary-fixed text-on-tertiary-fixed text-[9px] font-bold rounded uppercase flex items-center gap-1">
                              <CheckCircle2 className="w-2 h-2" /> Deployed
                            </span>
                          )}
                        </div>
                        <h4 className="text-xl font-headline font-extrabold text-primary-container mb-3">{rec.title}</h4>
                        <p className="text-sm text-on-surface-variant leading-relaxed mb-6">{rec.description}</p>
                        <div className="flex gap-3">
                          <Button 
                            variant={isDeployed ? "secondary" : "machined"} 
                            size="sm" 
                            onClick={() => !isDeployed && handleDeploy(rec.id)}
                            disabled={isDeploying || isDeployed}
                          >
                            {isDeploying ? (
                              <span className="flex items-center gap-2">
                                <Loader2 className="w-4 h-4 animate-spin" /> Deploying...
                              </span>
                            ) : isDeployed ? "Action Complete" : "Deploy Action"}
                          </Button>
                          <Button variant="secondary" size="sm" onClick={() => openAnalysis(rec)}>View Full Analysis</Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })
            )}
          </div>
        </div>
      </div>

      <Modal 
        isOpen={!!selectedAnalysis} 
        onClose={() => setSelectedAnalysis(null)} 
        title={`Strategic Analysis: ${selectedAnalysis?.title}`}
      >
        <div className="space-y-6">
          <div className="flex items-center gap-4 p-4 bg-surface-container-low rounded-xl border border-surface-container-highest/20">
            <div className={cn(
              "w-12 h-12 rounded-lg flex items-center justify-center bg-tertiary-fixed/10"
            )}>
              {selectedAnalysis?.priority === 'Critical' ? <Target className="w-6 h-6 text-on-tertiary-container" /> : <Zap className="w-6 h-6 text-on-tertiary-container" />}
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">{selectedAnalysis?.type || "Strategic Action"}</p>
              <p className="text-lg font-bold text-primary-container">{selectedAnalysis?.impact || "High"} Impact Recommendation</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-headline font-bold text-primary-container flex items-center gap-2">
              <Info className="w-4 h-4 text-on-tertiary-container" />
              Executive Summary
            </h4>
            <p className="text-on-surface-variant leading-relaxed">
              {selectedAnalysis?.description || "Our neural engine has identified a high-confidence correlation between this action and organizational velocity."}
              {selectedAnalysis?.roi && (
                <span> The proposed action is expected to yield a {selectedAnalysis.roi} improvement within the next sprint cycle.</span>
              )}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-surface-container-lowest rounded-xl border border-surface-container-highest/10">
              <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-1">Confidence Score</p>
              <p className="text-xl font-black text-on-tertiary-container">{selectedAnalysis?.confidence || 98.4}%</p>
            </div>
            <div className="p-4 bg-surface-container-lowest rounded-xl border border-surface-container-highest/10">
              <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-1">Implementation Risk</p>
              <p className="text-xl font-black text-error">Low</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-headline font-bold text-primary-container">Architectural Impact</h4>
            <ul className="space-y-2">
              {[
                "Stabilization of critical project nodes",
                "Reduction in cross-departmental friction",
                "Optimization of resource allocation efficiency"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-on-surface-variant">
                  <CheckCircle2 className="w-4 h-4 text-tertiary-fixed" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Modal>
    </div>
  );
}

