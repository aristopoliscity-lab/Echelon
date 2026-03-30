import React from "react";
import { cn } from "@/src/lib/utils";

export function Button({ 
  className, 
  variant = "primary", 
  size = "md", 
  ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { 
  variant?: "primary" | "secondary" | "tertiary" | "ghost" | "machined";
  size?: "sm" | "md" | "lg";
}) {
  const variants = {
    primary: "bg-primary-container text-white hover:opacity-90",
    secondary: "bg-surface-container-highest text-on-surface hover:bg-surface-container",
    tertiary: "text-on-tertiary-fixed-variant hover:underline",
    ghost: "hover:bg-surface-container transition-colors",
    machined: "machined-satin text-white shadow-lg hover:shadow-xl active:scale-95",
  };
  
  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button 
      className={cn(
        "rounded-lg font-headline font-bold transition-all duration-200 flex items-center justify-center gap-2",
        variants[variant],
        sizes[size],
        className
      )} 
      {...props} 
    />
  );
}

export function Card({ 
  className, 
  variant = "default",
  ...props 
}: React.HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "low" | "lowest" | "glass" | "ai";
}) {
  const variants = {
    default: "bg-surface-container",
    low: "bg-surface-container-low",
    lowest: "bg-surface-container-lowest shadow-sm",
    glass: "glass-panel border border-white/20 shadow-xl",
    ai: "bg-surface-container-lowest shadow-sm ai-accent pl-6",
  };

  return (
    <div 
      className={cn(
        "rounded-xl p-6",
        variants[variant],
        className
      )} 
      {...props} 
    />
  );
}

export function Modal({ 
  isOpen, 
  onClose, 
  title, 
  children 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  title: string; 
  children: React.ReactNode; 
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-primary-container/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-surface w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden border border-surface-container-highest/20 animate-in zoom-in-95 duration-300">
        <div className="p-6 border-b border-surface-container-highest/20 flex justify-between items-center bg-surface-container-low">
          <h3 className="text-xl font-headline font-extrabold text-primary-container">{title}</h3>
          <button onClick={onClose} className="p-2 hover:bg-surface-container rounded-full transition-colors text-on-surface-variant">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        <div className="p-8 max-h-[70vh] overflow-y-auto">
          {children}
        </div>
        <div className="p-6 border-t border-surface-container-highest/20 bg-surface-container-low flex justify-end">
          <Button variant="machined" onClick={onClose}>Close Brief</Button>
        </div>
      </div>
    </div>
  );
}
