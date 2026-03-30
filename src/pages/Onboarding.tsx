import { Card, Button } from "@/src/components/ui-base";
import { CheckCircle2, Zap, Layers, Users, Database, Target, ArrowRight, ChevronLeft, TrendingUp, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate, Routes, Route, Link } from "react-router-dom";
import { cn } from "@/src/lib/utils";
import { useConnections, Connection } from "@/src/hooks/useConnections";
import { useAuth } from "@/src/hooks/useAuth";

export default function Onboarding() {
  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <header className="p-6 border-b border-surface-container-highest/20 bg-white/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Layers className="w-6 h-6 text-primary-container" />
            <span className="text-2xl font-bold tracking-tighter text-primary-container font-headline">Echelon</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Onboarding Phase</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <div key={s} className={cn("w-8 h-1 rounded-full", s <= 2 ? "bg-tertiary-fixed" : "bg-surface-container")}></div>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <Routes>
          <Route index element={<Step1 />} />
          <Route path="step-2" element={<Step2 />} />
          <Route path="step-3" element={<Step3 />} />
          <Route path="step-4" element={<Step4 />} />
          <Route path="step-5" element={<Step5 />} />
        </Routes>
      </main>
    </div>
  );
}

function Step1() {
  const navigate = useNavigate();
  return (
    <div className="max-w-2xl w-full text-center space-y-10">
      <div className="w-20 h-20 machined-satin rounded-2xl flex items-center justify-center mx-auto shadow-xl">
        <Zap className="w-10 h-10 text-tertiary-fixed fill-current" />
      </div>
      <div className="space-y-4">
        <h1 className="text-4xl md:text-5xl font-headline font-extrabold tracking-tighter text-primary-container">Welcome to the Echelon</h1>
        <p className="text-on-surface-variant text-lg">We're about to initialize your organization's Intelligence Layer. This process takes approximately 4 minutes.</p>
      </div>
      <Button variant="machined" size="lg" className="w-full" onClick={() => navigate("step-2")}>Initialize Setup</Button>
    </div>
  );
}

