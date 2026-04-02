export interface Period {
  id: string;
  subject: string;
  startTime: string;
  endTime: string;
  type: 'class' | 'break';
  faculty?: string;
  phone?: string;
}

export interface DaySchedule {
  day: string;
  periods: Period[];
}

export interface Subject {
  id: string;
  name: string;
  attended: number;
  total: number;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  phoneNumber: string;
  role: 'student' | 'admin';
  points: number;
  streak: number;
  lastAttendance: string | null;
  bio: string;
  gender: string;
  photoURL: string;
  timetable: DaySchedule[];
  subjects: Subject[];
}

export interface AttendanceLog {
  id: string;
  studentUid: string;
  studentName: string;
  timestamp: string;
  status: string;
  isPresent: boolean;
  class: string;
  subjectId: string;
}

export const defaultTimetable: DaySchedule[] = [
  {
    day: 'Monday',
    periods: [
      { id: 'p1', subject: 'Math', startTime: '10:00', endTime: '11:00', type: 'class', faculty: 'Dr. Ravi Kumar', phone: '9876543210' },
      { id: 'p2', subject: 'Physics', startTime: '11:00', endTime: '12:00', type: 'class', faculty: 'Prof. Anjali Sharma', phone: '9123456780' },
      { id: 'l1', subject: 'Lunch Break', startTime: '12:00', endTime: '13:00', type: 'break' },
      { id: 'p3', subject: 'DSA', startTime: '13:00', endTime: '14:00', type: 'class', faculty: 'Mr. Kiran Reddy', phone: '9012345678' },
      { id: 'p4', subject: 'Java', startTime: '14:00', endTime: '15:00', type: 'class', faculty: 'Ms. Sneha Patel', phone: '9988776655' },
      { id: 'p5', subject: 'Electronics', startTime: '15:00', endTime: '16:00', type: 'class', faculty: 'Dr. Arjun Mehta', phone: '9090909090' },
    ]
  },
  {
    day: 'Tuesday',
    periods: [
      { id: 'p1', subject: 'Physics', startTime: '10:00', endTime: '11:00', type: 'class', faculty: 'Prof. Meena Iyer', phone: '9345678901' },
      { id: 'p2', subject: 'DSA', startTime: '11:00', endTime: '12:00', type: 'class', faculty: 'Mr. Rahul Verma', phone: '9234567890' },
      { id: 'l1', subject: 'Lunch Break', startTime: '12:00', endTime: '13:00', type: 'break' },
      { id: 'p3', subject: 'Java', startTime: '13:00', endTime: '14:00', type: 'class', faculty: 'Ms. Pooja Singh', phone: '9871234560' },
      { id: 'p4', subject: 'Electronics', startTime: '14:00', endTime: '15:00', type: 'class', faculty: 'Dr. Vikram Rao', phone: '9011122233' },
      { id: 'p5', subject: 'Math', startTime: '15:00', endTime: '16:00', type: 'class', faculty: 'Dr. Sunil Das', phone: '9887766554' },
    ]
  },
  {
    day: 'Wednesday',
    periods: [
      { id: 'p1', subject: 'DSA', startTime: '10:00', endTime: '11:00', type: 'class', faculty: 'Mr. Naveen Kumar', phone: '9123987654' },
      { id: 'p2', subject: 'Java', startTime: '11:00', endTime: '12:00', type: 'class', faculty: 'Ms. Ritu Gupta', phone: '9345612789' },
      { id: 'l1', subject: 'Lunch Break', startTime: '12:00', endTime: '13:00', type: 'break' },
      { id: 'p3', subject: 'Electronics', startTime: '13:00', endTime: '14:00', type: 'class', faculty: 'Dr. Aman Khan', phone: '9456123789' },
      { id: 'p4', subject: 'Math', startTime: '14:00', endTime: '15:00', type: 'class', faculty: 'Prof. Kavita Sharma', phone: '9012783456' },
      { id: 'p5', subject: 'Physics', startTime: '15:00', endTime: '16:00', type: 'class', faculty: 'Dr. Deepak Joshi', phone: '9898989898' },
    ]
  },
  {
    day: 'Thursday',
    periods: [
      { id: 'p1', subject: 'Java', startTime: '10:00', endTime: '11:00', type: 'class', faculty: 'Mr. Sandeep Yadav', phone: '9001122334' },
      { id: 'p2', subject: 'Electronics', startTime: '11:00', endTime: '12:00', type: 'class', faculty: 'Dr. Priya Nair', phone: '9334455667' },
      { id: 'l1', subject: 'Lunch Break', startTime: '12:00', endTime: '13:00', type: 'break' },
      { id: 'p3', subject: 'Math', startTime: '13:00', endTime: '14:00', type: 'class', faculty: 'Prof. Rajesh Gupta', phone: '9223344556' },
      { id: 'p4', subject: 'Physics', startTime: '14:00', endTime: '15:00', type: 'class', faculty: 'Dr. Neha Kapoor', phone: '9112233445' },
      { id: 'p5', subject: 'DSA', startTime: '15:00', endTime: '16:00', type: 'class', faculty: 'Mr. Ajay Singh', phone: '9556677889' },
    ]
  },
  {
    day: 'Friday',
    periods: [
      { id: 'p1', subject: 'Electronics', startTime: '10:00', endTime: '11:00', type: 'class', faculty: 'Dr. Mohan Reddy', phone: '9445566778' },
      { id: 'p2', subject: 'Math', startTime: '11:00', endTime: '12:00', type: 'class', faculty: 'Prof. Shalini Verma', phone: '9332211445' },
      { id: 'l1', subject: 'Lunch Break', startTime: '12:00', endTime: '13:00', type: 'break' },
      { id: 'p3', subject: 'Physics', startTime: '13:00', endTime: '14:00', type: 'class', faculty: 'Dr. Vivek Sharma', phone: '9881122334' },
      { id: 'p4', subject: 'DSA', startTime: '14:00', endTime: '15:00', type: 'class', faculty: 'Mr. Tarun Gupta', phone: '9776655443' },
      { id: 'p5', subject: 'Java', startTime: '15:00', endTime: '16:00', type: 'class', faculty: 'Ms. Anu Joseph', phone: '9665544332' },
    ]
  },
  {
    day: 'Saturday',
    periods: [
      { id: 'p1', subject: 'Math', startTime: '10:00', endTime: '11:00', type: 'class', faculty: 'Dr. Rakesh Patel', phone: '9554433221' },
      { id: 'p2', subject: 'Physics', startTime: '11:00', endTime: '12:00', type: 'class', faculty: 'Prof. Latha Iyer', phone: '9443322110' },
      { id: 'l1', subject: 'Lunch Break', startTime: '12:00', endTime: '13:00', type: 'break' },
      { id: 'p3', subject: 'Project', startTime: '13:00', endTime: '14:00', type: 'class', faculty: 'Mr. Sanjay Kumar', phone: '9332211009' },
      { id: 'p4', subject: 'Seminar', startTime: '14:00', endTime: '15:00', type: 'class', faculty: 'Ms. Divya Sharma', phone: '9221100998' },
      { id: 'p5', subject: 'Revision', startTime: '15:00', endTime: '16:00', type: 'class', faculty: 'Dr. Manoj Singh', phone: '9110099887' },
    ]
  }
];

