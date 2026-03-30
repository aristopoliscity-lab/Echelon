import { useState, useEffect } from "react";
import { Card, Button, Modal } from "@/src/components/ui-base";
import { Users, Target, Zap, TrendingUp, MessageSquare, Share2, MoreHorizontal, Loader2, CheckCircle2, ShieldCheck, Clock, RefreshCw } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useRealTimeSync } from "@/src/hooks/useRealTimeSync";

export default function TeamAnalytics() {
  const { data: syncData } = useRealTimeSync();
  const [isSyncing, setIsSyncing] = useState(false);
  const [synced, setSynced] = useState(false);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [showMitigation, setShowMitigation] = useState(false);

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setSynced(true);
    }, 2000);
  };

  return (
    <div className="p-6 lg:p-10 space-y-10 max-w-screen-2xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-on-surface-variant font-headline text-[0.6875rem] uppercase tracking-[0.2em] font-bold">Performance Architecture</span>
          <h1 className="text-4xl lg:text-5xl font-headline font-extrabold tracking-tighter text-primary-container mt-2">Team Analytics</h1>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant={synced ? "secondary" : "machined"} 
            onClick={handleSync} 
            disabled={isSyncing || synced}
            className="flex items-center gap-2"
          >
            {isSyncing ? <Loader2 className="w-4 h-4 animate-spin" /> : synced ? <CheckCircle2 className="w-4 h-4" /> : null}
            {isSyncing ? "Syncing HRIS..." : synced ? "HRIS Synced" : "Sync HRIS"}
          </Button>
          <Button variant="secondary">Optimize Structure</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Efficiency Metric */}
        <Card variant="lowest" className="flex flex-col hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 machined-satin rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-tertiary-fixed fill-current" />
            </div>
            <h3 className="font-headline font-bold text-lg">Efficiency</h3>
          </div>
          <div className="flex items-end gap-2 mb-4">
            <span className="text-5xl font-extrabold text-primary-container">{syncData?.efficiency || 94}%</span>
            <span className="text-tertiary-fixed-dim font-bold text-sm mb-1">+4.2%</span>
          </div>
          <p className="text-sm text-on-surface-variant mb-8">Output-to-resource ratio is trending at optimal levels for the current sprint cycle.</p>
          <div className="mt-auto h-2 w-full bg-surface-container rounded-full overflow-hidden">
            <div className="h-full bg-tertiary-fixed transition-all duration-1000" style={{ width: `${syncData?.efficiency || 94}%` }}></div>
          </div>
        </Card>

        {/* Effectiveness Metric */}
        <Card variant="lowest" className="flex flex-col hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 machined-satin rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-tertiary-fixed" />
            </div>
            <h3 className="font-headline font-bold text-lg">Effectiveness</h3>
          </div>
          <div className="flex items-end gap-2 mb-4">
            <span className="text-5xl font-extrabold text-primary-container">82%</span>
            <span className="text-error font-bold text-sm mb-1">-1.5%</span>
          </div>
          <p className="text-sm text-on-surface-variant mb-8">Strategic alignment on key OKRs has dipped slightly due to cross-departmental friction.</p>
          <div className="mt-auto h-2 w-full bg-surface-container rounded-full overflow-hidden">
            <div className="h-full bg-on-tertiary-container w-[82%] transition-all duration-1000"></div>
          </div>
        </Card>

        {/* Strategic AI Observation */}
        <Card variant="ai" className="flex flex-col hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-4 h-4 text-on-tertiary-container fill-current" />
            <span className="text-[10px] font-bold tracking-widest uppercase text-on-surface-variant">Strategic AI Observation</span>
          </div>
          <h3 className="text-xl font-headline font-bold mb-4">Velocity Trends</h3>
          <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
            The <span className="text-on-tertiary-container font-bold">Engineering Hub</span> is showing signs of "Model Fatigue". AI recommends a 48-hour cooldown period or resource rotation to prevent burnout.
          </p>
          <Button variant="machined" size="sm" className="mt-auto w-full" onClick={() => setShowMitigation(true)}>View Mitigation Plan</Button>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Collaboration Map */}
        <Card variant="low" className="xl:col-span-8 min-h-[500px]">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-xl font-headline font-bold">Collaboration Map</h3>
              <p className="text-xs text-on-surface-variant mt-1">
                {selectedNode ? `Inspecting: ${selectedNode}` : "Select a node to inspect sync levels"}
              </p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-tertiary-fixed"></div>
                <span className="text-xs font-bold text-on-surface-variant">High Sync</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-surface-container-highest"></div>
                <span className="text-xs font-bold text-on-surface-variant">Low Sync</span>
              </div>
            </div>
          </div>
          
          <div className="relative h-[350px] bg-surface-container-lowest rounded-xl border border-surface-container-highest/10 overflow-hidden flex items-center justify-center">
            {/* Visualizing a simple node map with CSS */}
            <div className="relative w-full h-full">
              {[
                { top: '20%', left: '30%', label: 'Product' },
                { top: '50%', left: '50%', label: 'Engineering', main: true },
                { top: '80%', left: '20%', label: 'Marketing' },
                { top: '30%', left: '70%', label: 'Design' },
                { top: '70%', left: '80%', label: 'Sales' },
              ].map((node, i) => (
                <div 
                  key={i} 
                  style={{ top: node.top, left: node.left }}
                  onClick={() => setSelectedNode(node.label)}
                  className={cn(
                    "absolute -translate-x-1/2 -translate-y-1/2 p-4 rounded-xl shadow-lg flex flex-col items-center transition-all hover:scale-110 cursor-pointer",
                    node.main ? "bg-primary-container text-white z-10" : "bg-white text-on-surface",
                    selectedNode === node.label && "ring-2 ring-tertiary-fixed ring-offset-2"
                  )}
                >
                  <Users className={cn("w-5 h-5 mb-1", node.main ? "text-tertiary-fixed" : "text-on-surface-variant")} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">{node.label}</span>
                </div>
              ))}
              {/* Simple SVG lines for connections */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                <line x1="30%" y1="20%" x2="50%" y2="50%" stroke="currentColor" strokeWidth="2" />
                <line x1="50%" y1="50%" x2="20%" y2="80%" stroke="currentColor" strokeWidth="2" />
                <line x1="50%" y1="50%" x2="70%" y2="30%" stroke="currentColor" strokeWidth="2" />
                <line x1="50%" y1="50%" x2="80%" y2="70%" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </Card>

        {/* Manager Effectiveness */}
        <Card variant="lowest" className="xl:col-span-4">
          <h3 className="text-xl font-headline font-bold mb-8">Manager Effectiveness Index</h3>
          <div className="space-y-6">
            {[
              { name: "Sarah Chen", role: "VP Engineering", score: 98, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdmB1SY2WzIRiQCxSBh9Mb1tkc3ZDWyYvOno_npyzKMlDTJ7q-t_4TcGEuFgC0RfiL4oXh9YfFxuS6U9meQb9MwcI75lt-io3wam1K5n__LRODNKqzFXmDnHhzzEO4VeE5wFMFg7_qXNlQeXSox5U0cS38VDkIAO6XYYZkVD-3ftIJyczBU3Ea4lzkjNDLRhKQWyzWIdXJqXHLfv7WywbjseimpVBaqJ2PPR52Ok7VhMsboCQjwCf7MqXpkPrqr_JWZSehFM0FohKo" },
              { name: "Marcus Thorne", role: "Head of Product", score: 92, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdmB1SY2WzIRiQCxSBh9Mb1tkc3ZDWyYvOno_npyzKMlDTJ7q-t_4TcGEuFgC0RfiL4oXh9YfFxuS6U9meQb9MwcI75lt-io3wam1K5n__LRODNKqzFXmDnHhzzEO4VeE5wFMFg7_qXNlQeXSox5U0cS38VDkIAO6XYYZkVD-3ftIJyczBU3Ea4lzkjNDLRhKQWyzWIdXJqXHLfv7WywbjseimpVBaqJ2PPR52Ok7VhMsboCQjwCf7MqXpkPrqr_JWZSehFM0FohKo" },
              { name: "Elena Rodriguez", role: "Design Director", score: 88, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdmB1SY2WzIRiQCxSBh9Mb1tkc3ZDWyYvOno_npyzKMlDTJ7q-t_4TcGEuFgC0RfiL4oXh9YfFxuS6U9meQb9MwcI75lt-io3wam1K5n__LRODNKqzFXmDnHhzzEO4VeE5wFMFg7_qXNlQeXSox5U0cS38VDkIAO6XYYZkVD-3ftIJyczBU3Ea4lzkjNDLRhKQWyzWIdXJqXHLfv7WywbjseimpVBaqJ2PPR52Ok7VhMsboCQjwCf7MqXpkPrqr_JWZSehFM0FohKo" },
            ].map((manager, i) => (
              <div key={i} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-4">
                  <img src={manager.img} alt={manager.name} className="w-10 h-10 rounded-full object-cover" referrerPolicy="no-referrer" />
                  <div>
                    <p className="font-bold text-primary-container group-hover:text-on-tertiary-container transition-colors">{manager.name}</p>
                    <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">{manager.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-lg font-headline font-black text-primary-container">{manager.score}</span>
                  <div className="w-16 h-1 bg-surface-container rounded-full mt-1 overflow-hidden">
                    <div className="h-full bg-tertiary-fixed transition-all duration-1000" style={{ width: `${manager.score}%` }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Button variant="secondary" className="w-full mt-10">View Full Rankings</Button>
        </Card>
      </div>

      <Modal isOpen={showMitigation} onClose={() => setShowMitigation(false)} title="Strategic Mitigation Plan: Model Fatigue">
        <div className="space-y-8">
          <div className="p-6 bg-error-container/10 border border-error/20 rounded-2xl">
            <div className="flex items-center gap-3 mb-4">
              <ShieldCheck className="w-6 h-6 text-error" />
              <h4 className="text-xl font-headline font-bold text-error">Critical Fatigue Alert</h4>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              The Engineering Hub's velocity has dropped by 12% in the last 72 hours. 
              Our predictive models suggest a 65% probability of a major architectural 
              error if no action is taken.
            </p>
          </div>

          <div className="space-y-6">
            <h5 className="font-headline font-bold text-primary-container">Recommended Actions</h5>
            <div className="grid grid-cols-1 gap-4">
              {[
                { icon: Clock, title: "48-Hour Cooldown", desc: "Suspend all non-critical architectural commits for 48 hours." },
                { icon: RefreshCw, title: "Resource Rotation", desc: "Rotate 15% of the Engineering Hub to the Innovation Lab." },
                { icon: Zap, title: "Automated Offloading", desc: "Offload 30% of tactical maintenance to the Echelon-9 AI layer." }
              ].map((action, i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-surface-container-low rounded-xl border border-surface-container-highest/10">
                  <div className="w-10 h-10 machined-satin rounded-lg flex items-center justify-center shrink-0">
                    <action.icon className="w-5 h-5 text-tertiary-fixed" />
                  </div>
                  <div>
                    <p className="font-bold text-primary-container">{action.title}</p>
                    <p className="text-xs text-on-surface-variant">{action.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4">
            <Button variant="machined" className="w-full">Deploy Mitigation Strategy</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

