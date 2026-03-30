import { useState, useEffect } from "react";
import { Card, Button, Modal } from "@/src/components/ui-base";
import { TrendingUp, AlertTriangle, Clock, BarChart3, Zap, Globe, Users, Loader2, RefreshCw, CheckCircle2, Map as MapIcon, ShieldCheck, Target } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useRealTimeSync } from "@/src/hooks/useRealTimeSync";
import { useFirestoreData } from "@/src/hooks/useFirestoreData";
import { useAuth } from "@/src/hooks/useAuth";
import { formatDistanceToNow } from "date-fns";

export default function Dashboard() {
  const { user } = useAuth();
  const { insights, decisions, loading: firestoreLoading, updateDecisionStatus } = useFirestoreData();
  const { data: syncData, lastUpdate, status: syncStatus } = useRealTimeSync();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState(new Date().toLocaleTimeString());
  const [showMap, setShowMap] = useState(false);

  // Sync with real-time data
  useEffect(() => {
    if (syncData) {
      setLastRefreshed(new Date(lastUpdate || Date.now()).toLocaleTimeString());
    }
  }, [syncData, lastUpdate]);

  const [alerts, setAlerts] = useState([
    { 
      id: 1,
      title: "Talent Attrition: Engineering Hub", 
      desc: "4 key roles at high risk in Munich office based on sentiment AI.", 
      status: "Critical", 
      time: "2h ago", 
      icon: AlertTriangle, 
      color: "text-error", 
      bg: "bg-error/10" 
    },
    { 
      id: 2,
      title: "Quarterly Delivery Lag", 
      desc: "Project 'Aether' milestone 4 trending 8 days behind schedule.", 
      status: "Moderate", 
      time: "5h ago", 
      icon: Clock, 
      color: "text-amber-600", 
      bg: "bg-amber-100" 
    },
    { 
      id: 3,
      title: "Budget Variance: Cloud Infra", 
      desc: "Unexpected 12% spike in AWS compute costs for region US-East-1.", 
      status: "Low", 
      time: "12h ago", 
      icon: BarChart3, 
      color: "text-on-surface-variant", 
      bg: "bg-surface-container-highest" 
    }
  ]);

  const [isDeploying, setIsDeploying] = useState(false);
  const [deployed, setDeployed] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setLastRefreshed(new Date().toLocaleTimeString());
    }, 1500);
  };

  const dismissAlert = (id: number) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  };

  const handleDeploy = async (id: string) => {
    setIsDeploying(true);
    try {
      await updateDecisionStatus(id, 'In Progress');
      setDeployed(true);
      setTimeout(() => setDeployed(false), 3000);
    } catch (err) {
      console.error("Deployment failed:", err);
    } finally {
      setIsDeploying(false);
    }
  };

  const latestInsight = insights[0];
  const latestDecision = decisions.find(d => d.status === 'Pending');

  return (
    <div className="p-6 lg:p-10 space-y-8 max-w-screen-2xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-on-surface-variant font-headline text-[0.6875rem] uppercase tracking-[0.2em] font-bold">Executive Overview</span>
            <span className="text-[10px] text-on-surface-variant/50 font-mono flex items-center gap-1">
              <Clock className="w-3 h-3" /> Last Sync: {lastRefreshed}
            </span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-headline font-extrabold tracking-tighter text-primary-container mt-2">Strategic Command</h1>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={handleRefresh} disabled={isRefreshing} className="flex items-center gap-2">
            {isRefreshing ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
            {isRefreshing ? "Syncing..." : "Sync Data"}
          </Button>
          <Button variant="machined">Rapid Actions</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Org Performance Index */}
        <Card variant="lowest" className="md:col-span-4 border-l-4 border-tertiary-fixed flex flex-col justify-center min-h-[400px]">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-sm font-bold text-on-surface-variant uppercase tracking-widest mb-1">Org Performance</h2>
              <p className="text-3xl font-extrabold text-primary-container tracking-tight">Echelon-9 Index</p>
            </div>
            <div className="bg-tertiary-fixed/10 p-2 rounded-lg">
              <TrendingUp className="w-6 h-6 text-on-tertiary-container" />
            </div>
          </div>
          
          <div className="relative flex items-center justify-center my-8">
            <svg className="w-48 h-48 transform -rotate-90">
              <circle className="text-surface-container" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeWidth="12"></circle>
              <circle className="text-tertiary-fixed" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeDasharray="552.9" strokeDashoffset={552.9 - (552.9 * (parseFloat(syncData?.performanceIndex || "84.2") / 100))} strokeWidth="12"></circle>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-extrabold text-primary-container font-headline">{syncData?.performanceIndex || "84.2"}</span>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mt-1">+2.4% MoM</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-auto">
            <div className="bg-surface-container-low p-4 rounded-lg">
              <p className="text-[10px] font-bold text-on-surface-variant uppercase">Velocity</p>
              <p className="text-lg font-bold text-primary-container">{syncData?.velocity || 92}%</p>
            </div>
            <div className="bg-surface-container-low p-4 rounded-lg">
              <p className="text-[10px] font-bold text-on-surface-variant uppercase">Efficiency</p>
              <p className="text-lg font-bold text-primary-container">{syncData?.efficiency || 78}%</p>
            </div>
          </div>
        </Card>

        {/* Risk Alerts */}
        <Card variant="low" className="md:col-span-8 min-h-[400px]">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold text-primary-container">Active Risk Vectors</h2>
            <button 
              onClick={() => setShowMap(true)}
              className="text-xs font-bold text-on-tertiary-container uppercase tracking-widest hover:underline"
            >
              View All Map
            </button>
          </div>
          <div className="space-y-4">
            {alerts.length > 0 ? alerts.map((alert) => (
              <div key={alert.id} className="group bg-surface-container-lowest p-5 rounded-xl flex items-center justify-between hover:bg-white transition-all shadow-sm">
                <div className="flex items-center gap-4">
                  <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center", alert.bg)}>
                    <alert.icon className={cn("w-6 h-6", alert.color)} />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary-container">{alert.title}</h3>
                    <p className="text-sm text-on-surface-variant">{alert.desc}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <span className={cn("px-3 py-1 text-[10px] font-bold uppercase rounded-full", alert.bg, alert.color)}>
                      {alert.status}
                    </span>
                    <p className="text-xs text-on-surface-variant mt-2">{alert.time}</p>
                  </div>
                  <button 
                    onClick={() => dismissAlert(alert.id)}
                    className="p-2 hover:bg-surface-container rounded-full text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <RefreshCw className="w-4 h-4 rotate-45" />
                  </button>
                </div>
              </div>
            )) : (
              <div className="h-64 flex flex-col items-center justify-center text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-tertiary-fixed" />
                <p className="text-on-surface-variant font-medium">All systems nominal. No active risk vectors detected.</p>
              </div>
            )}
          </div>
        </Card>

        {/* AI Insights Feed */}
        <section className="md:col-span-12 lg:col-span-5 space-y-6">
          <div className="flex items-center gap-3">
            <Zap className="w-6 h-6 text-on-tertiary-container fill-current" />
            <h2 className="text-xl font-bold text-primary-container">Neural Insights Feed</h2>
          </div>
          
          {firestoreLoading ? (
            <div className="h-48 flex items-center justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-tertiary-fixed" />
            </div>
          ) : latestInsight ? (
            <Card variant="glass" className="border-l-4 border-tertiary-fixed space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-tertiary-fixed text-on-tertiary-fixed text-[9px] font-bold uppercase rounded">{latestInsight.category}</span>
                <span className="text-[10px] text-on-surface-variant">
                  {formatDistanceToNow(new Date(latestInsight.timestamp), { addSuffix: true })}
                </span>
              </div>
              <h3 className="font-bold text-primary-container">{latestInsight.title}</h3>
              <p className="text-on-surface leading-relaxed font-medium">
                {latestInsight.content}
              </p>
              {latestDecision && (
                <div className="pt-4 flex gap-2">
                  <Button 
                    size="sm" 
                    onClick={() => handleDeploy(latestDecision.id)} 
                    disabled={isDeploying || latestDecision.status !== 'Pending'}
                    className="flex items-center gap-2"
                  >
                    {isDeploying ? <Loader2 className="w-3 h-3 animate-spin" /> : latestDecision.status === 'In Progress' ? <CheckCircle2 className="w-3 h-3" /> : null}
                    {isDeploying ? "Deploying..." : latestDecision.status === 'In Progress' ? "Strategy Deployed" : "Deploy Strategy"}
                  </Button>
                  <Button variant="secondary" size="sm">Analyze Data</Button>
                </div>
              )}
            </Card>
          ) : (
            <div className="p-8 text-center bg-surface-container-lowest rounded-xl border border-dashed border-surface-container-highest">
              <p className="text-sm text-on-surface-variant">No neural insights available at this time.</p>
            </div>
          )}

          {insights.slice(1, 2).map(insight => (
            <Card key={insight.id} variant="lowest" className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-surface-container text-on-surface-variant text-[9px] font-bold uppercase rounded">{insight.category}</span>
                <span className="text-[10px] text-on-surface-variant">
                  {formatDistanceToNow(new Date(insight.timestamp), { addSuffix: true })}
                </span>
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                {insight.content}
              </p>
            </Card>
          ))}
        </section>

        {/* Talent Heatmap */}
        <Card variant="lowest" className="md:col-span-12 lg:col-span-7">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-xl font-bold text-primary-container">Global Talent Heatmap</h2>
              <p className="text-xs text-on-surface-variant mt-1">Utilization & Sentiment across 12 global hubs</p>
            </div>
            <div className="flex gap-1">
              <div className="w-3 h-3 bg-tertiary-fixed/20 rounded-sm"></div>
              <div className="w-3 h-3 bg-tertiary-fixed/50 rounded-sm"></div>
              <div className="w-3 h-3 bg-tertiary-fixed rounded-sm"></div>
              <div className="w-3 h-3 bg-on-tertiary-container rounded-sm"></div>
            </div>
          </div>
          
          <div className="grid grid-cols-6 gap-2">
            {['LDN', 'NYC', 'SFO', 'BER', 'TYO', 'SIN', 'PAR', 'SYD', 'AMS', 'BOS', 'BLR', 'MUC'].map((city, i) => (
              <div 
                key={city} 
                className={cn(
                  "h-20 rounded-lg flex flex-col items-center justify-center text-white relative group transition-all",
                  i % 3 === 0 ? "bg-tertiary-fixed-dim" : i % 2 === 0 ? "bg-on-tertiary-container" : "bg-tertiary-fixed/30 text-primary-container"
                )}
              >
                <span className="text-xs font-bold">{city}</span>
                <div className="hidden group-hover:block absolute -top-12 left-1/2 -translate-x-1/2 bg-primary-container text-white text-[10px] p-2 rounded whitespace-nowrap z-10">
                  {85 + i}% Engagement
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 pt-8 border-t border-surface-container grid grid-cols-3 gap-8">
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Total Headcount</p>
              <p className="text-2xl font-bold text-primary-container">4,281</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Burnout Risk</p>
              <p className="text-2xl font-bold text-error">Low</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Skill Gap Index</p>
              <p className="text-2xl font-bold text-primary-container">0.14</p>
            </div>
          </div>
        </Card>
      </div>

      <Modal isOpen={showMap} onClose={() => setShowMap(false)} title="Global Risk Architecture Map">
        <div className="space-y-8">
          <div className="relative h-[300px] bg-primary-container rounded-2xl overflow-hidden flex items-center justify-center border border-surface-container-highest/20">
            <Globe className="w-32 h-32 text-tertiary-fixed opacity-20 animate-pulse" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="grid grid-cols-4 gap-8">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="relative">
                    <div className="w-4 h-4 bg-error rounded-full animate-ping absolute inset-0"></div>
                    <div className="w-4 h-4 bg-error rounded-full relative"></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute bottom-4 left-4 bg-surface/10 backdrop-blur-md p-3 rounded-lg border border-white/10">
              <p className="text-[10px] font-bold text-white uppercase tracking-widest">Active Anomalies</p>
              <p className="text-lg font-black text-tertiary-fixed">04 Detected</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-headline font-bold text-primary-container flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-tertiary-fixed" />
              Risk Mitigation Status
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-surface-container-low rounded-xl border border-surface-container-highest/10">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-1">Containment Level</p>
                <p className="text-xl font-black text-on-tertiary-container">92%</p>
              </div>
              <div className="p-4 bg-surface-container-low rounded-xl border border-surface-container-highest/10">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-1">Response Latency</p>
                <p className="text-xl font-black text-primary-container">14ms</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-tertiary-fixed/5 rounded-xl border border-tertiary-fixed/20">
            <p className="text-sm text-on-surface-variant leading-relaxed">
              <span className="font-bold text-on-tertiary-container">AI Recommendation:</span> Reroute US-East-1 traffic through the secondary mesh to isolate the anomalous node activity. Estimated stabilization time: 4m 12s.
            </p>
          </div>
        </div>
      </Modal>
    </div>
  );
}