export const defaultSubjects: Subject[] = [
  { id: 'math', name: 'Math', attended: 18, total: 20 },
  { id: 'physics', name: 'Physics', attended: 15, total: 20 },
  { id: 'dsa', name: 'DSA', attended: 17, total: 20 },
  { id: 'java', name: 'Java', attended: 19, total: 20 },
  { id: 'electronics', name: 'Electronics', attended: 14, total: 20 }
];

export function getAvatarDataUrl(name: string, hue = 187): string {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240" fill="none">
      <rect width="240" height="240" rx="48" fill="hsl(${hue} 30% 14%)"/>
      <circle cx="120" cy="82" r="52" fill="hsl(${hue} 90% 58%)" fill-opacity="0.16"/>
      <circle cx="120" cy="88" r="36" fill="hsl(${hue} 90% 58%)"/>
      <path d="M58 190C69 156 98 140 120 140C142 140 171 156 182 190" fill="hsl(${hue} 90% 58%)"/>
      <text x="120" y="214" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" font-weight="700" fill="white">${initials}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function getDefaultUser(): UserProfile {
  return {
    uid: 'demo-user-001',
    displayName: 'Bharath Kumar',
    email: 'bharath@student.edu',
    phoneNumber: '9876543210',
    role: 'student',
    points: 250,
    streak: 7,
    lastAttendance: new Date().toISOString(),
    bio: 'Computer Science student passionate about AI and machine learning.',
    gender: 'male',
    photoURL: getAvatarDataUrl('Bharath Kumar', 187),
    timetable: defaultTimetable,
    subjects: defaultSubjects,
  };
}

export function getDemoLogs(): AttendanceLog[] {
  const now = new Date();
  return [
    { id: '1', studentUid: 'demo-user-001', studentName: 'Bharath Kumar', timestamp: new Date(now.getTime() - 86400000).toISOString(), status: 'On Time', isPresent: true, class: 'Math', subjectId: 'math' },
    { id: '2', studentUid: 'demo-user-001', studentName: 'Bharath Kumar', timestamp: new Date(now.getTime() - 86400000 * 2).toISOString(), status: 'Late (Present)', isPresent: true, class: 'Physics', subjectId: 'physics' },
    { id: '3', studentUid: 'demo-user-001', studentName: 'Bharath Kumar', timestamp: new Date(now.getTime() - 86400000 * 3).toISOString(), status: 'On Time', isPresent: true, class: 'DSA', subjectId: 'dsa' },
    { id: '4', studentUid: 'demo-user-001', studentName: 'Bharath Kumar', timestamp: new Date(now.getTime() - 86400000 * 4).toISOString(), status: 'Absent', isPresent: false, class: 'Java', subjectId: 'java' },
    { id: '5', studentUid: 'demo-user-001', studentName: 'Bharath Kumar', timestamp: new Date(now.getTime() - 86400000 * 5).toISOString(), status: 'On Time', isPresent: true, class: 'Electronics', subjectId: 'electronics' },
  ];
}

export function getDemoLeaders(): UserProfile[] {
  return [
    { ...getDefaultUser(), uid: '1', displayName: 'Bharath Kumar', points: 450, streak: 12 },
    { ...getDefaultUser(), uid: '2', displayName: 'Priya Sharma', points: 380, streak: 9, gender: 'female', photoURL: getAvatarDataUrl('Priya Sharma', 282) },
    { ...getDefaultUser(), uid: '3', displayName: 'Rahul Verma', points: 340, streak: 7, photoURL: getAvatarDataUrl('Rahul Verma', 165) },
    { ...getDefaultUser(), uid: '4', displayName: 'Sneha Patel', points: 310, streak: 6, gender: 'female', photoURL: getAvatarDataUrl('Sneha Patel', 24) },
    { ...getDefaultUser(), uid: '5', displayName: 'Kiran Reddy', points: 280, streak: 5, photoURL: getAvatarDataUrl('Kiran Reddy', 210) },
  ];
}
