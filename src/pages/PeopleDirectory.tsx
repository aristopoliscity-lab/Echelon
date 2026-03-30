import React, { useState } from 'react';
import { Users, Search, Filter, ArrowRight, TrendingUp, Shield, Zap, Mail, MoreVertical, MapPin, Briefcase, Globe } from 'lucide-react';
import { Button, Card } from '../components/ui-base';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const PeopleDirectory = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const employees = [
    { id: "1", name: "Sarah Chen", role: "VP Engineering", team: "Leadership", status: "Active", score: 98, location: "San Francisco", email: "sarah.chen@echelon.ai", img: "https://picsum.photos/seed/sarah/100/100" },
    { id: "2", name: "Marcus Thorne", role: "Principal Architect", team: "Core Engine", status: "Active", score: 96, location: "London", email: "marcus.t@echelon.ai", img: "https://picsum.photos/seed/marcus/100/100" },
    { id: "3", name: "Elena Vance", role: "Head of Product", team: "Product", status: "Active", score: 94, location: "New York", email: "elena.v@echelon.ai", img: "https://picsum.photos/seed/elena/100/100" },
    { id: "4", name: "David Chen", role: "Senior Data Scientist", team: "AI Synthesis", status: "Active", score: 92, location: "Singapore", email: "david.c@echelon.ai", img: "https://picsum.photos/seed/david/100/100" },
    { id: "5", name: "Aria Stark", role: "Full Stack Engineer", team: "Core Engine", status: "On Leave", score: 88, location: "Berlin", email: "aria.s@echelon.ai", img: "https://picsum.photos/seed/aria/100/100" },
    { id: "6", name: "Julian Black", role: "UX Director", team: "Design", status: "Active", score: 95, location: "San Francisco", email: "julian.b@echelon.ai", img: "https://picsum.photos/seed/julian/100/100" },
    { id: "7", name: "Sofia Rodriguez", role: "DevOps Lead", team: "Infrastructure", status: "Active", score: 91, location: "Madrid", email: "sofia.r@echelon.ai", img: "https://picsum.photos/seed/sofia/100/100" },
    { id: "8", name: "Kenji Sato", role: "Security Engineer", team: "Infrastructure", status: "Active", score: 97, location: "Tokyo", email: "kenji.s@echelon.ai", img: "https://picsum.photos/seed/kenji/100/100" },
  ];

  const filteredEmployees = employees.filter(e => 
    e.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    e.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.team.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 lg:p-12 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Talent Heatmap</span>
          <h1 className="text-4xl font-headline font-extrabold tracking-tighter text-primary-container">People Directory</h1>
          <p className="text-on-surface-variant text-lg">Organizational node mapping and performance synthesis.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm">Export Directory</Button>
          <Button variant="machined" size="sm">Add New Node</Button>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Nodes", value: "1,240", icon: Users },
          { label: "Avg Synthesis Score", value: "92.4", icon: Zap },
          { label: "Active Signals", value: "98%", icon: Activity },
          { label: "Global Presence", value: "24 Cities", icon: Globe },
        ].map((stat, i) => (
          <Card key={i} variant="low" className="p-6 space-y-2">
            <div className="flex items-center justify-between">
              <stat.icon className="w-5 h-5 text-tertiary-fixed" />
              <span className="text-[10px] font-bold text-tertiary-fixed uppercase tracking-widest">Live</span>
            </div>
            <div className="text-2xl font-headline font-black text-primary-container">{stat.value}</div>
            <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{stat.label}</div>
          </Card>
        ))}
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50" />
          <input 
            type="text" 
            placeholder="Search by name, role, or team..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface-container-low border border-surface-container-highest/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-tertiary-fixed transition-colors"
          />
        </div>
        <Button variant="secondary" className="flex items-center gap-2">
          <Filter className="w-4 h-4" /> Filters
        </Button>
      </div>

      {/* Employee Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredEmployees.map((employee, i) => (
          <motion.div
            key={employee.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link to={`/app/people/${employee.id}`}>
              <Card variant="low" className="group p-6 hover:border-tertiary-fixed/30 transition-all duration-500 cursor-pointer overflow-hidden relative">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-surface-container-highest group-hover:border-tertiary-fixed transition-colors">
                    <img src={employee.img} alt={employee.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-headline font-black text-primary-container tracking-tighter">{employee.score}</div>
                    <div className="text-[8px] font-bold text-tertiary-fixed uppercase tracking-widest">Synthesis</div>
                  </div>
                </div>
                
                <div className="space-y-1 mb-6">
                  <h3 className="font-headline font-bold text-primary-container group-hover:text-tertiary-fixed transition-colors">{employee.name}</h3>
                  <p className="text-xs text-on-surface-variant font-medium">{employee.role}</p>
                </div>

                <div className="space-y-3 pt-4 border-t border-surface-container-highest/10">
                  <div className="flex items-center gap-2 text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">
                    <Briefcase className="w-3 h-3" /> {employee.team}
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">
                    <MapPin className="w-3 h-3" /> {employee.location}
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">
                    <div className={cn("w-1.5 h-1.5 rounded-full", employee.status === 'Active' ? 'bg-tertiary-fixed' : 'bg-on-surface-variant/30')} />
                    {employee.status}
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 w-full h-1 bg-tertiary-fixed/10 group-hover:bg-tertiary-fixed transition-colors" />
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredEmployees.length === 0 && (
        <div className="text-center py-20 space-y-4">
          <Users className="w-12 h-12 text-on-surface-variant/30 mx-auto" />
          <h2 className="text-xl font-bold text-primary-container">No nodes found</h2>
          <p className="text-on-surface-variant">Adjust your search or filters to find organizational signals.</p>
        </div>
      )}
    </div>
  );
};

const Activity = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
);

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

export default PeopleDirectory;
