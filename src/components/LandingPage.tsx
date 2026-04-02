import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { Camera, ShieldCheck, BarChart3, Award, Smartphone, Globe, Zap, ChevronRight } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage = forwardRef<HTMLDivElement, LandingPageProps>(({ onGetStarted }, ref) => {
  const featuresRef = { current: null as HTMLElement | null };

  const scrollToFeatures = () => {
    featuresRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={ref} className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground overflow-x-hidden">
      {/* Hero */}
      <header className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="z-10 max-w-5xl w-full">
          <div className="mb-8 flex justify-center">
            <div className="inline-flex items-center gap-3 rounded-2xl border border-foreground/10 bg-foreground/5 px-4 py-3 backdrop-blur-xl">
              <img src="/logo.svg" alt="Logo" className="w-10 h-10 rounded-xl object-contain" />
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-[0.3em] font-black text-primary">SmartAttendance</div>
                <div className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">AI-Powered System</div>
              </div>
            </div>
          </div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-foreground/10 bg-foreground/5 text-[11px] uppercase tracking-[0.2em] font-bold text-primary mb-8">
            <Zap className="w-3.5 h-3.5 fill-current" /> Fast · Accurate · Reliable
          </motion.div>

          <h1 className="text-[11vw] sm:text-[8vw] md:text-[7vw] lg:text-[6vw] leading-[0.9] font-black uppercase tracking-tighter mb-6">
            <span className="gradient-text">Smart</span>{' '}
            <span className="text-foreground">Attendance</span><br />
            <span className="text-foreground text-[6vw] sm:text-[4vw] md:text-[3.5vw] lg:text-[3vw]">System</span>
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            AI-powered face recognition attendance platform with real-time analytics and seamless management.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onGetStarted}
              className="group relative px-8 py-4 bg-foreground text-background font-black uppercase tracking-widest overflow-hidden transition-all duration-300 hover:pr-12 rounded-xl w-full sm:w-auto text-sm"
            >
              <span className="relative z-10">Get Started</span>
              <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 w-5 h-5" />
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
            <button
              onClick={scrollToFeatures}
              className="px-8 py-4 border border-foreground/10 font-bold uppercase tracking-widest hover:bg-foreground/5 transition-all rounded-xl w-full sm:w-auto text-sm"
            >
              Explore Features
            </button>
          </div>
        </motion.div>

        {/* Stats bar */}
        <div className="absolute bottom-8 left-0 w-full flex justify-center gap-8 sm:gap-16 md:gap-24 px-6 overflow-x-auto no-scrollbar py-4">
          {[
            { label: "Recognition", value: "99%", color: "text-primary" },
            { label: "Processing", value: "< 1s", color: "text-secondary" },
            { label: "Security", value: "AES-256", color: "text-accent" },
            { label: "Uptime", value: "99.99%", color: "text-foreground" }
          ].map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.1 }} className="text-center min-w-fit">
              <div className={`text-xl sm:text-2xl md:text-3xl font-black ${stat.color} mb-1`}>{stat.value}</div>
              <div className="text-[9px] sm:text-[10px] uppercase tracking-widest text-muted-foreground font-bold">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </header>

      {/* Features */}
      <section ref={(el) => { featuresRef.current = el; }} className="py-24 sm:py-32 px-6 max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">Core <span className="gradient-text">Capabilities</span></h2>
          <p className="text-muted-foreground uppercase tracking-widest text-sm font-bold">Engineered for excellence</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: <Camera className="w-8 h-8" />, title: "Face Recognition", desc: "Advanced neural networks for instant, accurate face matching.", color: "border-primary/20 hover:border-primary" },
            { icon: <Smartphone className="w-8 h-8" />, title: "Secure Auth", desc: "Multi-factor authentication with mobile OTP and Google OAuth.", color: "border-secondary/20 hover:border-secondary" },
            { icon: <Globe className="w-8 h-8" />, title: "Geo-Fencing", desc: "Location-aware attendance restricted to authorized premises.", color: "border-accent/20 hover:border-accent" },
            { icon: <BarChart3 className="w-8 h-8" />, title: "Live Analytics", desc: "Real-time visualization and automated reporting.", color: "border-foreground/10 hover:border-foreground" },
            { icon: <Award className="w-8 h-8" />, title: "Gamification", desc: "Incentivize with points, streaks, and digital badges.", color: "border-primary/20 hover:border-primary" },
            { icon: <ShieldCheck className="w-8 h-8" />, title: "Tamper-Proof", desc: "Immutable logs for data integrity and audit compliance.", color: "border-secondary/20 hover:border-secondary" },
          ].map((feature, i) => (
            <motion.div key={i} whileHover={{ y: -8 }} className={`glass p-8 sm:p-10 transition-all duration-500 border-b-4 rounded-2xl ${feature.color}`}>
              <div className="mb-6 p-4 w-fit rounded-2xl bg-foreground/5">{feature.icon}</div>
              <h3 className="text-lg font-black uppercase tracking-tight mb-3">{feature.title}</h3>
              <p className="text-muted-foreground font-light leading-relaxed text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Impact */}
      <section className="py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-foreground/5 backdrop-blur-3xl -z-10" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter leading-[0.85] mb-10">
                System <br /><span className="gradient-text">Impact</span>
              </h2>
              <div className="space-y-8">
                {[
                  { title: "Efficiency", desc: "Reduce manual processing time by 85%", val: "85%" },
                  { title: "Accuracy", desc: "Eliminate proxy attendance with 99% confidence", val: "99%" },
                  { title: "Engagement", desc: "Increase participation through gamified rewards", val: "+40%" }
                ].map((impact, i) => (
                  <div key={i} className="flex gap-6 items-center">
                    <div className="text-3xl font-black text-foreground/10 flex-shrink-0">0{i + 1}</div>
                    <div className="min-w-0">
                      <h4 className="text-lg font-black uppercase tracking-tight mb-1">{impact.title}</h4>
                      <p className="text-muted-foreground text-sm">{impact.desc}</p>
                    </div>
                    <div className="ml-auto text-xl font-black gradient-text flex-shrink-0">{impact.val}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative aspect-square glass p-6 rounded-3xl overflow-hidden cyber-border hidden lg:block">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
              <div className="relative z-10 h-full flex flex-col justify-between gap-5">
                <div className="flex items-center gap-4 rounded-2xl bg-foreground/5 p-4 cyber-border">
                  <img src="/logo.svg" alt="Logo" className="w-14 h-14 rounded-2xl object-contain" loading="lazy" />
                  <div className="text-left">
                    <div className="text-[10px] uppercase tracking-[0.3em] font-black text-primary">SmartAttendance</div>
                    <div className="text-sm font-black uppercase tracking-tight">Recognition Engine</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[{ label: 'Accuracy', value: '99%' }, { label: 'Speed', value: '<0.7s' }, { label: 'Face Match', value: 'Live' }, { label: 'Status', value: 'Ready' }].map((item) => (
                    <div key={item.label} className="rounded-2xl bg-foreground/5 p-4 cyber-border text-left">
                      <div className="text-[10px] uppercase tracking-widest font-black text-muted-foreground">{item.label}</div>
                      <div className="text-xl font-black tracking-tight mt-2">{item.value}</div>
                    </div>
                  ))}
                </div>
                <div className="rounded-3xl bg-foreground/5 p-5 cyber-border">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest font-black text-accent">Realtime Scan</div>
                      <div className="text-sm font-black uppercase tracking-tight mt-1">Processing Active</div>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <Zap className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div className="grid grid-cols-6 gap-2 items-end h-24">
                    {[40, 55, 72, 88, 60, 96].map((value, index) => (
                      <div key={index} className="rounded-full bg-foreground/10 overflow-hidden">
                        <div className="rounded-full bg-gradient-to-t from-primary to-accent" style={{ height: `${value}px` }} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-foreground/5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-[10px] uppercase tracking-[0.3em] font-black text-muted-foreground">Smart Attendance System v3.0</div>
          <div className="text-[10px] uppercase tracking-[0.3em] font-black text-muted-foreground">© {new Date().getFullYear()} All rights reserved</div>
        </div>
      </footer>
    </div>
  );
});

LandingPage.displayName = 'LandingPage';
export default LandingPage;
