import React from 'react';
import { Link } from 'react-router-dom';
import { Book, Rocket, Code, Webhook, Puzzle, Brain, HelpCircle, ArrowRight, Search, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui-base';
import { motion } from 'motion/react';

const Docs = () => {
  const categories = [
    {
      title: "Getting Started",
      icon: Rocket,
      items: ["Setup guide", "First integration", "First insight"],
      path: "/docs/getting-started"
    },
    {
      title: "API Docs",
      icon: Code,
      items: ["Authentication", "/ingest", "/score", "/predict", "/recommend"],
      path: "/docs/api"
    },
    {
      title: "Webhooks",
      icon: Webhook,
      items: ["Event types", "Security", "Retries"],
      path: "/docs/webhooks"
    },
    {
      title: "Integrations",
      icon: Puzzle,
      items: ["Slack", "Microsoft Teams", "Salesforce", "Jira"],
      path: "/docs/integrations"
    },
    {
      title: "AI Agents",
      icon: Brain,
      items: ["Solver", "Evaluator", "Predictor"],
      path: "/docs/ai-agents"
    },
    {
      title: "Guides",
      icon: Book,
      items: ["How to implement performance scoring", "How to detect churn risk"],
      path: "/docs/guides"
    }
  ];

  return (
    <div className="min-h-screen bg-surface pt-24 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-24 space-y-8">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Documentation</span>
          <h1 className="font-headline text-5xl md:text-8xl font-extrabold tracking-tighter text-primary-container leading-[0.9]">
            Everything You Need to Build, Integrate, and Scale
          </h1>
          
          <div className="max-w-2xl mx-auto relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50 group-focus-within:text-tertiary-fixed transition-colors" />
            <input 
              type="text" 
              placeholder="Search documentation..." 
              className="w-full h-16 pl-16 pr-8 rounded-2xl bg-surface-container-low border border-surface-container-highest/10 focus:outline-none focus:border-tertiary-fixed/50 transition-all text-lg"
            />
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <motion.div 
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="group p-8 rounded-[32px] bg-surface-container-low border border-surface-container-highest/10 hover:border-tertiary-fixed/30 transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-2xl bg-tertiary-fixed/10 flex items-center justify-center group-hover:bg-tertiary-fixed group-hover:text-white transition-colors duration-500 mb-8">
                <cat.icon className="w-7 h-7" />
              </div>
              <h3 className="font-headline text-2xl font-extrabold text-primary-container mb-6 flex items-center justify-between">
                {cat.title}
                <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
              </h3>
              <ul className="space-y-3">
                {cat.items.map(item => (
                  <li key={item} className="text-on-surface-variant hover:text-tertiary-fixed cursor-pointer transition-colors flex items-center gap-2 text-sm font-medium">
                    <div className="w-1 h-1 rounded-full bg-tertiary-fixed/30" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Help Section */}
        <section className="mt-32 p-12 rounded-[48px] bg-surface-container-lowest border border-surface-container-highest/10 text-center">
          <HelpCircle className="w-12 h-12 mx-auto mb-6 text-tertiary-fixed opacity-50" />
          <h2 className="font-headline text-3xl font-extrabold text-primary-container mb-4">Can't find what you're looking for?</h2>
          <p className="text-on-surface-variant mb-8 max-w-xl mx-auto">Our support team and developer community are here to help you with any technical questions.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/support">
              <Button variant="machined">Contact Support</Button>
            </Link>
            <Button variant="outline">Join Discord Community</Button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Docs;
