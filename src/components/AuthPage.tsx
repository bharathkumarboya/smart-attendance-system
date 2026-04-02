import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Loader2, ArrowLeft, Mail, Lock, Eye, EyeOff, Phone, Shield } from 'lucide-react';
import type { UserProfile } from '@/lib/mockData';
import { getDefaultUser } from '@/lib/mockData';

interface AuthPageProps {
  onLogin: (user: UserProfile) => void;
  onBack: () => void;
}

type AuthMode = 'email' | 'phone';

export default function AuthPage({ onLogin, onBack }: AuthPageProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [authMode, setAuthMode] = useState<AuthMode>('email');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { setError('Please enter email and password'); return; }
    setIsLoading(true);
    setError(null);
    setTimeout(() => { onLogin(getDefaultUser()); setIsLoading(false); }, 600);
  };

  const handleSendOtp = () => {
    if (!phoneNumber || phoneNumber.length < 10) { setError('Enter a valid phone number'); return; }
    setError(null);
    setIsLoading(true);
    setTimeout(() => { setOtpSent(true); setIsLoading(false); }, 500);
  };

  const handleVerifyOtp = () => {
    if (!otp || otp.length < 4) { setError('Enter the OTP'); return; }
    setError(null);
    setIsLoading(true);
    setTimeout(() => { onLogin(getDefaultUser()); setIsLoading(false); }, 600);
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    setError(null);
    setTimeout(() => { onLogin(getDefaultUser()); setIsLoading(false); }, 600);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4 font-sans relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <button onClick={onBack} className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-xs font-bold uppercase tracking-widest">
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="w-full max-w-md z-10">
        <div className="glass p-8 sm:p-10 rounded-3xl cyber-border relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary" />

          {/* Title */}
          <div className="mb-8 text-center">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl overflow-hidden cyber-border">
              <img src="/logo.svg" alt="Logo" className="w-full h-full object-contain bg-background" />
            </div>
            <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-1">
              Smart <span className="gradient-text">Attendance</span>
            </motion.h1>
            <p className="text-muted-foreground text-[10px] uppercase tracking-[0.2em] font-bold">Sign in to continue</p>
          </div>

          {/* Google Sign In */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-3 px-6 py-3 rounded-xl border border-foreground/10 bg-foreground/5 hover:bg-foreground/10 transition-all text-sm font-bold mb-4 disabled:opacity-50"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
            Sign in with Google
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-foreground/10" />
            <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">or</span>
            <div className="flex-1 h-px bg-foreground/10" />
          </div>

          {/* Mode toggle */}
          <div className="flex gap-2 mb-5">
            <button type="button" onClick={() => { setAuthMode('email'); setError(null); setOtpSent(false); }} className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${authMode === 'email' ? 'bg-primary text-primary-foreground' : 'bg-foreground/5 text-muted-foreground hover:text-foreground'}`}>
              Email
            </button>
            <button type="button" onClick={() => { setAuthMode('phone'); setError(null); }} className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${authMode === 'phone' ? 'bg-primary text-primary-foreground' : 'bg-foreground/5 text-muted-foreground hover:text-foreground'}`}>
              Mobile OTP
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded-xl text-destructive text-xs font-bold text-center">{error}</div>
          )}

          {/* Email form */}
          {authMode === 'email' && (
            <form onSubmit={handleEmailLogin} className="space-y-4">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1.5 block">Email</label>
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-foreground/5 cyber-border focus-within:ring-1 focus-within:ring-primary/50 transition-all">
                  <Mail className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="bg-transparent flex-1 outline-none text-sm placeholder:text-muted-foreground/40" autoComplete="email" />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1.5 block">Password</label>
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-foreground/5 cyber-border focus-within:ring-1 focus-within:ring-primary/50 transition-all">
                  <Lock className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="bg-transparent flex-1 outline-none text-sm placeholder:text-muted-foreground/40" autoComplete="current-password" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <button type="submit" disabled={isLoading} className="w-full flex items-center justify-center gap-3 px-6 py-3.5 bg-foreground text-background font-black uppercase tracking-widest text-sm hover:bg-primary transition-all duration-300 disabled:opacity-50 rounded-xl group mt-2">
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Sign In <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" /></>}
              </button>
            </form>
          )}

          {/* Phone OTP form */}
          {authMode === 'phone' && (
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1.5 block">Mobile Number</label>
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-foreground/5 cyber-border focus-within:ring-1 focus-within:ring-primary/50 transition-all">
                  <Phone className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  <input type="tel" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} placeholder="+91 9876543210" className="bg-transparent flex-1 outline-none text-sm placeholder:text-muted-foreground/40" disabled={otpSent} />
                </div>
              </div>
              {otpSent && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1.5 block">Enter OTP</label>
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-foreground/5 cyber-border focus-within:ring-1 focus-within:ring-primary/50 transition-all">
                    <Shield className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    <input type="text" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="Enter 6-digit OTP" className="bg-transparent flex-1 outline-none text-sm tracking-[0.3em] placeholder:tracking-normal placeholder:text-muted-foreground/40" maxLength={6} autoFocus />
                  </div>
                </motion.div>
              )}
              <button type="button" onClick={otpSent ? handleVerifyOtp : handleSendOtp} disabled={isLoading} className="w-full flex items-center justify-center gap-3 px-6 py-3.5 bg-foreground text-background font-black uppercase tracking-widest text-sm hover:bg-primary transition-all duration-300 disabled:opacity-50 rounded-xl group mt-2">
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : otpSent ? <>Verify OTP <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" /></> : 'Send OTP'}
              </button>
              {otpSent && (
                <button type="button" onClick={() => { setOtpSent(false); setOtp(''); }} className="w-full text-center text-[10px] text-muted-foreground hover:text-foreground transition-colors font-bold uppercase tracking-widest">
                  Change number
                </button>
              )}
            </div>
          )}

          <p className="mt-6 text-center text-[10px] text-muted-foreground/60">Demo mode — any credentials will work</p>
        </div>
      </motion.div>
    </div>
  );
}
