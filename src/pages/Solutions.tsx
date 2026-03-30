import React from 'react';
import { Shield, TrendingUp, Users, Target, Rocket, Building2, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui-base';
import { motion } from 'motion/react';
import { useParams, Link } from 'react-router-dom';

const solutionsData = {
  executives: {
    title: "For Executives",
    tagline: "Strategic Oversight at Scale",
    desc: "Transform organizational noise into a high-fidelity intelligence layer. Make board-level decisions with surgical precision.",
    icon: Target,
    benefits: [
      "Real-time ROI Tracking",
      "Strategic Alignment Heatmaps",
      "Executive Signal Synthesis",
      "Board-ready Reporting"
    ],
    img: "https://picsum.photos/seed/exec/1200/800"
  },
  'hr-leaders': {
    title: "For HR Leaders",
    tagline: "Predictive Talent Management",
    desc: "Move beyond reactive HR. Predict attrition, identify high-potential talent, and architect a high-performance culture.",
    icon: Users,
    benefits: [
      "Churn Risk Prediction",
      "Talent Density Analysis",
      "Cultural Sentiment Tracking",
      "Automated Onboarding Flow"
    ],
    img: "https://picsum.photos/seed/hr/1200/800"
  },
  managers: {
    title: "For Managers",
    tagline: "Team Velocity & Alignment",
    desc: "Optimize your team's output without the overhead. Get real-time insights into burnout, blockers, and performance trends.",
    icon: TrendingUp,
    benefits: [
      "Burnout Detection",
      "Blocker Identification",
      "Performance Scoring",
      "AI-assisted 1:1 Briefs"
    ],
    img: "https://picsum.photos/seed/manager/1200/800"
  },
  startups: {
    title: "For Startups",
    tagline: "Scale with Precision",
    desc: "Build the foundation for a high-performance organization from day one. Maintain architectural clarity as you double in size.",
    icon: Rocket,
    benefits: [
      "Rapid Onboarding",
      "Core Value Alignment",
      "Agile Performance Tracking",
      "Scalable Intelligence Layer"
    ],
    img: "https://picsum.photos/seed/startup/1200/800"
  },
  enterprise: {
    title: "For Enterprise",
    tagline: "Global Organizational Intelligence",
    desc: "Unify disparate data streams across global offices into a single source of truth for organizational health.",
    icon: Building2,
    benefits: [
      "Global Signal Synthesis",
      "Enterprise-grade Security",
      "Custom ML Model Training",
      "Multi-region Compliance"
    ],
    img: "https://picsum.photos/seed/enterprise/1200/800"
  }
};

const Solutions = () => {
  const { type } = useParams();
  const currentSolution = type && solutionsData[type as keyof typeof solutionsData] ? solutionsData[type as keyof typeof solutionsData] : null;

  if (currentSolution) {
    return (
      <div className="min-h-screen bg-surface pt-24 pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-20 mb-32">
            <div className="lg:w-1/2 space-y-8">
              <Link to="/solutions" className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em] hover:underline">← All Solutions</Link>
              <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter text-primary-container leading-[1.1]">
                {currentSolution.title}
              </h1>
              <p className="text-on-surface-variant text-lg md:text-2xl font-light leading-relaxed">
                {currentSolution.desc}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentSolution.benefits.map(benefit => (
                  <div key={benefit} className="flex items-center gap-3 p-4 rounded-2xl bg-surface-container-low border border-surface-container-highest/10">
                    <CheckCircle2 className="w-5 h-5 text-tertiary-fixed" />
                    <span className="text-sm font-bold text-primary-container">{benefit}</span>
                  </div>
                ))}
              </div>
                <Link to="/demo">
                  <Button variant="machined" size="lg" className="mt-8">Get Executive Demo</Button>
                </Link>
            </div>
            <div className="lg:w-1/2">
              <div className="aspect-video bg-surface-container-low rounded-[40px] overflow-hidden border border-surface-container-highest/20 shadow-2xl">
                <img src={currentSolution.img} alt={currentSolution.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface pt-24 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24 space-y-4">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Strategic Alignment</span>
          <h1 className="font-headline text-5xl md:text-8xl font-extrabold tracking-tighter text-primary-container leading-[0.9]">
            Architected for Every Leader
          </h1>
          <p className="text-on-surface-variant max-w-2xl mx-auto text-lg md:text-xl">
            Echelon provides the intelligence layer needed to maintain precision across 
            every level of your organization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(solutionsData).map(([key, solution], i) => (
            <motion.div 
              key={key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group p-8 rounded-3xl bg-surface-container-low border border-surface-container-highest/10 hover:border-tertiary-fixed/30 transition-all duration-500 hover:shadow-2xl flex flex-col"
            >
              <div className="w-14 h-14 rounded-2xl bg-tertiary-fixed/10 flex items-center justify-center group-hover:bg-tertiary-fixed group-hover:text-white transition-colors duration-500 mb-6">
                <solution.icon className="w-7 h-7" />
              </div>
              <h3 className="font-headline text-2xl font-extrabold text-primary-container mb-2">{solution.title}</h3>
              <p className="text-on-surface-variant leading-relaxed text-sm mb-8 flex-grow">{solution.desc}</p>
              <Link to={`/solutions/${key}`}>
                <Button variant="secondary" size="sm" className="w-full group-hover:bg-tertiary-fixed group-hover:text-white">
                  View Solution <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Solutions;
