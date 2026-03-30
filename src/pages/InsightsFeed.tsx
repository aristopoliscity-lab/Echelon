import { useState, useEffect } from "react";
import { Card, Button, Modal } from "@/src/components/ui-base";
import { Zap, History, AlertTriangle, Info, CheckCircle2, ArrowRight, TrendingUp, Users, Loader2, Target, ShieldCheck } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useRealTimeSync } from "@/src/hooks/useRealTimeSync";
import { useFirestoreData, Insight } from "@/src/hooks/useFirestoreData";
import { useAuth } from "@/src/hooks/useAuth";
import { formatDistanceToNow } from "date-fns";

export default function InsightsFeed() {
  const { data: syncData } = useRealTimeSync();
  const { insights, loading: firestoreLoading } = useFirestoreData();
  const { user } = useAuth();
  const [inspectedNodes, setInspectedNodes] = useState<string[]>([]);
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([]);
  const [loading, setLoading] = useState<string | null>(null);
  const [showMatrix, setShowMatrix] = useState(false);
  const [liveUpdate, setLiveUpdate] = useState<{ title: string, desc: string } | null>(null);

  useEffect(() => {
    if (syncData) {
      setLiveUpdate({
        title: "Real-time Signal Detected",
        desc: `Performance index shifted to ${syncData.performanceIndex}. Velocity: ${syncData.velocity}%.`
      });
      const timer = setTimeout(() => setLiveUpdate(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [syncData]);

  const handleInspect = (id: string) => {
    setLoading(id);
    setTimeout(() => {
      setInspectedNodes(prev => [...prev, id]);
      setLoading(null);
    }, 1000);
  };

  const handleDismiss = (id: string) => {
    setDismissedAlerts(prev => [...prev, id]);
  };

  if (firestoreLoading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary-container animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-12 space-y-12 max-w-7xl mx-auto">
      <section>
        <span className="bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold uppercase tracking-[0.2em] px-2 py-1 rounded mb-4 inline-block">Live Analysis Engine</span>
        <h2 className="text-5xl font-headline font-extrabold tracking-tighter text-primary-container mb-2">AI Insights Feed</h2>
        <p className="text-on-surface-variant max-w-2xl text-lg">Real-time architectural precision applied to operational data streams. Discover the signals that define the echelon.</p>
        
        {liveUpdate && (
          <div className="mt-6 p-4 bg-tertiary-fixed/10 border border-tertiary-fixed/30 rounded-xl flex items-center gap-4 animate-in fade-in slide-in-from-top-4">
            <div className="w-10 h-10 bg-tertiary-fixed rounded-full flex items-center justify-center animate-pulse">
              <Zap className="w-5 h-5 text-on-tertiary-fixed" />
            </div>
            <div>
              <h4 className="font-bold text-primary-container">{liveUpdate.title}</h4>
              <p className="text-sm text-on-surface-variant">{liveUpdate.desc}</p>
            </div>
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
        {/* Left Column: What Changed? */}
        <div className="xl:col-span-4 space-y-8">
          <div className="flex items-center gap-3 mb-8">
            <History className="w-6 h-6 text-tertiary-fixed-dim" />
            <h3 className="text-xl font-headline font-bold tracking-tight">What Changed?</h3>
          </div>
          
          <div className="space-y-0">
            {insights.length === 0 ? (
              <p className="text-sm text-on-surface-variant italic">No insights detected yet.</p>
            ) : (
              insights.map((insight, i) => {
                const isInspected = inspectedNodes.includes(insight.id);
                const isInspecting = loading === insight.id;
                const timeAgo = formatDistanceToNow(new Date(insight.timestamp), { addSuffix: true });

                return (
                  <div key={insight.id} className="relative pl-8 pb-8 border-l-2 border-surface-container-highest/30 last:pb-0">
                    <div className={cn(
                      "absolute -left-[9px] top-0 w-4 h-4 rounded-full border-4 border-surface transition-colors",
                      i === 0 || isInspected ? "bg-tertiary-fixed" : "bg-surface-container-highest"
                    )}></div>
                    <Card variant="lowest" className={cn(
                      "p-5 hover:shadow-md transition-all",
                      isInspected && "border-l-4 border-tertiary-fixed bg-tertiary-fixed/5"
                    )}>
                      <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2 block">{timeAgo}</span>
                      <h4 className="font-bold text-primary-container mb-1">{insight.title}</h4>
                      <p className="text-sm text-on-surface-variant mb-4">{insight.content}</p>
                      {!isInspected && (
                        <button 
                          onClick={() => handleInspect(insight.id)}
                          disabled={isInspecting}
                          className="text-xs font-bold text-on-tertiary-fixed-variant hover:underline flex items-center gap-2"
                        >
                          {isInspecting ? <Loader2 className="w-3 h-3 animate-spin" /> : null}
                          {isInspecting ? "Inspecting..." : "Inspect Node"}
                        </button>
                      )}
                      {isInspected && (
                        <span className="text-[10px] font-bold text-tertiary-fixed uppercase flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Node Verified
                        </span>
                      )}
                    </Card>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: What Matters? */}
        <div className="xl:col-span-8 space-y-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-on-tertiary-container" />
              <h3 className="text-xl font-headline font-bold tracking-tight">What Matters?</h3>
            </div>
            <button 
              onClick={() => setShowMatrix(true)}
              className="text-sm font-bold text-on-tertiary-container flex items-center gap-1 hover:underline"
            >
              View Matrix <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* High Impact Insights */}
            {insights.filter(ins => ins.impact === 'High').slice(0, 3).map(insight => (
              <Card key={insight.id} variant="lowest" className={cn(
                "border-l-4 shadow-xl relative overflow-hidden group",
                insight.category === 'Risk' ? "border-error" : "border-tertiary-fixed"
              )}>
                <div className="absolute right-0 top-0 w-1/3 h-full opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
                  <TrendingUp className="w-64 h-64" />
                </div>
                <div className="relative z-10 p-5">
                  <div className="flex items-center gap-2 mb-4">
                    {insight.category === 'Risk' ? <AlertTriangle className="w-5 h-5 text-error" /> : <Zap className="w-5 h-5 text-tertiary-fixed" />}
                    <span className="text-xs font-bold tracking-widest uppercase text-on-surface-variant">{insight.category} Shift</span>
                  </div>
                  <h4 className="text-2xl font-headline font-extrabold mb-3">{insight.title}</h4>
                  <p className="text-on-surface-variant mb-6 text-lg max-w-xl">{insight.content}</p>
                  <div className="flex flex-wrap gap-4">
                    <Button variant="machined">Validate Weights</Button>
                    <Button variant="secondary" onClick={() => handleDismiss(insight.id)}>Dismiss Alert</Button>
                  </div>
                </div>
              </Card>
            ))}

            {/* Team Alignment */}
            <Card variant="low" className="shadow-sm border border-surface-container-highest/10">
              <div className="flex items-center gap-2 mb-6">
                <Users className="w-5 h-5 text-purple-500" />
                <span className="text-[10px] font-bold tracking-widest uppercase text-on-surface-variant">Team Alignment</span>
              </div>
              <h4 className="text-lg font-headline font-bold mb-2">Cross-Department Silos</h4>
              <p className="text-sm text-on-surface-variant mb-6">AI analysis of project documentation shows a 12% drop in shared terminology between Engineering and Product. Alignment risk is elevated.</p>
              <div className="h-12 w-full bg-surface-container rounded-lg flex items-center justify-between px-4">
                <span className="text-xs font-bold text-on-surface-variant">Risk Level</span>
                <span className="px-2 py-0.5 bg-error-container text-error text-[10px] font-black rounded uppercase">Elevated</span>
              </div>
            </Card>

            {/* Predictive Signal */}
            <Card variant="low" className="shadow-sm border border-surface-container-highest/10">
              <div className="flex items-center gap-2 mb-6">
                <Zap className="w-5 h-5 text-on-tertiary-container fill-current" />
                <span className="text-[10px] font-bold tracking-widest uppercase text-on-surface-variant">Predictive Signal</span>
              </div>
              <h4 className="text-lg font-headline font-bold mb-2">Emergent Pattern Detected</h4>
              <p className="text-sm text-on-surface-variant mb-6">The "Sigma Flow" pattern has emerged across four separate data verticals. Probability of high-impact outcome: 88%.</p>
              <button className="w-full py-2 bg-white text-on-tertiary-container border border-on-tertiary-container/20 rounded-lg font-bold text-xs hover:bg-surface-container transition-colors">Generate Executive Summary</button>
            </Card>

            {/* Instant Action */}
            <Card variant="glass" className="md:col-span-2 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4 text-on-tertiary-container fill-current" />
                  <span className="text-[10px] font-bold tracking-widest uppercase text-on-surface-variant">Instant Action</span>
                </div>
                <h4 className="text-xl font-headline font-bold mb-2">Optimize Latency Response</h4>
                <p className="text-sm text-on-surface-variant">Current API response times in the EU region are drifting. AI recommends rerouting through the Frankfurt mesh.</p>
              </div>
              <Button variant="machined" className="whitespace-nowrap rounded-full px-8">Execute Reroute</Button>
            </Card>
          </div>
        </div>
      </div>

      <Modal isOpen={showMatrix} onClose={() => setShowMatrix(false)} title="Intelligence Matrix Overview">
        <div className="space-y-8">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 bg-surface-container-low rounded-2xl border border-surface-container-highest/20 text-center">
              <Zap className="w-8 h-8 text-on-tertiary-container mx-auto mb-4 fill-current" />
              <p className="text-3xl font-black text-primary-container tracking-tighter">98.2</p>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mt-1">Confidence Index</p>
            </div>
            <div className="p-6 bg-surface-container-low rounded-2xl border border-surface-container-highest/20 text-center">
              <Target className="w-8 h-8 text-on-tertiary-container mx-auto mb-4" />
              <p className="text-3xl font-black text-primary-container tracking-tighter">14.2%</p>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mt-1">Projected ROI</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-headline font-bold text-primary-container flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-tertiary-fixed" />
              Architectural Stability
            </h4>
            <div className="space-y-4">
              {[
                { label: "Neural Convergence", value: 92 },
                { label: "Data Integrity", value: 99 },
                { label: "Operational Sync", value: 84 },
              ].map((m, i) => (
                <div key={i}>
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">
                    <span>{m.label}</span>
                    <span>{m.value}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                    <div className="h-full bg-tertiary-fixed" style={{ width: `${m.value}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-sm text-on-surface-variant leading-relaxed italic">
            "The matrix indicates a high-velocity shift in the APAC region. Recommend immediate focus on Team Delta's output modules to maintain global equilibrium."
          </p>
        </div>
      </Modal>
    </div>
  );
}

