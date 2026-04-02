import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Calendar, TrendingUp, Award, LogOut, Camera, Settings, Bell,
  Zap, LayoutDashboard, User as UserIcon, FileText, Menu, X, Clock
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell
} from 'recharts';
import type { UserProfile } from '@/lib/mockData';
import { getDemoLogs } from '@/lib/mockData';
import Leaderboard from './Leaderboard';
import ProfileSection from './ProfileSection';
import Records from './Records';
import Timetable from './Timetable';
import NotificationPanel from './NotificationPanel';
const COLORS = ['hsl(187, 100%, 50%)', 'hsl(282, 100%, 54%)', 'hsl(165, 100%, 50%)', 'hsl(0, 0%, 100%)'];

interface DashboardProps {
  user: UserProfile;
  onLogout: () => void;
  onMarkAttendance: () => void;
}

export default function Dashboard({ user: initialUser, onLogout, onMarkAttendance }: DashboardProps) {
  const savedPhoto = localStorage.getItem('profilePhoto');
  const [user, setUser] = useState(() => {
    if (savedPhoto) return { ...initialUser, photoURL: savedPhoto };
    return initialUser;
  });
  const [activeTab, setActiveTab] = useState<'overview' | 'profile' | 'records' | 'leaderboard' | 'settings' | 'timetable'>('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [reportView, setReportView] = useState<'weekly' | 'monthly'>('weekly');

  const logs = getDemoLogs();

  const stats = useMemo(() => {
    const totalClasses = 100;
    const attended = logs.filter(l => l.isPresent).length;
    const onTime = logs.filter(l => l.status === 'On Time').length;
    const attendanceRate = ((attended / totalClasses) * 100).toFixed(1);
    const onTimeRate = attended > 0 ? ((onTime / attended) * 100).toFixed(1) : '0';

    return [
      { label: "Total Attendance", value: `${attendanceRate}%`, change: "+2.4%", icon: <TrendingUp className="w-5 h-5" />, color: "text-primary" },
      { label: "Classes Attended", value: attended.toString(), change: `+${logs.length}`, icon: <Users className="w-5 h-5" />, color: "text-secondary" },
      { label: "On-Time Rate", value: `${onTimeRate}%`, change: "+5%", icon: <Zap className="w-5 h-5" />, color: "text-accent" },
      { label: "Current Streak", value: user.streak.toString(), change: "Days", icon: <Award className="w-5 h-5" />, color: "text-foreground" }
    ];
  }, [logs, user]);

  const weeklyData = [
    { name: 'Mon', attendance: 85, late: 5 },
    { name: 'Tue', attendance: 92, late: 8 },
    { name: 'Wed', attendance: 78, late: 12 },
    { name: 'Thu', attendance: 95, late: 4 },
    { name: 'Fri', attendance: 88, late: 6 },
    { name: 'Sat', attendance: 65, late: 15 },
  ];

  const monthlyData = [
    { name: 'Week 1', attendance: 82, late: 10 },
    { name: 'Week 2', attendance: 88, late: 5 },
    { name: 'Week 3', attendance: 91, late: 7 },
    { name: 'Week 4', attendance: 85, late: 12 },
  ];

  const chartData = reportView === 'weekly' ? weeklyData : monthlyData;

  const engagementData = [
    { time: '9am', value: 80 },
    { time: '10am', value: 85 },
    { time: '11am', value: 75 },
    { time: '12pm', value: 90 },
    { time: '1pm', value: 82 },
    { time: '2pm', value: 88 },
    { time: '3pm', value: 84 },
  ];

  const pieData = user.subjects.map(s => ({
    name: s.name,
    value: s.attended
  }));

  const sidebarItems = [
    { id: 'overview', icon: <LayoutDashboard className="w-5 h-5" />, label: "Dashboard" },
    { id: 'profile', icon: <UserIcon className="w-5 h-5" />, label: "Profile" },
    { id: 'records', icon: <FileText className="w-5 h-5" />, label: "Records" },
    { id: 'timetable', icon: <Calendar className="w-5 h-5" />, label: "Timetable" },
    { id: 'leaderboard', icon: <Award className="w-5 h-5" />, label: "Leaderboard" },
    { id: 'settings', icon: <Settings className="w-5 h-5" />, label: "Settings" }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return <ProfileSection user={user} onUpdate={(updated) => setUser(updated)} />;
      case 'records':
        return <Records user={user} />;
      case 'timetable':
        return <Timetable timetable={user.timetable} />;
      case 'leaderboard':
        return <div className="max-w-4xl mx-auto"><Leaderboard /></div>;
      case 'settings':
        return (
          <div className="max-w-2xl mx-auto space-y-8">
            <div className="mb-12">
              <h2 className="text-3xl font-black uppercase tracking-tighter mb-2">System <span className="gradient-text">Settings</span></h2>
              <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">Configure your attendance environment</p>
            </div>
            <div className="glass p-8 rounded-3xl cyber-border">
              <h3 className="text-xs font-black uppercase tracking-widest text-primary mb-8">Hardware & Automation</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-black uppercase tracking-tight mb-1">Enable Camera</div>
                    <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Required for face recognition</div>
                  </div>
                  <div className="w-12 h-6 bg-primary rounded-full relative p-1">
                    <div className="w-4 h-4 bg-primary-foreground rounded-full absolute right-1" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-black uppercase tracking-tight mb-1">Auto Attendance</div>
                    <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Auto-mark when face detected</div>
                  </div>
                  <div className="w-12 h-6 bg-foreground/10 rounded-full relative p-1">
                    <div className="w-4 h-4 bg-foreground/20 rounded-full absolute left-1" />
                  </div>
                </div>
              </div>
            </div>
            <div className="glass p-8 rounded-3xl cyber-border">
              <h3 className="text-xs font-black uppercase tracking-widest text-secondary mb-8">Thresholds</h3>
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between items-end mb-4">
                    <span className="text-sm font-black uppercase tracking-tight">Attendance Threshold</span>
                    <span className="text-lg font-black text-secondary">75%</span>
                  </div>
                  <div className="h-1.5 bg-foreground/5 rounded-full overflow-hidden">
                    <div className="h-full bg-secondary w-3/4" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-end mb-4">
                    <span className="text-sm font-black uppercase tracking-tight">Late Threshold</span>
                    <span className="text-lg font-black text-accent">10 MIN</span>
                  </div>
                  <div className="h-1.5 bg-foreground/5 rounded-full overflow-hidden">
                    <div className="h-full bg-accent w-1/3" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass p-6 rounded-2xl cyber-border group hover:bg-foreground/5 transition-all"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-2 rounded-xl bg-foreground/5 ${stat.color}`}>{stat.icon}</div>
                    <span className="text-[10px] font-black text-accent uppercase tracking-widest">{stat.change}</span>
                  </div>
                  <div className="text-2xl font-black tracking-tighter">{stat.value}</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Mark Attendance CTA */}
            <motion.button
              onClick={onMarkAttendance}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full p-6 glass rounded-2xl cyber-border flex items-center justify-between group hover:border-primary/30 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-all">
                  <Camera className="w-7 h-7 text-primary" />
                </div>
                <div className="text-left">
                  <div className="font-black uppercase tracking-tighter text-lg">Mark Attendance</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Use face recognition to verify</div>
                </div>
              </div>
              <div className="text-primary text-xs font-black uppercase tracking-widest hidden sm:block">Scan Now →</div>
            </motion.button>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Bar Chart */}
              <div className="glass p-6 rounded-2xl cyber-border">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xs font-black uppercase tracking-widest text-primary">Attendance Report</h3>
                  <div className="flex gap-2">
                    {(['weekly', 'monthly'] as const).map(v => (
                      <button key={v} onClick={() => setReportView(v)} className={`px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${reportView === v ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="name" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} />
                    <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} />
                    <Tooltip contentStyle={{ background: '#141414', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, fontSize: 12 }} />
                    <Bar dataKey="attendance" fill="hsl(187, 100%, 50%)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="late" fill="hsl(282, 100%, 54%)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Area Chart */}
              <div className="glass p-6 rounded-2xl cyber-border">
                <h3 className="text-xs font-black uppercase tracking-widest text-accent mb-6">Engagement Trend</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={engagementData}>
                    <defs>
                      <linearGradient id="engGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(165, 100%, 50%)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(165, 100%, 50%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="time" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} />
                    <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} />
                    <Tooltip contentStyle={{ background: '#141414', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, fontSize: 12 }} />
                    <Area type="monotone" dataKey="value" stroke="hsl(165, 100%, 50%)" fill="url(#engGrad)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Pie + Recent Logs */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="glass p-6 rounded-2xl cyber-border">
                <h3 className="text-xs font-black uppercase tracking-widest text-secondary mb-6">Subject Distribution</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value">
                      {pieData.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ background: '#141414', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex flex-wrap gap-3 mt-4 justify-center">
                  {pieData.map((d, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{d.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass p-6 rounded-2xl cyber-border">
                <h3 className="text-xs font-black uppercase tracking-widest text-primary mb-6">Recent Activity</h3>
                <div className="space-y-3">
                  {logs.slice(0, 4).map((log, i) => (
                    <div key={log.id} className="flex items-center justify-between p-3 rounded-xl bg-foreground/5 cyber-border">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${log.isPresent ? 'bg-accent' : 'bg-destructive'}`} />
                        <div>
                          <div className="text-xs font-black uppercase tracking-tight">{log.class}</div>
                          <div className="text-[10px] text-muted-foreground">
                            {new Date(log.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </div>
                        </div>
                      </div>
                      <span className={`text-[10px] font-black uppercase ${log.isPresent ? 'text-accent' : 'text-destructive'}`}>
                        {log.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-card cyber-border border-t-0 border-b-0 border-l-0 transition-all duration-300 flex-shrink-0 hidden md:flex flex-col`}>
        <div className="p-6 flex items-center gap-3">
          <img src="/logo.svg" alt="SmartAttendance" className="w-10 h-10 rounded-xl flex-shrink-0 object-contain" />
          {isSidebarOpen && <span className="font-black uppercase tracking-tighter text-sm">SmartAttendance</span>}
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {sidebarItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as typeof activeTab)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-tight transition-all ${
                activeTab === item.id 
                  ? 'bg-primary/10 text-primary' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-foreground/5'
              }`}
            >
              {item.icon}
              {isSidebarOpen && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-3">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-black uppercase tracking-tight bg-destructive/10 text-destructive hover:bg-destructive hover:text-destructive-foreground transition-all"
          >
            <LogOut className="w-5 h-5" />
            {isSidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-foreground/5 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="hidden md:block p-2 hover:bg-foreground/5 rounded-xl">
              <Menu className="w-5 h-5" />
            </button>
            {/* Mobile nav */}
            <div className="flex md:hidden gap-2 overflow-x-auto no-scrollbar">
              {sidebarItems.slice(0, 4).map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as typeof activeTab)}
                  className={`p-2 rounded-lg ${activeTab === item.id ? 'bg-primary/10 text-primary' : 'text-muted-foreground'}`}
                >
                  {item.icon}
                </button>
              ))}
            </div>
            <div className="hidden md:block">
              <div className="text-sm font-black uppercase tracking-tighter">
                Welcome back, <span className="gradient-text">{user.displayName.split(' ')[0]}</span>
              </div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <NotificationPanel />
            <div className="w-10 h-10 rounded-xl overflow-hidden cyber-border p-0.5">
              <img src={user.photoURL} alt="" className="w-full h-full object-cover rounded-lg" />
            </div>
          </div>
        </header>

        <div className="p-6 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
