import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, CheckCircle, XCircle, Clock, Filter } from 'lucide-react';
import { getDemoLogs } from '@/lib/mockData';
import type { UserProfile } from '@/lib/mockData';

interface RecordsProps {
  user: UserProfile;
}

export default function Records({ user }: RecordsProps) {
  const [filter, setFilter] = useState<'all' | 'present' | 'absent'>('all');
  const logs = getDemoLogs();

  const filteredLogs = logs.filter(log => {
    if (filter === 'present') return log.isPresent;
    if (filter === 'absent') return !log.isPresent;
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="mb-12">
        <h2 className="text-3xl font-black uppercase tracking-tighter mb-2">Attendance <span className="gradient-text">Records</span></h2>
        <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">Complete history of your attendance</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass p-6 rounded-2xl cyber-border">
          <div className="flex items-center gap-3 mb-3">
            <CheckCircle className="w-5 h-5 text-accent" />
            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Present</span>
          </div>
          <div className="text-3xl font-black text-accent">{logs.filter(l => l.isPresent).length}</div>
        </div>
        <div className="glass p-6 rounded-2xl cyber-border">
          <div className="flex items-center gap-3 mb-3">
            <XCircle className="w-5 h-5 text-destructive" />
            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Absent</span>
          </div>
          <div className="text-3xl font-black text-destructive">{logs.filter(l => !l.isPresent).length}</div>
        </div>
        <div className="glass p-6 rounded-2xl cyber-border">
          <div className="flex items-center gap-3 mb-3">
            <Clock className="w-5 h-5 text-primary" />
            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Late</span>
          </div>
          <div className="text-3xl font-black text-primary">{logs.filter(l => l.status.includes('Late')).length}</div>
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-2">
        {(['all', 'present', 'absent'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${
              filter === f ? 'bg-primary text-primary-foreground' : 'glass cyber-border text-muted-foreground hover:text-foreground'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Records List */}
      <div className="space-y-3">
        {filteredLogs.map((log, i) => (
          <motion.div
            key={log.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass p-5 rounded-2xl cyber-border flex items-center justify-between group hover:bg-foreground/5 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                log.isPresent ? 'bg-accent/10 text-accent' : 'bg-destructive/10 text-destructive'
              }`}>
                {log.isPresent ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
              </div>
              <div>
                <div className="font-black text-sm uppercase tracking-tight">{log.class}</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
                  {new Date(log.timestamp).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className={`text-xs font-black uppercase tracking-tight ${
                log.status === 'On Time' ? 'text-accent' : log.status.includes('Late') ? 'text-primary' : 'text-destructive'
              }`}>
                {log.status}
              </div>
              <div className="text-[10px] text-muted-foreground font-bold">
                {new Date(log.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
