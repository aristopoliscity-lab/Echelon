import React from 'react';
import { Card } from './ui-base';
import { Info } from 'lucide-react';

interface PagePlaceholderProps {
  title: string;
  description?: string;
}

export const PagePlaceholder: React.FC<PagePlaceholderProps> = ({ title, description }) => {
  return (
    <div className="p-6 lg:p-12 space-y-8 max-w-7xl mx-auto">
      <div className="space-y-2">
        <h1 className="text-4xl font-headline font-extrabold tracking-tighter text-primary-container">{title}</h1>
        {description && <p className="text-on-surface-variant text-lg">{description}</p>}
      </div>
      
      <Card variant="low" className="p-12 flex flex-col items-center justify-center text-center space-y-6 border-dashed border-2">
        <div className="w-16 h-16 rounded-full bg-primary-container/10 flex items-center justify-center">
          <Info className="w-8 h-8 text-primary-container" />
        </div>
        <div className="space-y-2 max-w-md">
          <h2 className="text-2xl font-bold text-primary-container">Architectural Blueprint in Progress</h2>
          <p className="text-on-surface-variant">
            This module is currently being synthesized by the Echelon AI. 
            The structural integrity of this page will be finalized in the next deployment cycle.
          </p>
        </div>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-32 bg-surface-container-low rounded-2xl animate-pulse border border-surface-container-highest/10" />
        ))}
      </div>
    </div>
  );
};
