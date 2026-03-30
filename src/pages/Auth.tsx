import React, { useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Card, Button, Modal } from "@/src/components/ui-base";
import { 
  Shield, 
  Lock, 
  Mail, 
  Globe, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  Zap, 
  Users, 
  Slack, 
  Github, 
  ArrowLeft 
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { motion } from 'motion/react';

const Auth = () => {
  const { type } = useParams();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const inviteCode = searchParams.get('code');

  const renderContent = () => {
    if (isSuccess) {
      return (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-8"
        >
          <div className="w-20 h-20 machined-satin rounded-3xl flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10 text-tertiary-fixed" />
          </div>
          <div className="space-y-4">
            <h2 className="text-4xl font-headline font-extrabold text-primary-container">Action Successful</h2>
            <p className="text-on-surface-variant text-lg">Your account has been updated. You can now proceed to the dashboard.</p>
          </div>
          <Button variant="machined" className="w-full">Go to Dashboard</Button>
        </motion.div>
      );
    }

    switch (type) {
      case 'sso':
        return (
          <div className="space-y-10">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 machined-satin rounded-2xl flex items-center justify-center mx-auto">
                <Globe className="w-8 h-8 text-tertiary-fixed" />
              </div>
              <h2 className="text-4xl font-headline font-extrabold text-primary-container">Enterprise SSO</h2>
              <p className="text-on-surface-variant">Sign in using your organization's identity provider.</p>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Work Email</label>
                <input 
                  type="email" 
                  placeholder="name@company.com"
                  className="w-full bg-surface-container p-4 rounded-xl border border-surface-container-highest/20 text-primary-container font-bold"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <Button variant="machined" className="w-full" onClick={() => setIsSuccess(true)}>Continue with SSO</Button>
            </div>
            <div className="pt-6 border-t border-surface-container-highest/10">
              <p className="text-center text-xs text-on-surface-variant">
                Supported providers: Okta, Azure AD, Google Workspace, SAML 2.0
              </p>
            </div>
          </div>
        );

      case 'invite':
        return (
          <div className="space-y-10">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 machined-satin rounded-2xl flex items-center justify-center mx-auto">
                <Users className="w-8 h-8 text-tertiary-fixed" />
              </div>
              <h2 className="text-4xl font-headline font-extrabold text-primary-container">Join Echelon AI</h2>
              <p className="text-on-surface-variant">You've been invited to join the <span className="text-primary-container font-bold">Engineering Hub</span>.</p>
            </div>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Full Name</label>
                  <input type="text" className="w-full bg-surface-container p-4 rounded-xl border border-surface-container-highest/20 text-primary-container font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Password</label>
                  <input type="password" className="w-full bg-surface-container p-4 rounded-xl border border-surface-container-highest/20 text-primary-container font-bold" />
                </div>
              </div>
              <Button variant="machined" className="w-full" onClick={() => setIsSuccess(true)}>Accept Invitation</Button>
            </div>
            <div className="p-4 bg-surface-container-low rounded-xl border border-surface-container-highest/10 flex items-center gap-4">
              <Zap className="w-5 h-5 text-tertiary-fixed" />
              <p className="text-xs text-on-surface-variant">Your account will be automatically synced with Slack and GitHub.</p>
            </div>
          </div>
        );

      case 'reset-password':
        return (
          <div className="space-y-10">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 machined-satin rounded-2xl flex items-center justify-center mx-auto">
                <Lock className="w-8 h-8 text-tertiary-fixed" />
              </div>
              <h2 className="text-4xl font-headline font-extrabold text-primary-container">Reset Password</h2>
              <p className="text-on-surface-variant">Enter your new password below to regain access.</p>
            </div>
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">New Password</label>
                  <input 
                    type="password" 
                    className="w-full bg-surface-container p-4 rounded-xl border border-surface-container-highest/20 text-primary-container font-bold"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Confirm Password</label>
                  <input 
                    type="password" 
                    className="w-full bg-surface-container p-4 rounded-xl border border-surface-container-highest/20 text-primary-container font-bold"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>
              <Button variant="machined" className="w-full" onClick={() => setIsSuccess(true)}>Update Password</Button>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center space-y-8">
            <AlertCircle className="w-16 h-16 text-error mx-auto" />
            <h2 className="text-2xl font-headline font-bold text-primary-container">Invalid Auth Type</h2>
            <Button variant="secondary" onClick={() => window.history.back()}>Go Back</Button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-surface-container-lowest flex items-center justify-center p-6">
      <div className="max-w-xl w-full">
        <Card variant="lowest" className="p-12 shadow-2xl border border-surface-container-highest/10 relative overflow-hidden">
          {/* Background Decoration */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-tertiary-fixed/5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary-container/5 rounded-full blur-3xl"></div>
          
          {renderContent()}
        </Card>
        
        <div className="mt-8 text-center">
          <p className="text-xs text-on-surface-variant font-bold uppercase tracking-[0.2em]">Echelon AI • Secure Authentication</p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
