import { Button, Modal } from "@/src/components/ui-base";
import { Layers, Zap, BarChart3, Rocket, ChevronRight, CheckCircle2, Users, FileText, Download, ShieldCheck, Globe, TrendingUp, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "@/src/hooks/useAuth";

export default function LandingPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [showWhitepaper, setShowWhitepaper] = useState(false);

  const handleStart = () => {
    if (user) {
      navigate("/dashboard");
    } else {
      navigate("/onboarding");
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-surface-container-highest/20">
        <div className="flex items-center justify-between px-6 h-16 w-full max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-2">
            <Layers className="w-6 h-6 text-primary-container" />
            <span className="text-2xl font-bold tracking-tighter text-primary-container font-headline">Echelon</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/pricing" className="text-on-surface-variant font-headline font-bold hover:text-tertiary-fixed-dim transition-colors">Pricing</Link>
            <Link to="/comparison" className="text-on-surface-variant font-headline font-bold hover:text-tertiary-fixed-dim transition-colors">Comparison</Link>
          </nav>
          <div className="flex items-center gap-4">
            {!user ? (
              <Button variant="ghost" size="sm" onClick={login}>Login</Button>
            ) : (
              <Link to="/dashboard" className="text-xs font-bold text-primary-container uppercase tracking-widest hover:underline">Go to Dashboard</Link>
            )}
            <Link to="/onboarding">
              <Button variant="machined" size="sm">Get Executive Demo</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-20 pb-32 px-6">
          <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-low rounded-full mb-8 border-l-4 border-tertiary-fixed">
              <Zap className="w-3 h-3 text-on-tertiary-container fill-current" />
              <span className="text-[10px] font-headline font-bold uppercase tracking-[0.2em] text-on-tertiary-container">Intelligence Layer 4.0 Now Live</span>
            </div>
            <h1 className="font-headline text-5xl md:text-8xl font-extrabold tracking-tighter text-primary-container mb-6 max-w-5xl leading-[0.9]">
              The AI Decision Engine for High-Performance Teams
            </h1>
            <p className="text-on-surface-variant text-lg md:text-2xl max-w-3xl mb-12 font-light leading-relaxed">
              Echelon transforms massive organizational datasets into architectural precision. 
              Predict churn, evaluate performance, and act with surgical accuracy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-20">
              <Button variant="machined" size="lg" onClick={handleStart} className="px-12 py-6 text-lg">Get Executive Demo</Button>
              <Button variant="secondary" size="lg" onClick={() => setShowWhitepaper(true)} className="px-12 py-6 text-lg">View Whitepaper</Button>
            </div>
            
            <div className="w-full max-w-6xl aspect-[16/10] bg-surface-container-low rounded-3xl overflow-hidden relative shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] border border-surface-container-highest/20 group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-container/5 to-transparent z-10"></div>
              <img 
                alt="Echelon Intelligence Dashboard" 
                className="w-full h-full object-cover opacity-95 group-hover:scale-[1.02] transition-transform duration-1000" 
                src="https://picsum.photos/seed/dashboard/1920/1200"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-container/60 via-transparent to-transparent z-20"></div>
              
              {/* Floating UI Elements */}
              <div className="absolute top-12 left-12 z-30 hidden lg:block animate-float">
                <div className="glass-panel p-4 rounded-2xl border-l-4 border-tertiary-fixed shadow-xl backdrop-blur-xl bg-white/10">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-2 h-2 rounded-full bg-tertiary-fixed animate-pulse"></div>
                    <span className="text-[10px] font-bold text-white uppercase tracking-widest">Real-time Signal</span>
                  </div>
                  <p className="text-sm font-bold text-white">Engineering Velocity: +12.4%</p>
                </div>
              </div>

              <div className="absolute bottom-12 right-12 z-30 hidden lg:block animate-float-delayed">
                <div className="glass-panel p-4 rounded-2xl border-l-4 border-error shadow-xl backdrop-blur-xl bg-white/10">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-2 h-2 rounded-full bg-error animate-pulse"></div>
                    <span className="text-[10px] font-bold text-white uppercase tracking-widest">Risk Alert</span>
                  </div>
                  <p className="text-sm font-bold text-white">Burnout Risk: Team Omega</p>
                </div>
              </div>

              <div className="absolute bottom-8 left-8 right-8 grid grid-cols-1 md:grid-cols-3 gap-6 z-30">
                <div className="glass-panel p-6 rounded-2xl border-l-4 border-tertiary-fixed text-left backdrop-blur-md bg-white/5">
                  <BarChart3 className="w-6 h-6 text-on-tertiary-container mb-2" />
                  <div className="text-3xl font-headline font-black text-white tracking-tight">98.4%</div>
                  <div className="text-[10px] font-headline uppercase tracking-widest text-white/70 font-bold">Predictive Accuracy</div>
                </div>
                <div className="glass-panel p-6 rounded-2xl border-l-4 border-tertiary-fixed text-left backdrop-blur-md bg-white/5">
                  <Zap className="w-6 h-6 text-on-tertiary-container mb-2" />
                  <div className="text-3xl font-headline font-black text-white tracking-tight">Real-Time</div>
                  <div className="text-[10px] font-headline uppercase tracking-widest text-white/70 font-bold">Global Synthesis</div>
                </div>
                <div className="glass-panel p-6 rounded-2xl border-l-4 border-tertiary-fixed text-left backdrop-blur-md bg-white/5">
                  <Users className="w-6 h-6 text-on-tertiary-container mb-2" />
                  <div className="text-3xl font-headline font-black text-white tracking-tight">500+</div>
                  <div className="text-[10px] font-headline uppercase tracking-widest text-white/70 font-bold">Strategic Nodes</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="py-20 bg-surface-container-low border-y border-surface-container-highest/10">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-center text-[10px] font-headline font-bold uppercase tracking-[0.4em] text-on-surface-variant mb-12">Architecting the future for industry leaders</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
              {["HEXA", "VANTAGE", "ORBITAL", "STRATUM", "QUARK", "NEXUS"].map(logo => (
                <span key={logo} className="font-headline font-black text-3xl tracking-tighter hover:text-primary-container cursor-default">{logo}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Key Benefits: Predict / Evaluate / Act */}
        <section className="py-32 px-6 bg-surface">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-24 space-y-4">
              <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">The Intelligence Framework</span>
              <h2 className="font-headline text-5xl md:text-6xl font-extrabold tracking-tighter text-primary-container">Architectural Precision at Scale</h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto text-lg">Echelon bridges the gap between raw organizational signals and strategic executive action.</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {[
                { 
                  title: "Predict", 
                  tagline: "Anticipate the Shift",
                  desc: "Echelon ingests unstructured data streams to forecast market shifts and talent attrition with surgical precision before they materialize.",
                  icon: TrendingUp,
                  img: "https://picsum.photos/seed/predict/800/600"
                },
                { 
                  title: "Evaluate", 
                  tagline: "Simulate Reality",
                  desc: "Simulate infinite organizational scenarios in a sandboxed environment to determine the optimal path for capital and resource allocation.",
                  icon: BarChart3,
                  img: "https://picsum.photos/seed/evaluate/800/600"
                },
                { 
                  title: "Act", 
                  tagline: "Orchestrate Results",
                  desc: "Deploy automated responses or executive briefs directly to your leadership teams with one-click orchestration and real-time tracking.",
                  icon: Zap,
                  img: "https://picsum.photos/seed/act/800/600"
                }
              ].map((step, i) => (
                <div key={i} className="group flex flex-col space-y-6 p-8 rounded-3xl bg-surface-container-low border border-surface-container-highest/10 hover:border-tertiary-fixed/30 transition-all duration-500 hover:shadow-2xl">
                  <div className="w-14 h-14 rounded-2xl bg-tertiary-fixed/10 flex items-center justify-center group-hover:bg-tertiary-fixed group-hover:text-white transition-colors duration-500">
                    <step.icon className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-tertiary-fixed uppercase tracking-widest mb-1 block">{step.tagline}</span>
                    <h3 className="font-headline text-3xl font-extrabold text-primary-container mb-4">{step.title}</h3>
                    <p className="text-on-surface-variant leading-relaxed text-sm mb-8">{step.desc}</p>
                  </div>
                  <div className="mt-auto rounded-2xl overflow-hidden aspect-video border border-surface-container-highest/20 shadow-inner">
                    <img src={step.img} alt={step.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Integrations Section */}
        <section className="py-32 px-6 bg-surface-container-lowest border-y border-surface-container-highest/10">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2 space-y-8">
              <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Seamless Connectivity</span>
              <h2 className="font-headline text-5xl font-extrabold tracking-tighter text-primary-container leading-[1.1]">Connect Your Existing Toolstack</h2>
              <p className="text-on-surface-variant text-lg leading-relaxed">
                Echelon synthesizes signals from the tools your team already uses. 
                No new workflows required—just pure architectural intelligence.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { name: "Slack", desc: "Sentiment & Velocity" },
                  { name: "Salesforce", desc: "Revenue Alignment" },
                  { name: "Jira", desc: "Project Precision" },
                  { name: "GitHub", desc: "Technical Health" }
                ].map(item => (
                  <div key={item.name} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-tertiary-fixed" />
                    <div>
                      <p className="text-sm font-bold text-primary-container">{item.name}</p>
                      <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            <Link to="/integrations">
              <Button variant="secondary" size="lg" className="mt-4">Explore All Integrations <ArrowRight className="w-4 h-4 ml-2" /></Button>
            </Link>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => (
                  <div key={i} className="aspect-square bg-surface-container-low rounded-2xl border border-surface-container-highest/10 flex items-center justify-center p-6 hover:border-tertiary-fixed/50 transition-colors group">
                    <img 
                      src={`https://picsum.photos/seed/logo${i}/100/100`} 
                      alt="Integration" 
                      className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary-container/5 to-transparent -z-10 rounded-3xl"></div>
            </div>
          </div>
        </section>

        {/* Ready to integrate */}
        <section className="py-32 bg-primary-container text-white relative overflow-hidden">
          <div className="absolute right-0 top-0 w-1/3 h-full opacity-10">
            <Layers className="w-[40rem] h-[40rem] text-white" />
          </div>
          <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-16">
            <div className="max-w-2xl">
              <h2 className="font-headline text-5xl font-extrabold mb-8 leading-tight">Ready to integrate the Intelligence Layer?</h2>
              <p className="text-on-primary-container text-xl mb-10">Schedule a 1-on-1 walkthrough with our strategy consultants to see how Echelon can secure your organization's future.</p>
              <div className="flex gap-4">
                <Link to="/onboarding">
                  <Button variant="machined" size="lg">Get Executive Demo</Button>
                </Link>
              </div>
            </div>
            <div className="flex flex-col gap-6 w-full max-w-sm">
              <div className="bg-white/5 border border-white/10 p-6 rounded-xl backdrop-blur-md">
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    alt="Executive" 
                    className="w-12 h-12 rounded-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdmB1SY2WzIRiQCxSBh9Mb1tkc3ZDWyYvOno_npyzKMlDTJ7q-t_4TcGEuFgC0RfiL4oXh9YfFxuS6U9meQb9MwcI75lt-io3wam1K5n__LRODNKqzFXmDnHhzzEO4VeE5wFMFg7_qXNlQeXSox5U0cS38VDkIAO6XYYZkVD-3ftIJyczBU3Ea4lzkjNDLRhKQWyzWIdXJqXHLfv7WywbjseimpVBaqJ2PPR52Ok7VhMsboCQjwCf7MqXpkPrqr_JWZSehFM0FohKo"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <div className="font-headline font-bold">Marcus Thorne</div>
                    <div className="text-xs text-on-primary-container">CTO, Vertex Global</div>
                  </div>
                </div>
                <p className="text-sm italic text-on-primary-container">"Echelon didn't just provide data; it provided clarity when we were navigating our most complex merger to date."</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-surface-container-low border-t border-surface-container-highest/20 py-20 px-8">
        <div className="flex flex-col md:flex-row justify-between items-start max-w-7xl mx-auto gap-12">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-6">
              <Layers className="w-6 h-6 text-primary-container" />
              <span className="font-headline font-bold text-primary-container text-xl tracking-tighter">Echelon</span>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed mb-6">The architectural standard for enterprise decision-making systems. Built for precision, scaled for global impact.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
            <div className="flex flex-col gap-4">
              <span className="font-headline font-bold text-xs uppercase tracking-widest text-primary-container">Company</span>
              <Link className="text-xs text-on-surface-variant hover:text-tertiary-fixed-dim transition-colors" to="/privacy">Privacy</Link>
              <Link className="text-xs text-on-surface-variant hover:text-tertiary-fixed-dim transition-colors" to="/security">Security</Link>
            </div>
            <div className="flex flex-col gap-4">
              <span className="font-headline font-bold text-xs uppercase tracking-widest text-primary-container">Platform</span>
              <Link className="text-xs text-on-surface-variant hover:text-tertiary-fixed-dim transition-colors" to="/docs">Documentation</Link>
              <Link className="text-xs text-on-surface-variant hover:text-tertiary-fixed-dim transition-colors" to="/support">Support</Link>
            </div>
            <div className="flex flex-col gap-4">
              <span className="font-headline font-bold text-xs uppercase tracking-widest text-primary-container">Legal</span>
              <Link className="text-xs text-on-surface-variant hover:text-tertiary-fixed-dim transition-colors" to="/terms">Terms</Link>
              <Link className="text-xs text-on-surface-variant hover:text-tertiary-fixed-dim transition-colors" to="/compliance">Compliance</Link>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-surface-container-highest/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-on-surface-variant">© 2024 Echelon Intelligence. Built for Architectural Precision.</p>
          <div className="flex gap-8">
            <span className="text-[10px] font-headline font-bold text-on-surface-variant/50 uppercase tracking-tighter">Status: Nominal</span>
            <span className="text-[10px] font-headline font-bold text-on-surface-variant/50 uppercase tracking-tighter">Region: Global-Edge</span>
          </div>
        </div>
      </footer>

      <Modal isOpen={showWhitepaper} onClose={() => setShowWhitepaper(false)} title="Echelon Intelligence Whitepaper">
        <div className="space-y-8">
          <div className="flex items-center gap-4 p-6 bg-primary-container text-white rounded-2xl">
            <FileText className="w-12 h-12 text-tertiary-fixed" />
            <div>
              <h4 className="text-xl font-headline font-bold">The Architectural Standard</h4>
              <p className="text-sm text-on-primary-container">Version 4.2 • Released March 2024</p>
            </div>
          </div>

          <div className="space-y-6">
            <section>
              <h5 className="font-headline font-bold text-primary-container mb-2">Executive Summary</h5>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                This document outlines the theoretical framework behind Echelon's Neural Decision Engine. 
                We explore the transition from reactive data analysis to proactive architectural synthesis 
                using our proprietary Echelon-9 convergence models.
              </p>
            </section>

            <section>
              <h5 className="font-headline font-bold text-primary-container mb-2">Key Technical Pillars</h5>
              <ul className="space-y-3">
                {[
                  { title: "Neural Mapping", desc: "Real-time synchronization of 4.2M+ organizational signals." },
                  { title: "Predictive Synthesis", desc: "Forecasting market shifts with 98.4% accuracy." },
                  { title: "One-Click Orchestration", desc: "Automated deployment of strategic executive briefs." }
                ].map((pillar, i) => (
                  <li key={i} className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-tertiary-fixed shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-primary-container">{pillar.title}</p>
                      <p className="text-xs text-on-surface-variant">{pillar.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="pt-4">
            <Button variant="machined" className="w-full flex items-center justify-center gap-2">
              <Download className="w-4 h-4" /> Download Full PDF (14.2 MB)
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
