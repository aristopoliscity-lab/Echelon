import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, Github, Chrome, Shield, Zap } from 'lucide-react';
import { Button } from '../components/ui-base';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {
      await login();
      navigate('/app/dashboard');
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col lg:flex-row">
      {/* Left Side: Branding/Visual */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary-container p-20 flex-col justify-between relative overflow-hidden">
        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 mb-20">
            <Zap className="w-8 h-8 text-on-primary-container fill-current" />
            <span className="font-headline text-2xl font-black text-on-primary-container tracking-tighter">ECHELON</span>
          </Link>
          <div className="space-y-6 max-w-lg">
            <h1 className="font-headline text-6xl font-extrabold tracking-tighter text-on-primary-container leading-tight">
              Architectural Intelligence Awaits
            </h1>
            <p className="text-on-primary-container/80 text-xl font-light leading-relaxed">
              Log in to access your organization's intelligence layer and 
              make board-level decisions with surgical precision.
            </p>
          </div>
        </div>

        <div className="relative z-10">
          <div className="p-8 rounded-3xl bg-white/10 border border-white/20 backdrop-blur-xl space-y-4">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-on-primary-container" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-primary-container">Enterprise Security Layer Active</span>
            </div>
            <p className="text-sm text-on-primary-container/70">
              Your session is protected by Echelon's zero-trust architectural security.
            </p>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-tertiary-fixed/10 blur-[150px] -z-0"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary-fixed/10 blur-[120px] -z-0"></div>
      </div>

      {/* Right Side: Form */}
      <div className="flex-grow flex items-center justify-center p-6 lg:p-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full space-y-12"
        >
          <div className="space-y-4">
            <h2 className="font-headline text-4xl font-extrabold text-primary-container tracking-tighter">Welcome Back</h2>
            <p className="text-on-surface-variant">Enter your credentials to access the intelligence layer.</p>
          </div>

          <div className="space-y-6">
            <Button 
              variant="secondary" 
              size="lg" 
              className="w-full flex items-center justify-center gap-3 py-6"
              onClick={handleGoogleLogin}
            >
              <Chrome className="w-5 h-5" /> Continue with Google
            </Button>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-surface-container-highest/10"></div>
              </div>
              <div className="relative flex justify-center text-[10px] font-bold uppercase tracking-widest">
                <span className="bg-surface px-4 text-on-surface-variant">Or continue with email</span>
              </div>
            </div>

            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-2">Work Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50" />
                  <input 
                    type="email" 
                    placeholder="marcus@hexa.com" 
                    className="w-full bg-surface-container-low border border-surface-container-highest/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-tertiary-fixed transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center px-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Password</label>
                  <Link to="/auth/forgot" className="text-[10px] font-bold uppercase tracking-widest text-tertiary-fixed hover:underline">Forgot?</Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50" />
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    className="w-full bg-surface-container-low border border-surface-container-highest/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-tertiary-fixed transition-colors"
                  />
                </div>
              </div>
              <Button variant="machined" size="lg" className="w-full py-6 text-lg">Log In <ArrowRight className="w-4 h-4 ml-2" /></Button>
            </form>
          </div>

          <p className="text-center text-sm text-on-surface-variant">
            Don't have an account? <Link to="/auth/signup" className="font-bold text-tertiary-fixed hover:underline">Request Access</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
