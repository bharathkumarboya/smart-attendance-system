import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, Clock, AlertTriangle, Award, CheckCircle } from 'lucide-react';

interface Notification {
  id: string;
  type: 'info' | 'warning' | 'success' | 'achievement';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const defaultNotifications: Notification[] = [
  { id: '1', type: 'warning', title: 'Low Attendance', message: 'Your Physics attendance is below 75%. Attend next 3 classes to recover.', time: '2 min ago', read: false },
  { id: '2', type: 'success', title: 'Attendance Marked', message: 'DSA class attendance marked via face recognition.', time: '1 hour ago', read: false },
  { id: '3', type: 'achievement', title: 'Streak Milestone!', message: '7-day attendance streak. +50 bonus points!', time: '3 hours ago', read: false },
  { id: '4', type: 'info', title: 'Upcoming Class', message: 'Math class in 15 min. Room 204, Dr. Ravi Kumar.', time: '5 hours ago', read: true },
  { id: '5', type: 'warning', title: 'Timetable Change', message: 'Thursday Java class rescheduled to 3:00 PM.', time: '1 day ago', read: true },
];

const iconMap = {
  info: <Clock className="w-4 h-4 text-primary" />,
  warning: <AlertTriangle className="w-4 h-4 text-destructive" />,
  success: <CheckCircle className="w-4 h-4 text-accent" />,
  achievement: <Award className="w-4 h-4 text-secondary" />,
};

const bgMap = {
  info: 'bg-primary/10',
  warning: 'bg-destructive/10',
  success: 'bg-accent/10',
  achievement: 'bg-secondary/10',
};

export default function NotificationPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(defaultNotifications);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const toggleNotification = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    setExpandedId(prev => prev === id ? null : id);
  };

  const dismissNotification = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setNotifications(prev => prev.filter(n => n.id !== id));
    if (expandedId === id) setExpandedId(null);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 hover:bg-foreground/5 rounded-xl transition-colors"
        aria-label="Open notifications"
      >
        <Bell className="w-5 h-5 text-muted-foreground" />
        {unreadCount > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] bg-destructive rounded-full flex items-center justify-center"
          >
            <span className="text-[9px] font-black text-destructive-foreground">{unreadCount}</span>
          </motion.div>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              className="absolute right-0 top-full mt-2 w-[min(340px,calc(100vw-2rem))] glass rounded-2xl cyber-border z-50 overflow-hidden"
            >
              <div className="p-3 border-b border-foreground/5 flex justify-between items-center">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-primary">Notifications</h3>
                {unreadCount > 0 && (
                  <button type="button" onClick={markAllRead} className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors">
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center">
                    <Bell className="w-6 h-6 text-muted-foreground mx-auto mb-2 opacity-30" />
                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">No notifications</p>
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => toggleNotification(n.id)}
                      className={`px-3 py-3 border-b border-foreground/5 cursor-pointer hover:bg-foreground/5 transition-colors ${!n.read ? 'bg-foreground/[0.03]' : ''}`}
                    >
                      <div className="flex gap-2.5">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${bgMap[n.type]}`}>
                          {iconMap[n.type]}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-black uppercase tracking-tight truncate block">{n.title}</span>
                            <div className="flex items-center gap-1.5 flex-shrink-0">
                              {!n.read && <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />}
                              <button
                                type="button"
                                onClick={(e) => dismissNotification(e, n.id)}
                                className="p-0.5 hover:bg-foreground/10 rounded opacity-50 hover:opacity-100 transition-opacity flex-shrink-0"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                          <p className={`text-[11px] text-muted-foreground leading-relaxed mt-0.5 break-words ${expandedId === n.id ? '' : 'line-clamp-2'}`}>
                            {n.message}
                          </p>
                          <span className="text-[9px] text-muted-foreground/50 font-bold mt-1 block">{n.time}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
