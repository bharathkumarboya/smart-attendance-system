import { motion } from 'framer-motion';
import { Zap, Star, Crown, Trophy } from 'lucide-react';
import { getDemoLeaders } from '@/lib/mockData';

export default function Leaderboard() {
  const leaders = getDemoLeaders();

  return (
    <div className="glass p-8 rounded-3xl cyber-border relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 blur-[100px] -z-10" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 blur-[100px] -z-10" />

      <div className="flex justify-between items-center mb-12">
        <div>
          <h3 className="font-black uppercase tracking-tighter text-3xl">Attendance <span className="gradient-text">Elite</span></h3>
          <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-black mt-1">Top performers this month</p>
        </div>
        <div className="w-12 h-12 glass flex items-center justify-center rounded-2xl cyber-border cyber-glow">
          <Trophy className="w-6 h-6 text-primary" />
        </div>
      </div>

      <div className="space-y-4">
        {leaders.map((leader, i) => (
          <motion.div 
            key={leader.uid}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`flex items-center justify-between p-5 rounded-2xl border transition-all duration-300 group relative overflow-hidden ${
              i === 0 ? 'bg-foreground/10 border-primary/30' : 'glass border-foreground/5 hover:bg-foreground/5'
            }`}
          >
            {i === 0 && (
              <div className="absolute top-0 right-0 p-2">
                <Crown className="w-4 h-4 text-primary fill-primary/20" />
              </div>
            )}
            
            <div className="flex items-center gap-6">
              <div className={`w-10 h-10 flex items-center justify-center font-black text-xs rounded-xl ${
                i === 0 ? 'bg-primary text-primary-foreground' : 
                i === 1 ? 'bg-secondary text-secondary-foreground' : 
                i === 2 ? 'bg-accent text-accent-foreground' : 
                'bg-foreground/5 text-muted-foreground group-hover:text-foreground'
              }`}>
                {i + 1}
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-foreground/5 cyber-border overflow-hidden p-0.5 group-hover:border-foreground/20 transition-all">
                  <img src={leader.photoURL} alt="" className="w-full h-full object-cover rounded-[10px]" />
                </div>
                <div>
                  <div className="font-black text-sm uppercase tracking-tight group-hover:text-primary transition-colors">{leader.displayName}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <Zap className="w-3 h-3 text-secondary" />
                    <span className="text-[8px] uppercase tracking-[0.2em] font-black text-muted-foreground">{leader.streak} Day Streak</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-8">
              <div className="text-right">
                <div className="text-lg font-black tracking-tighter leading-none">{leader.points}</div>
                <div className="text-[8px] uppercase tracking-widest font-black text-muted-foreground">Points</div>
              </div>
              <Star className={`w-5 h-5 ${i === 0 ? 'text-primary fill-primary' : i < 3 ? 'text-primary' : 'text-foreground/10'}`} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
