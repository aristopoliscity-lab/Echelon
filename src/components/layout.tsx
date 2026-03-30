import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Zap, 
  BarChart3, 
  Users, 
  UserCircle,
  Layers,
  Target,
  TrendingUp,
  Settings,
  ChevronDown,
  MessageSquare,
  Calendar,
  FileText,
  Share2,
  Activity
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useAuth } from "@/src/hooks/useAuth";
import { ROLE_PERMISSIONS } from "@/src/types/auth";

export function Sidebar() {
  const location = useLocation();
  const { user } = useAuth();
  
  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/app/dashboard", resource: 'dashboard' },
    { name: "AI Feed", icon: Zap, path: "/app/insights", resource: 'insights' },
    { name: "Decision Engine", icon: Layers, path: "/app/actions", resource: 'decisions' },
    { name: "People", icon: Users, path: "/app/people", resource: 'people' },
    { name: "Team Analytics", icon: Users, path: "/app/teams", resource: 'team' },
    { name: "Performance", icon: BarChart3, path: "/app/performance", resource: 'performance' },
    { name: "Goals & OKRs", icon: Target, path: "/app/goals", resource: 'goals' },
    { name: "Feedback", icon: MessageSquare, path: "/app/feedback", resource: 'feedback' },
    { name: "Meetings", icon: Calendar, path: "/app/meetings", resource: 'meetings' },
    { name: "Predictions", icon: TrendingUp, path: "/app/predictions", resource: 'analytics' },
    { name: "Analytics", icon: Activity, path: "/app/analytics", resource: 'analytics' },
    { name: "Reports", icon: FileText, path: "/app/reports", resource: 'reports' },
    { name: "Integrations", icon: Share2, path: "/app/integrations", resource: 'integrations' },
    { name: "Executive Profile", icon: UserCircle, path: "/app/profile", resource: 'dashboard' },
  ];

  const filteredNavItems = navItems.filter(item => {
    if (!user) return false;
    const permissions = ROLE_PERMISSIONS[user.role];
    return permissions.some(p => p.resource === item.resource);
  });
  
  return (
    <aside className="hidden lg:flex flex-col h-full w-64 fixed left-0 top-0 bg-surface-container-low z-40 border-r border-surface-container-highest/20 py-8">
      <div className="px-6 mb-10">
        <Link to="/" className="flex flex-col group">
          <span className="text-xl font-headline font-black text-primary-container group-hover:text-tertiary-fixed-dim transition-colors">Intelligence Layer</span>
          <span className="text-[10px] text-on-surface-variant uppercase tracking-widest mt-1 font-bold">Strategic Oversight</span>
        </Link>
      </div>
      
      <nav className="flex-1 space-y-1 px-3 overflow-y-auto custom-scrollbar">
        {filteredNavItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 hover:translate-x-1",
              location.pathname === item.path 
                ? "bg-surface-container-lowest text-tertiary-fixed-dim border-l-4 border-tertiary-fixed shadow-sm" 
                : "text-on-surface-variant hover:bg-surface-container"
            )}
          >
            <item.icon className="w-4 h-4" />
            {item.name}
          </Link>
        ))}
        
        <div className="pt-4 pb-2 px-4">
          <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">System</p>
        </div>
        <Link
          to="/app/settings"
          className={cn(
            "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 hover:translate-x-1",
            location.pathname === "/app/settings" 
              ? "bg-surface-container-lowest text-tertiary-fixed-dim border-l-4 border-tertiary-fixed shadow-sm" 
              : "text-on-surface-variant hover:bg-surface-container"
          )}
        >
          <Settings className="w-4 h-4" />
          Settings
        </Link>
      </nav>
      
      <div className="px-6 mt-auto space-y-4">
        <Link to="/onboarding" className="block p-4 bg-tertiary-fixed/10 border border-tertiary-fixed/20 rounded-xl hover:bg-tertiary-fixed/20 transition-colors">
          <p className="text-[10px] font-bold text-on-tertiary-container uppercase tracking-widest mb-1">Onboarding</p>
          <p className="text-xs font-medium text-on-surface">Re-run Synthesis</p>
        </Link>
        <div className="p-4 bg-surface-container rounded-xl">
          <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">System Status</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-tertiary-fixed animate-pulse"></div>
            <span className="text-xs font-medium text-on-surface">All Nodes Active</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export function TopNav() {
  const { user } = useAuth();
  const location = useLocation();
  const isApp = location.pathname.startsWith('/app');
  
  const marketingItems = [
    { name: "Product", path: "/product" },
    { name: "Solutions", path: "/solutions" },
    { name: "Pricing", path: "/pricing" },
    { name: "Resources", path: "/resources" },
  ];

  const appItems = [
    { name: "Dashboard", path: "/app/dashboard", resource: 'dashboard' },
    { name: "Insights", path: "/app/insights", resource: 'insights' },
    { name: "Engine", path: "/app/actions", resource: 'decisions' },
    { name: "Analytics", path: "/app/analytics", resource: 'analytics' },
    { name: "Reports", path: "/app/reports", resource: 'reports' },
  ];

  const filteredAppItems = appItems.filter(item => {
    if (!user) return false;
    const permissions = ROLE_PERMISSIONS[user.role];
    return permissions.some(p => p.resource === item.resource);
  });

  const navItems = isApp ? filteredAppItems : marketingItems;

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-surface-container-highest/20 h-16">
      <div className="flex items-center justify-between px-6 h-full w-full max-w-screen-2xl mx-auto">
        <Link to="/" className="flex items-center gap-2 group">
          <Layers className="w-6 h-6 text-primary-container group-hover:text-tertiary-fixed-dim transition-colors" />
          <span className="text-2xl font-bold tracking-tighter text-primary-container font-headline group-hover:text-tertiary-fixed-dim transition-colors">Echelon</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map(item => (
            <Link 
              key={item.path} 
              to={item.path} 
              className="text-on-surface-variant font-headline font-bold text-xs uppercase tracking-widest hover:text-tertiary-fixed-dim transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </nav>
        
        <div className="flex items-center gap-4">
          {user ? (
            <Link to="/app/profile" className="flex items-center gap-3 group">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] font-black text-primary-container uppercase tracking-tight">{user?.displayName || "Sarah Chen"}</p>
                <p className="text-[8px] text-on-surface-variant uppercase font-bold">{user?.role === 'admin' ? 'VP Engineering' : user?.role || 'Executive'}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-surface-container-highest overflow-hidden border border-surface-container-highest group-hover:border-tertiary-fixed transition-colors">
                <img 
                  src={user?.photoURL || "https://picsum.photos/seed/sarah/100/100"} 
                  alt="Profile"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </Link>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/auth/login" className="text-xs font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary-container transition-colors">Login</Link>
              <Link to="/demo" className="bg-primary-container text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-primary-container/90 transition-all shadow-sm">Get Demo</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export function BottomNav() {
  const location = useLocation();
  const { user } = useAuth();

  const navItems = [
    { name: "Home", icon: LayoutDashboard, path: "/app/dashboard", resource: 'dashboard' },
    { name: "Feed", icon: Zap, path: "/app/insights", resource: 'insights' },
    { name: "Engine", icon: Layers, path: "/app/actions", resource: 'decisions' },
    { name: "Team", icon: Users, path: "/app/teams", resource: 'team' },
    { name: "Profile", icon: UserCircle, path: "/app/profile", resource: 'dashboard' },
  ];

  const filteredNavItems = navItems.filter(item => {
    if (!user) return false;
    const permissions = ROLE_PERMISSIONS[user.role];
    return permissions.some(p => p.resource === item.resource);
  });

  return (
    <nav className="lg:hidden fixed bottom-0 w-full z-50 bg-surface-container-lowest/90 backdrop-blur-xl border-t border-surface-container-highest shadow-[0_-4px_12px_rgba(0,0,0,0.05)] rounded-t-xl h-16 flex justify-around items-center px-4">
      {filteredNavItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={cn(
            "flex flex-col items-center justify-center transition-all duration-300",
            location.pathname === item.path ? "text-tertiary-fixed-dim scale-110" : "text-on-surface-variant"
          )}
        >
          <item.icon className="w-5 h-5" />
          <span className="text-[10px] uppercase tracking-widest mt-1 font-bold">{item.name}</span>
        </Link>
      ))}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-surface-container-highest/20 py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2 group">
            <Layers className="w-6 h-6 text-primary-container group-hover:text-tertiary-fixed-dim transition-colors" />
            <span className="text-2xl font-bold tracking-tighter text-primary-container font-headline group-hover:text-tertiary-fixed-dim transition-colors">Echelon</span>
          </Link>
          <p className="text-on-surface-variant text-sm leading-relaxed">
            Architecting the future of organizational intelligence. 
            Strategic oversight powered by neural synthesis.
          </p>
        </div>
        
        <div>
          <h4 className="font-headline font-bold text-primary-container mb-6 uppercase tracking-widest text-xs">Product</h4>
          <ul className="space-y-4">
            <li><Link to="/product" className="text-on-surface-variant hover:text-tertiary-fixed transition-colors text-sm">Overview</Link></li>
            <li><Link to="/solutions" className="text-on-surface-variant hover:text-tertiary-fixed transition-colors text-sm">Solutions</Link></li>
            <li><Link to="/pricing" className="text-on-surface-variant hover:text-tertiary-fixed transition-colors text-sm">Pricing</Link></li>
            <li><Link to="/integrations" className="text-on-surface-variant hover:text-tertiary-fixed transition-colors text-sm">Integrations</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline font-bold text-primary-container mb-6 uppercase tracking-widest text-xs">Resources</h4>
          <ul className="space-y-4">
            <li><Link to="/docs" className="text-on-surface-variant hover:text-tertiary-fixed transition-colors text-sm">Documentation</Link></li>
            <li><Link to="/support" className="text-on-surface-variant hover:text-tertiary-fixed transition-colors text-sm">Support</Link></li>
            <li><Link to="/resources" className="text-on-surface-variant hover:text-tertiary-fixed transition-colors text-sm">Whitepapers</Link></li>
            <li><Link to="/security" className="text-on-surface-variant hover:text-tertiary-fixed transition-colors text-sm">Security</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline font-bold text-primary-container mb-6 uppercase tracking-widest text-xs">Legal</h4>
          <ul className="space-y-4">
            <li><Link to="/privacy" className="text-on-surface-variant hover:text-tertiary-fixed transition-colors text-sm">Privacy Policy</Link></li>
            <li><Link to="/terms" className="text-on-surface-variant hover:text-tertiary-fixed transition-colors text-sm">Terms of Service</Link></li>
            <li><Link to="/compliance" className="text-on-surface-variant hover:text-tertiary-fixed transition-colors text-sm">Compliance</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-surface-container-highest/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest">
          © 2026 Echelon AI. All Rights Reserved.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-on-surface-variant hover:text-tertiary-fixed transition-colors text-[10px] font-bold uppercase tracking-widest">Twitter</a>
          <a href="#" className="text-on-surface-variant hover:text-tertiary-fixed transition-colors text-[10px] font-bold uppercase tracking-widest">LinkedIn</a>
          <a href="#" className="text-on-surface-variant hover:text-tertiary-fixed transition-colors text-[10px] font-bold uppercase tracking-widest">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
