import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Shield, TrendingUp, Users, BarChart3, ArrowRight, CheckCircle2, Slack, Github, Database, MessageSquare, Briefcase, Mail } from 'lucide-react';
import { Button } from '../components/ui-base';
import { motion } from 'motion/react';

const Integrations = () => {
  const categories = [
    {
      name: "Communication",
      desc: "Sentiment & Velocity Synthesis",
      tools: [
        { name: "Slack", desc: "Real-time sentiment analysis", icon: MessageSquare },
        { name: "Microsoft Teams", desc: "Collaboration velocity", icon: MessageSquare },
        { name: "Discord", desc: "Community engagement", icon: MessageSquare }
      ]
    },
    {
      name: "Engineering",
      desc: "Technical Health & Output",
      tools: [
        { name: "GitHub", desc: "Commit velocity & quality", icon: Github },
        { name: "GitLab", desc: "Pipeline efficiency", icon: Github },
        { name: "Jira", desc: "Project precision", icon: Briefcase }
      ]
    },
    {
      name: "Revenue",
      desc: "Growth & Alignment",
      tools: [
        { name: "Salesforce", desc: "Pipeline health", icon: Database },
        { name: "HubSpot", desc: "Customer alignment", icon: Database },
        { name: "Stripe", desc: "Revenue synthesis", icon: Database }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-surface pt-24 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-24 space-y-4">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Seamless Connectivity</span>
          <h1 className="font-headline text-5xl md:text-8xl font-extrabold tracking-tighter text-primary-container leading-[0.9]">
            The Integrated Intelligence Layer
          </h1>
          <p className="text-on-surface-variant max-w-2xl mx-auto text-lg md:text-xl">
            Echelon synthesizes signals from the tools your team already uses. 
            No new workflows required—just pure architectural intelligence.
          </p>
        </div>

        {/* Categories */}
        <div className="space-y-32">
          {categories.map((category, i) => (
            <div key={category.name} className="space-y-12">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-surface-container-highest/10 pb-8">
                <div className="space-y-2">
                  <h2 className="font-headline text-4xl font-extrabold text-primary-container tracking-tighter">{category.name}</h2>
                  <p className="text-on-surface-variant uppercase text-[10px] font-bold tracking-widest">{category.desc}</p>
                </div>
                <Button variant="secondary" size="sm">View All {category.name} <ArrowRight className="w-4 h-4 ml-2" /></Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {category.tools.map((tool, j) => (
                  <motion.div 
                    key={tool.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: j * 0.1 }}
                    className="group p-8 rounded-3xl bg-surface-container-low border border-surface-container-highest/10 hover:border-tertiary-fixed/30 transition-all duration-500 hover:shadow-xl"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-surface-container-lowest flex items-center justify-center mb-6 group-hover:bg-tertiary-fixed group-hover:text-white transition-colors duration-500">
                      <tool.icon className="w-7 h-7" />
                    </div>
                    <h3 className="font-headline text-xl font-bold text-primary-container mb-2">{tool.name}</h3>
                    <p className="text-sm text-on-surface-variant mb-6">{tool.desc}</p>
                    <div className="flex items-center gap-2 text-[10px] font-bold text-tertiary-fixed uppercase tracking-widest">
                      <CheckCircle2 className="w-4 h-4" /> Certified Integration
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Custom Integration CTA */}
        <section className="mt-32 p-12 lg:p-24 rounded-[48px] bg-primary-container text-on-primary-container text-center space-y-8 relative overflow-hidden">
          <div className="relative z-10 space-y-8">
            <h2 className="font-headline text-4xl md:text-6xl font-extrabold tracking-tighter leading-tight">Need a Custom Synthesis?</h2>
            <p className="text-on-primary-container/80 max-w-2xl mx-auto text-lg leading-relaxed">
              Our Intelligence Architects can build custom connectors for your proprietary data streams. 
              Unify your entire organizational signal into a single source of truth.
            </p>
            <div className="flex justify-center gap-4">
              <Link to="/demo">
                <Button variant="machined" size="lg">Contact Architecture Team</Button>
              </Link>
              <Link to="/docs">
                <Button variant="secondary" size="lg">View API Docs</Button>
              </Link>
            </div>
          </div>
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-tertiary-fixed/20 blur-[120px] -z-0"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-fixed/20 blur-[120px] -z-0"></div>
        </section>
      </div>
    </div>
  );
};

export default Integrations;
