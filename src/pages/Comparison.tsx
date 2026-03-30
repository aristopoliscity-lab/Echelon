import React from 'react';
import { Check, X, Shield, Zap, TrendingUp, Users, BarChart3, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui-base';
import { motion } from 'motion/react';
import { useParams, Link } from 'react-router-dom';

const comparisonData = {
  teamflect: {
    name: "Teamflect",
    desc: "Echelon vs Teamflect: Why architectural intelligence beats basic performance tracking.",
    features: [
      { name: "Predictive Attrition Engine", echelon: true, competitor: false },
      { name: "Real-time Signal Synthesis", echelon: true, competitor: false },
      { name: "One-click Orchestration", echelon: true, competitor: false },
      { name: "AI Decision Engine", echelon: true, competitor: "Basic AI" },
      { name: "Global Organizational Mirror", echelon: true, competitor: false },
      { name: "Performance Scoring", echelon: true, competitor: true },
      { name: "1:1 Meeting Tools", echelon: true, competitor: true },
    ]
  },
  lattice: {
    name: "Lattice",
    desc: "Echelon vs Lattice: Moving beyond HR administration to strategic executive intelligence.",
    features: [
      { name: "Predictive ROI Modeling", echelon: true, competitor: false },
      { name: "Unstructured Signal Analysis", echelon: true, competitor: false },
      { name: "Architectural Precision", echelon: true, competitor: false },
      { name: "AI Decision Engine", echelon: true, competitor: "Reporting only" },
      { name: "Real-time Synthesis", echelon: true, competitor: false },
      { name: "Performance Reviews", echelon: true, competitor: true },
      { name: "Goal Tracking", echelon: true, competitor: true },
    ]
  }
};

const Comparison = () => {
  const { competitor } = useParams();
  const currentComparison = competitor && comparisonData[competitor as keyof typeof comparisonData] ? comparisonData[competitor as keyof typeof comparisonData] : null;

  return (
    <div className="min-h-screen bg-surface pt-24 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20 space-y-4">
          <span className="text-tertiary-fixed font-headline text-[10px] font-bold uppercase tracking-[0.3em]">Market Analysis</span>
          <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter text-primary-container leading-[1.1]">
            {currentComparison ? currentComparison.name : "The Echelon Advantage"}
          </h1>
          <p className="text-on-surface-variant max-w-2xl mx-auto text-lg">
            {currentComparison ? currentComparison.desc : "See why high-performance organizations choose Echelon for architectural precision over legacy tracking systems."}
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-surface-container-highest/10">
                <th className="py-8 px-6 text-left font-headline text-sm font-bold uppercase tracking-widest text-on-surface-variant">Feature Intelligence</th>
                <th className="py-8 px-6 text-center bg-primary-container/5 rounded-t-3xl">
                  <div className="font-headline text-2xl font-black text-primary-container tracking-tighter">ECHELON</div>
                </th>
                <th className="py-8 px-6 text-center">
                  <div className="font-headline text-2xl font-black text-on-surface-variant tracking-tighter">
                    {currentComparison ? currentComparison.name.toUpperCase() : "LEGACY TOOLS"}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {(currentComparison?.features || comparisonData.teamflect.features).map((feature, i) => (
                <tr key={feature.name} className="border-b border-surface-container-highest/5 hover:bg-surface-container-low transition-colors">
                  <td className="py-6 px-6">
                    <div className="font-bold text-primary-container">{feature.name}</div>
                  </td>
                  <td className="py-6 px-6 text-center bg-primary-container/5">
                    {typeof feature.echelon === 'boolean' ? (
                      feature.echelon ? <Check className="w-6 h-6 text-tertiary-fixed mx-auto" /> : <X className="w-6 h-6 text-error mx-auto" />
                    ) : (
                      <span className="text-sm font-bold text-tertiary-fixed">{feature.echelon}</span>
                    )}
                  </td>
                  <td className="py-6 px-6 text-center">
                    {typeof feature.competitor === 'boolean' ? (
                      feature.competitor ? <Check className="w-6 h-6 text-on-surface-variant/50 mx-auto" /> : <X className="w-6 h-6 text-error/50 mx-auto" />
                    ) : (
                      <span className="text-sm font-bold text-on-surface-variant/70">{feature.competitor}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* CTA Section */}
        <div className="mt-20 p-12 rounded-[40px] bg-surface-container-low border border-surface-container-highest/10 text-center space-y-8">
          <h2 className="font-headline text-4xl font-extrabold text-primary-container">Ready for Architectural Precision?</h2>
          <p className="text-on-surface-variant max-w-xl mx-auto">
            Stop tracking and start predicting. Join the organizations moving beyond 
            legacy systems to the Echelon Intelligence Layer.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/demo">
              <Button variant="machined" size="lg">Get Executive Demo</Button>
            </Link>
            <Link to="/pricing">
              <Button variant="secondary" size="lg">View Pricing</Button>
            </Link>
          </div>
        </div>

        {/* Comparison Links */}
        {!currentComparison && (
          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.entries(comparisonData).map(([key, data]) => (
              <Link key={key} to={`/compare/${key}`} className="group p-8 rounded-3xl bg-surface-container-low border border-surface-container-highest/10 hover:border-tertiary-fixed/30 transition-all">
                <h3 className="font-headline text-2xl font-bold text-primary-container mb-2">Echelon vs {data.name}</h3>
                <p className="text-sm text-on-surface-variant mb-4">{data.desc}</p>
                <span className="text-tertiary-fixed font-bold flex items-center gap-2">View Comparison <ArrowRight className="w-4 h-4" /></span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Comparison;
