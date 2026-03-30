import React from 'react';
import { Zap, TrendingUp, BarChart3, Users, Shield, ArrowRight, CheckCircle2, Globe, Cpu, Layers, MessageSquare, Activity, Target } from 'lucide-react';
import { Button } from '../components/ui-base';
import { motion } from 'motion/react';
import { useParams, Link } from 'react-router-dom';

const productData = {
  'performance-scoring': {
    title: "Performance Scoring",
    tagline: "Architectural Evaluation",
    desc: "Move beyond subjective reviews. Echelon provides a real-time, data-driven performance score for every node in your organization.",
    icon: BarChart3,
    benefits: [
      "Real-time Signal Synthesis",
      "Bias-free Evaluation",
      "Velocity Tracking",
      "Alignment Scoring"
    ],
    img: "https://picsum.photos/seed/perf/1200/800"
  },
  'ai-insights': {
    title: "AI Insights Feed",
    tagline: "Unstructured Signal Synthesis",
    desc: "Our engine transforms massive streams of unstructured data from Slack, Jira, and GitHub into actionable executive intelligence.",
    icon: Zap,
    benefits: [
      "Sentiment Analysis",
      "Blocker Detection",
      "Cultural Synthesis",
      "Executive Briefing"
    ],
    img: "https://picsum.photos/seed/insights/1200/800"
  },
  'prediction-engine': {
    title: "Prediction Engine",
    tagline: "Anticipate the Shift",
    desc: "Forecast attrition, market shifts, and talent gaps with 98.4% surgical accuracy before they impact your organization.",
    icon: TrendingUp,
    benefits: [
      "Churn Risk Prediction",
      "Burnout Detection",
      "Talent Gap Analysis",
      "Market Signal Forecasting"
    ],
    img: "https://picsum.photos/seed/predict-detail/1200/800"
  },
  'automation-engine': {
    title: "Automation Engine",
    tagline: "One-Click Orchestration",
    desc: "Deploy automated responses or strategic adjustments directly to your leadership teams with real-time tracking.",
    icon: Cpu,
    benefits: [
      "Workflow Orchestration",
      "Automated Briefing",
      "Strategic Adjustments",
      "Real-time Tracking"
    ],
    img: "https://picsum.photos/seed/auto/1200/800"
  },
  'employee-mirror': {
    title: "Employee Mirror",
    tagline: "Reflective Intelligence",
    desc: "Digital twin technology that provides employees and managers with a reflective view of performance and growth.",
    icon: Users,
    benefits: [
      "Digital Twin Simulation",
      "Continuous Feedback",
      "Growth Pathing",
      "Team Dynamics Mirror"
    ],
    img: "https://picsum.photos/seed/mirror/1200/800"
  },
  'analytics': {
    title: "Advanced Analytics",
    tagline: "Deep Strategic Oversight",
    desc: "Deep-dive visualization of organizational health, velocity, and alignment across every strategic node.",
    icon: Layers,
    benefits: [
      "Global Health Dashboards",
      "Velocity Heatmaps",
      "Alignment Visualization",
      "Custom Intelligence Reports"
    ],
    img: "https://picsum.photos/seed/analytics-detail/1200/800"
  }
};

const ProductDetail = () => {
  const { feature } = useParams();
  const currentProduct = feature && productData[feature as keyof typeof productData] ? productData[feature as keyof typeof productData] : null;

  if (!currentProduct) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-headline font-bold text-primary-container">Feature Not Found</h1>
          <Link to="/product/overview">
            <Button variant="machined">Back to Overview</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface pt-24 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row items-center gap-20 mb-32">
          <div className="lg:w-1/2 space-y-8">
            <Link to="/product/overview" className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em] hover:underline">← Product Overview</Link>
            <div className="w-16 h-16 rounded-2xl bg-tertiary-fixed/10 flex items-center justify-center">
              <currentProduct.icon className="w-8 h-8 text-tertiary-fixed" />
            </div>
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter text-primary-container leading-[1.1]">
              {currentProduct.title}
            </h1>
            <p className="text-on-surface-variant text-lg md:text-2xl font-light leading-relaxed">
              {currentProduct.desc}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentProduct.benefits.map(benefit => (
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
              <img src={currentProduct.img} alt={currentProduct.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>

        {/* Deep Dive Section */}
        <section className="py-32 px-12 lg:px-24 rounded-[48px] bg-surface-container-lowest border border-surface-container-highest/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="font-headline text-4xl font-extrabold text-primary-container tracking-tighter">Architectural Integration</h2>
              <p className="text-on-surface-variant text-lg leading-relaxed">
                {currentProduct.title} doesn't exist in a vacuum. It integrates seamlessly 
                with the rest of the Echelon Intelligence Layer to provide a unified 
                organizational signal.
              </p>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-tertiary-fixed/10 flex items-center justify-center shrink-0">
                    <Activity className="w-5 h-5 text-tertiary-fixed" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary-container">Real-time Synthesis</h4>
                    <p className="text-sm text-on-surface-variant">Signals are processed and scored in real-time across the global network.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-tertiary-fixed/10 flex items-center justify-center shrink-0">
                    <Shield className="w-5 h-5 text-tertiary-fixed" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary-container">Secure Processing</h4>
                    <p className="text-sm text-on-surface-variant">All intelligence is processed within your isolated organizational layer.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-low p-8 rounded-3xl border border-surface-container-highest/10">
              <div className="space-y-4">
                <div className="h-4 w-1/2 bg-surface-container-highest/20 rounded-full"></div>
                <div className="h-32 w-full bg-surface-container-highest/10 rounded-2xl"></div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="h-20 bg-surface-container-highest/10 rounded-xl"></div>
                  <div className="h-20 bg-surface-container-highest/10 rounded-xl"></div>
                  <div className="h-20 bg-surface-container-highest/10 rounded-xl"></div>
                </div>
                <div className="h-4 w-3/4 bg-surface-container-highest/20 rounded-full"></div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="mt-32 text-center space-y-8">
          <h2 className="font-headline text-4xl font-extrabold text-primary-container">Ready to see {currentProduct.title} in action?</h2>
          <Link to="/demo">
            <Button variant="machined" size="lg">Request Executive Walkthrough <ArrowRight className="w-4 h-4 ml-2" /></Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