function Step2() {
  const navigate = useNavigate();
  const { connections, addConnection, removeConnection } = useConnections();
  const [connecting, setConnecting] = useState<string | null>(null);

  const handleConnect = async (name: string) => {
    const type = name.toLowerCase() as Connection['type'];
    const existing = connections.find(c => c.type === type);
    
    if (existing) {
      try {
        await removeConnection(existing.id);
      } catch (err) {
        console.error("Failed to remove connection:", err);
      }
      return;
    }

    setConnecting(name);
    try {
      // In a real app, this would open a popup for OAuth
      // For now, we simulate the success callback
      const response = await fetch(`/api/auth/url?provider=${type}`);
      if (!response.ok) throw new Error("Failed to get auth URL");
      const { url } = await response.json();

      // Simulate the popup and callback
      console.log("Opening auth URL:", url);
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      await addConnection({
        type,
        status: 'connected',
        accountName: `Echelon_${name}_User`
      });
    } catch (error) {
      console.error("OAuth error:", error);
    } finally {
      setConnecting(null);
    }
  };

  const isConnected = (name: string) => connections.some(c => c.type === name.toLowerCase());

  const tools = [
    { name: "Slack", icon: "https://cdn.worldvectorlogo.com/logos/slack-new-logo.svg" },
    { name: "Teams", icon: "https://cdn.worldvectorlogo.com/logos/microsoft-teams-1.svg" },
    { name: "Salesforce", icon: "https://cdn.worldvectorlogo.com/logos/salesforce-2.svg" },
    { name: "Jira", icon: "https://cdn.worldvectorlogo.com/logos/jira-1.svg" },
    { name: "Lattice", icon: "https://cdn.worldvectorlogo.com/logos/lattice.svg" },
    { name: "Workday", icon: "https://cdn.worldvectorlogo.com/logos/workday.svg" },
    { name: "GitHub", icon: "https://cdn.worldvectorlogo.com/logos/github-icon-1.svg" },
    { name: "Notion", icon: "https://cdn.worldvectorlogo.com/logos/notion-2.svg" },
  ];

  return (
    <div className="max-w-4xl w-full space-y-12">
      <div className="text-center space-y-4">
        <span className="text-on-tertiary-container font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Step 02 / 05</span>
        <h2 className="text-4xl font-headline font-extrabold tracking-tighter text-primary-container">Connect Your Data</h2>
        <p className="text-on-surface-variant">Echelon synthesizes signals from your existing toolstack to build a real-time architectural map.</p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {tools.map((tool) => {
          const isConnecting = connecting === tool.name;

          return (
            <Card 
              key={tool.name} 
              variant={isConnected(tool.name) ? "lowest" : "low"} 
              onClick={() => !isConnecting && handleConnect(tool.name)}
              className={cn(
                "flex flex-col items-center justify-center p-6 transition-all cursor-pointer group relative overflow-hidden",
                isConnected(tool.name) ? "border-tertiary-fixed shadow-md" : "hover:border-tertiary-fixed/50",
                isConnecting && "opacity-70 cursor-wait"
              )}
            >
              {isConnected(tool.name) && (
                <div className="absolute top-2 right-2">
                  <CheckCircle2 className="w-4 h-4 text-tertiary-fixed fill-current" />
                </div>
              )}
              {isConnecting && (
                <div className="absolute inset-0 bg-surface/40 flex items-center justify-center backdrop-blur-[1px]">
                  <Loader2 className="w-6 h-6 text-tertiary-fixed animate-spin" />
                </div>
              )}
              <img 
                src={tool.icon} 
                alt={tool.name} 
                className={cn(
                  "w-10 h-10 mb-4 transition-all",
                  isConnected(tool.name) ? "grayscale-0" : "grayscale group-hover:grayscale-0"
                )} 
                referrerPolicy="no-referrer" 
              />
              <span className={cn(
                "text-xs font-bold uppercase tracking-widest",
                isConnected(tool.name) ? "text-primary-container" : "text-on-surface-variant"
              )}>
                {tool.name}
              </span>
            </Card>
          );
        })}
      </div>

      <div className="flex justify-between items-center pt-8">
        <Button variant="ghost" onClick={() => navigate(-1)}><ChevronLeft className="w-4 h-4" /> Back</Button>
        <Button 
          variant="machined" 
          onClick={() => navigate("../step-3")}
          disabled={connections.length === 0}
        >
          {connections.length === 0 ? "Select at least one tool" : "Continue to Architecture"} <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

function Step3() {
  const navigate = useNavigate();
  const [hrisConnecting, setHrisConnecting] = useState(false);
  const [hrisSynced, setHrisSynced] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  const handleHrisSync = () => {
    setHrisConnecting(true);
    setTimeout(() => {
      setHrisConnecting(false);
      setHrisSynced(true);
    }, 2000);
  };

  const handleUpload = () => {
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      setUploaded(true);
    }, 1500);
  };

  return (
    <div className="max-w-4xl w-full space-y-12">
      <div className="text-center space-y-4">
        <span className="text-on-tertiary-container font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Step 03 / 05</span>
        <h2 className="text-4xl font-headline font-extrabold tracking-tighter text-primary-container">Map Your Architecture</h2>
        <p className="text-on-surface-variant">Define the nodes and connections that form your organization's core structure.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card 
          variant={hrisSynced ? "lowest" : "low"} 
          className={cn(
            "p-8 border-l-4 transition-all group",
            hrisSynced ? "border-tertiary-fixed shadow-md" : "border-tertiary-fixed/30 hover:border-tertiary-fixed cursor-pointer"
          )}
        >
          <div className="flex justify-between items-start mb-6">
            <Users className={cn("w-10 h-10 transition-transform group-hover:scale-110", hrisSynced ? "text-tertiary-fixed" : "text-on-tertiary-container")} />
            {hrisSynced && <CheckCircle2 className="w-6 h-6 text-tertiary-fixed fill-current" />}
          </div>
          <h3 className="text-xl font-headline font-bold mb-2">Sync from HRIS</h3>
          <p className="text-sm text-on-surface-variant mb-6">Automatically import your entire org tree from Workday, BambooHR, or Gusto.</p>
          <Button 
            variant={hrisSynced ? "secondary" : "machined"} 
            size="sm" 
            className="w-full"
            onClick={handleHrisSync}
            disabled={hrisConnecting || hrisSynced}
          >
            {hrisConnecting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
            {hrisConnecting ? "Connecting..." : hrisSynced ? "HRIS Synced" : "Connect HRIS"}
          </Button>
        </Card>

        <Card 
          variant={uploaded ? "lowest" : "low"} 
          className={cn(
            "p-8 border-l-4 transition-all group",
            uploaded ? "border-tertiary-fixed shadow-md" : "border-surface-container-highest/30 hover:border-surface-container-highest cursor-pointer"
          )}
        >
          <div className="flex justify-between items-start mb-6">
            <Database className={cn("w-10 h-10 transition-transform group-hover:scale-110", uploaded ? "text-tertiary-fixed" : "text-on-surface-variant")} />
            {uploaded && <CheckCircle2 className="w-6 h-6 text-tertiary-fixed fill-current" />}
          </div>
          <h3 className="text-xl font-headline font-bold mb-2">Upload CSV / JSON</h3>
          <p className="text-sm text-on-surface-variant mb-6">Manually define your architecture using our structured data templates.</p>
          <Button 
            variant={uploaded ? "secondary" : "machined"} 
            size="sm" 
            className="w-full"
            onClick={handleUpload}
            disabled={uploading || uploaded}
          >
            {uploading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
            {uploading ? "Uploading..." : uploaded ? "File Uploaded" : "Upload File"}
          </Button>
        </Card>
      </div>

      <div className="flex justify-between items-center pt-8">
        <Button variant="ghost" onClick={() => navigate("../step-2")}><ChevronLeft className="w-4 h-4" /> Back</Button>
        <Button 
          variant="machined" 
          onClick={() => navigate("../step-4")}
          disabled={!hrisSynced && !uploaded}
        >
          {(!hrisSynced && !uploaded) ? "Sync or Upload to continue" : "Define North Star"} <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

function Step4() {
  const navigate = useNavigate();
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);

  const goals = [
    { title: "Hyper-Growth", icon: TrendingUp, desc: "Optimize for rapid scaling and talent acquisition velocity." },
    { title: "Efficiency", icon: Zap, desc: "Maximize output-to-resource ratio and operational margin." },
    { title: "Innovation", icon: Target, desc: "Prioritize R&D breakthroughs and strategic market pivots." },
  ];

  return (
    <div className="max-w-4xl w-full space-y-12">
      <div className="text-center space-y-4">
        <span className="text-on-tertiary-container font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Step 04 / 05</span>
        <h2 className="text-4xl font-headline font-extrabold tracking-tighter text-primary-container">Define Your North Star</h2>
        <p className="text-on-surface-variant">What are the primary objectives for your Intelligence Layer?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {goals.map((goal) => (
          <Card 
            key={goal.title} 
            variant={selectedGoal === goal.title ? "lowest" : "low"} 
            onClick={() => setSelectedGoal(goal.title)}
            className={cn(
              "p-8 text-center transition-all cursor-pointer group relative",
              selectedGoal === goal.title ? "border-tertiary-fixed shadow-lg scale-105" : "hover:border-tertiary-fixed/50"
            )}
          >
            {selectedGoal === goal.title && (
              <div className="absolute top-4 right-4">
                <CheckCircle2 className="w-5 h-5 text-tertiary-fixed fill-current" />
              </div>
            )}
            <goal.icon className={cn(
              "w-12 h-12 mx-auto mb-6 transition-transform group-hover:scale-110",
              selectedGoal === goal.title ? "text-tertiary-fixed" : "text-on-tertiary-container"
            )} />
            <h3 className="text-xl font-headline font-bold mb-2">{goal.title}</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">{goal.desc}</p>
          </Card>
        ))}
      </div>

      <div className="flex justify-between items-center pt-8">
        <Button variant="ghost" onClick={() => navigate("../step-3")}><ChevronLeft className="w-4 h-4" /> Back</Button>
        <Button 
          variant="machined" 
          onClick={() => navigate("../step-5")}
          disabled={!selectedGoal}
        >
          {selectedGoal ? "Final Synthesis" : "Select an Objective"} <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

function Step5() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

  // Simulate synthesis
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-2xl w-full text-center space-y-12">
      <div className="relative w-48 h-48 mx-auto">
        <svg className="w-full h-full transform -rotate-90">
          <circle className="text-surface-container" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeWidth="8"></circle>
          <circle className="text-tertiary-fixed" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeDasharray="552.9" strokeDashoffset={552.9 - (552.9 * progress / 100)} strokeWidth="8" strokeLinecap="round"></circle>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <Zap className="w-12 h-12 text-tertiary-fixed fill-current animate-pulse" />
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-4xl font-headline font-extrabold tracking-tighter text-primary-container">Synthesizing Intelligence</h2>
        <p className="text-on-surface-variant">Echelon is currently processing 4.2M data points to generate your first strategic brief.</p>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
          <span>Neural Mapping</span>
          <span>{progress}%</span>
        </div>
        <div className="h-1 w-full bg-surface-container rounded-full overflow-hidden">
          <div className="h-full bg-tertiary-fixed" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      {progress === 100 && (
        <div className="pt-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Button variant="machined" size="lg" className="w-full" onClick={() => navigate("/dashboard")}>Enter the Echelon</Button>
        </div>
      )}
    </div>
  );
}

