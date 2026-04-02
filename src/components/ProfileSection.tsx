import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Save, Edit3 } from 'lucide-react';
import type { UserProfile } from '@/lib/mockData';
import ProfilePhotoUpload from './ProfilePhotoUpload';

interface ProfileProps {
  user: UserProfile;
  onUpdate: (updatedUser: UserProfile) => void;
}

export default function ProfileSection({ user, onUpdate }: ProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    displayName: user.displayName,
    email: user.email,
    phoneNumber: user.phoneNumber,
    bio: user.bio,
    gender: user.gender
  });
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      onUpdate({ ...user, ...formData });
      setIsEditing(false);
      setLoading(false);
    }, 400);
  };

  const totalAttended = user.subjects.reduce((a, s) => a + s.attended, 0);
  const totalClasses = user.subjects.reduce((a, s) => a + s.total, 0);
  const attendancePercentage = totalClasses > 0 ? (totalAttended / totalClasses) * 100 : 0;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-black uppercase tracking-tighter mb-2">Student <span className="gradient-text">Profile</span></h2>
        <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">Manage your identity</p>
      </div>

      {/* Profile Header */}
      <div className="glass p-8 rounded-3xl cyber-border relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary" />
        <div className="flex flex-col items-center gap-6">
          <ProfilePhotoUpload
            currentPhoto={user.photoURL}
            onPhotoChange={(newPhoto) => onUpdate({ ...user, photoURL: newPhoto })}
          />
          <div className="text-center">
            <h3 className="text-2xl font-black uppercase tracking-tighter">{user.displayName}</h3>
            <p className="text-muted-foreground text-xs uppercase tracking-widest font-bold mt-1">{user.role}</p>
            {user.bio && <p className="text-muted-foreground text-sm mt-2 max-w-md">{user.bio}</p>}
          </div>
          <div className="grid grid-cols-3 gap-4 w-full max-w-xs">
            <div className="text-center p-3 glass rounded-xl cyber-border">
              <div className="text-xl font-black text-primary">{user.points}</div>
              <div className="text-[8px] uppercase tracking-widest font-black text-muted-foreground">Points</div>
            </div>
            <div className="text-center p-3 glass rounded-xl cyber-border">
              <div className="text-xl font-black text-secondary">{user.streak}</div>
              <div className="text-[8px] uppercase tracking-widest font-black text-muted-foreground">Streak</div>
            </div>
            <div className="text-center p-3 glass rounded-xl cyber-border">
              <div className="text-xl font-black text-accent">{attendancePercentage.toFixed(0)}%</div>
              <div className="text-[8px] uppercase tracking-widest font-black text-muted-foreground">Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Form */}
      <div className="glass p-8 rounded-3xl cyber-border">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-xs font-black uppercase tracking-widest text-primary">Personal Information</h3>
          <button onClick={() => setIsEditing(!isEditing)} className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
            <Edit3 className="w-4 h-4" />
            {isEditing ? 'Cancel' : 'Edit'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 block">Full Name</label>
            <div className="flex items-center gap-3 p-4 rounded-xl bg-foreground/5 cyber-border">
              <User className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              {isEditing ? (
                <input type="text" value={formData.displayName} onChange={(e) => setFormData({ ...formData, displayName: e.target.value })} className="bg-transparent flex-1 outline-none text-sm font-bold min-w-0" />
              ) : (
                <span className="text-sm font-bold truncate">{user.displayName}</span>
              )}
            </div>
          </div>
          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 block">Email</label>
            <div className="flex items-center gap-3 p-4 rounded-xl bg-foreground/5 cyber-border">
              <Mail className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <span className="text-sm font-bold text-muted-foreground truncate">{user.email}</span>
            </div>
          </div>
          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 block">Phone</label>
            <div className="flex items-center gap-3 p-4 rounded-xl bg-foreground/5 cyber-border">
              <Phone className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              {isEditing ? (
                <input type="text" value={formData.phoneNumber} onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })} className="bg-transparent flex-1 outline-none text-sm font-bold min-w-0" />
              ) : (
                <span className="text-sm font-bold truncate">{user.phoneNumber}</span>
              )}
            </div>
          </div>
          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 block">Gender</label>
            <div className="flex items-center gap-3 p-4 rounded-xl bg-foreground/5 cyber-border">
              {isEditing ? (
                <select value={formData.gender} onChange={(e) => setFormData({ ...formData, gender: e.target.value })} className="bg-transparent flex-1 outline-none text-sm font-bold">
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              ) : (
                <span className="text-sm font-bold capitalize">{user.gender}</span>
              )}
            </div>
          </div>
        </div>

        {isEditing && (
          <div className="mt-6">
            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 block">Bio</label>
            <textarea value={formData.bio} onChange={(e) => setFormData({ ...formData, bio: e.target.value })} className="w-full p-4 rounded-xl bg-foreground/5 cyber-border bg-transparent outline-none text-sm font-bold resize-none h-24" />
          </div>
        )}

        {isEditing && (
          <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={handleSave} disabled={loading} className="mt-6 flex items-center gap-3 px-8 py-4 bg-foreground text-background font-black uppercase tracking-widest hover:bg-primary transition-all disabled:opacity-50 rounded-xl">
            <Save className="w-4 h-4" />
            {loading ? 'Saving...' : 'Save Changes'}
          </motion.button>
        )}
      </div>

      {/* Subject-wise Attendance */}
      <div className="glass p-8 rounded-3xl cyber-border">
        <h3 className="text-xs font-black uppercase tracking-widest text-secondary mb-8">Subject-wise Attendance</h3>
        <div className="space-y-6">
          {user.subjects.map((subject) => {
            const pct = (subject.attended / subject.total) * 100;
            return (
              <div key={subject.id} className="space-y-2">
                <div className="flex justify-between items-end">
                  <span className="text-sm font-black uppercase tracking-tight">{subject.name}</span>
                  <span className={`text-sm font-black ${pct >= 75 ? 'text-accent' : pct >= 50 ? 'text-primary' : 'text-destructive'}`}>{pct.toFixed(0)}%</span>
                </div>
                <div className="h-1.5 bg-foreground/5 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1, delay: 0.2 }} className={`h-full rounded-full ${pct >= 75 ? 'bg-accent' : pct >= 50 ? 'bg-primary' : 'bg-destructive'}`} />
                </div>
                <div className="text-[10px] text-muted-foreground font-bold">{subject.attended}/{subject.total} classes</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
