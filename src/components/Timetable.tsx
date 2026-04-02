import { motion } from 'framer-motion';
import { Clock, User, Phone, Coffee } from 'lucide-react';
import type { DaySchedule } from '@/lib/mockData';

interface TimetableProps {
  timetable: DaySchedule[];
}

export default function Timetable({ timetable }: TimetableProps) {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <div className="space-y-8">
      <div className="mb-12">
        <h2 className="text-3xl font-black uppercase tracking-tighter mb-2">Weekly <span className="gradient-text">Timetable</span></h2>
        <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">Your class schedule across the week</p>
      </div>

      <div className="space-y-6">
        {timetable.map((day, di) => (
          <motion.div
            key={day.day}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: di * 0.05 }}
            className={`glass rounded-2xl cyber-border overflow-hidden ${day.day === today ? 'ring-1 ring-primary/30' : ''}`}
          >
            <div className={`px-6 py-4 flex items-center justify-between ${day.day === today ? 'bg-primary/10' : 'bg-foreground/5'}`}>
              <div className="flex items-center gap-3">
                {day.day === today && <div className="w-2 h-2 bg-primary rounded-full animate-ping" />}
                <span className="font-black uppercase tracking-tight text-sm">{day.day}</span>
              </div>
              {day.day === today && (
                <span className="text-[8px] font-black uppercase tracking-widest text-primary">Today</span>
              )}
            </div>
            <div className="divide-y divide-foreground/5">
              {day.periods.map((period) => (
                <div key={period.id} className={`px-6 py-4 flex items-center justify-between ${period.type === 'break' ? 'bg-foreground/[0.02]' : ''}`}>
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${period.type === 'break' ? 'bg-accent/10 text-accent' : 'bg-foreground/5 text-foreground'}`}>
                      {period.type === 'break' ? <Coffee className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                    </div>
                    <div>
                      <div className="font-black text-sm uppercase tracking-tight">{period.subject}</div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
                        {period.startTime} — {period.endTime}
                      </div>
                    </div>
                  </div>
                  {period.type === 'class' && period.faculty && (
                    <div className="text-right hidden sm:block">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <User className="w-3 h-3" />
                        {period.faculty}
                      </div>
                      {period.phone && (
                        <div className="flex items-center gap-1 text-[10px] text-muted-foreground/60 mt-1">
                          <Phone className="w-3 h-3" />
                          {period.phone}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
