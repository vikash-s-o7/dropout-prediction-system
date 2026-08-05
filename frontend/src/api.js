import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

// Create Axios Instance
const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor for JWT
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Determine if we should use mock data (always fallback if backend is unreachable)
let useMock = true;

// MOCK DATA INITIALIZATION
const initMockData = () => {
  if (!localStorage.getItem('dropout_users')) {
    // Standard default users
    const defaultUsers = [
      { id: '1', email: 'admin@college.edu', password: 'password', name: 'Dr. Vivek Sharma', role: 'ADMIN', department: 'Administration' },
      { id: '2', email: 'faculty@college.edu', password: 'password', name: 'Prof. Amit Verma', role: 'FACULTY', department: 'Computer Science' },
      { id: '3', email: 'student@college.edu', password: 'password', name: 'Rohan Gupta', role: 'STUDENT', rollNo: 'CS202305', department: 'Computer Science', year: '3rd', semester: '6th', section: 'A', gender: 'Male', dob: '2004-05-12', phone: '+91 98765 43210', parentName: 'Sanjay Gupta', parentPhone: '+91 98765 00112', address: '123, Saket, New Delhi' },
    ];
    localStorage.setItem('dropout_users', JSON.stringify(defaultUsers));
  }

  if (!localStorage.getItem('dropout_students')) {
    const defaultStudents = [
      { id: '3', name: 'Rohan Gupta', rollNo: 'CS202305', department: 'Computer Science', year: '3rd', semester: '6th', section: 'A', email: 'student@college.edu', attendance: 88, internalMarks: 78, semGpa: 8.1, assignmentScore: 85, behavior: 85, feeStatus: 'Paid', health: 'Excellent', participation: 'Active', familyIncome: 650000, travelDistance: 3, studyHours: 6, placementInterest: 'Yes', riskScore: 12, riskCategory: 'SAFE', confidenceScore: 94, suggestion: 'Excellent progress. Continue participating in technical clubs.', reasons: 'High attendance, excellent internal grades, and regular assignment submissions.' },
      { id: '4', name: 'Aarav Mehta', rollNo: 'CS202312', department: 'Computer Science', year: '3rd', semester: '6th', section: 'A', email: 'aarav@college.edu', attendance: 65, internalMarks: 52, semGpa: 5.8, assignmentScore: 50, behavior: 60, feeStatus: 'Paid', health: 'Fair', participation: 'Low', familyIncome: 300000, travelDistance: 15, studyHours: 2, placementInterest: 'Yes', riskScore: 55, riskCategory: 'MEDIUM_RISK', confidenceScore: 82, suggestion: 'Encourage remedial classes, student mentoring, and closer attendance monitoring.', reasons: 'Moderate attendance (65%) and drop in semester GPA. Travel distance of 15km reduces extra study hours.' },
      { id: '5', name: 'Priya Sen', rollNo: 'EC202318', department: 'Electronics', year: '3rd', semester: '6th', section: 'B', email: 'priya@college.edu', attendance: 45, internalMarks: 40, semGpa: 4.2, assignmentScore: 35, behavior: 45, feeStatus: 'Unpaid', health: 'Poor', participation: 'None', familyIncome: 180000, travelDistance: 8, studyHours: 1, placementInterest: 'No', riskScore: 84, riskCategory: 'HIGH_RISK', confidenceScore: 89, suggestion: 'Immediate academic counseling required. Refer to financial aid desk and schedule parent meeting.', reasons: 'Critically low attendance (45%), unpaid fees, low family income, and poor exam scores.' },
      { id: '6', name: 'Kunal Patel', rollNo: 'ME202209', department: 'Mechanical', year: '4th', semester: '8th', section: 'A', email: 'kunal@college.edu', attendance: 82, internalMarks: 70, semGpa: 7.2, assignmentScore: 78, behavior: 80, feeStatus: 'Paid', health: 'Excellent', participation: 'Medium', familyIncome: 450000, travelDistance: 5, studyHours: 4, placementInterest: 'Yes', riskScore: 22, riskCategory: 'SAFE', confidenceScore: 91, suggestion: 'Performance is stable. Focus on final year project deliverables.', reasons: 'Consistent attendance and good performance in internal assessments.' },
      { id: '7', name: 'Nisha Reddy', rollNo: 'IT202422', department: 'Information Technology', year: '2nd', semester: '4th', section: 'A', email: 'nisha@college.edu', attendance: 58, internalMarks: 48, semGpa: 5.1, assignmentScore: 45, behavior: 70, feeStatus: 'Paid', health: 'Good', participation: 'Low', familyIncome: 350000, travelDistance: 12, studyHours: 3, placementInterest: 'Yes', riskScore: 62, riskCategory: 'MEDIUM_RISK', confidenceScore: 78, suggestion: 'Recommend peer tutoring for core courses and scheduling a session with counselor.', reasons: 'Low attendance and assignment submission scores.' },
    ];
    localStorage.setItem('dropout_students', JSON.stringify(defaultStudents));
  }

  if (!localStorage.getItem('dropout_appointments')) {
    const defaultAppointments = [
      { id: 'a1', studentId: '3', studentName: 'Rohan Gupta', counselor: 'Dr. Vivek Sharma', date: '2026-07-09', time: '10:30 AM', reason: 'Career Guidance and Placement Strategy', mode: 'Online', status: 'APPROVED', notes: 'Rohan has strong aptitude. Suggested focusing on system design topics.', recommendations: 'Practice on Leetcode, create 2 full-stack projects.', followUpDate: '2026-07-20' },
      { id: 'a2', studentId: '4', studentName: 'Aarav Mehta', counselor: 'Prof. Amit Verma', date: '2026-07-10', time: '02:00 PM', reason: 'Low Attendance & Academic stress', mode: 'Offline', status: 'PENDING', notes: '', recommendations: '', followUpDate: '' },
    ];
    localStorage.setItem('dropout_appointments', JSON.stringify(defaultAppointments));
  }

  if (!localStorage.getItem('dropout_notifications')) {
    const defaultNotifications = [
      { id: 'n1', userId: '3', message: 'Your counseling appointment with Dr. Vivek Sharma has been approved for 2026-07-09 at 10:30 AM.', type: 'COUNSELING', date: '2026-07-07', read: false },
      { id: 'n2', userId: '3', message: 'Warning: Your attendance in Computer Networks is 68%, which is below the 75% threshold.', type: 'RISK', date: '2026-07-06', read: false },
      { id: 'n3', userId: '3', message: 'End semester exam schedule for 6th Semester has been published.', type: 'EXAM', date: '2026-07-05', read: true },
    ];
    localStorage.setItem('dropout_notifications', JSON.stringify(defaultNotifications));
  }

  if (!localStorage.getItem('dropout_dataset')) {
    // Core data representing the loaded CSV dataset
    const defaultDataset = [
      { id: 1, attendance: 92, marks: 85, gpa: 8.5, assignments: 90, behavior: 88, income: 800000, travel: 2, hours: 6, status: 'SAFE' },
      { id: 2, attendance: 48, marks: 38, gpa: 4.1, assignments: 30, behavior: 40, income: 150000, travel: 12, hours: 1, status: 'DROPOUT' },
      { id: 3, attendance: 75, marks: 62, gpa: 6.8, assignments: 70, behavior: 75, income: 400000, travel: 5, hours: 4, status: 'SAFE' },
      { id: 4, attendance: 60, marks: 50, gpa: 5.5, assignments: 52, behavior: 62, income: 280000, travel: 18, hours: 2, status: 'DROPOUT' },
      { id: 5, attendance: 85, marks: 74, gpa: 7.6, assignments: 80, behavior: 82, income: 600000, travel: 4, hours: 5, status: 'SAFE' },
      { id: 6, attendance: 52, marks: 44, gpa: 4.8, assignments: 40, behavior: 50, income: 200000, travel: 9, hours: 2, status: 'DROPOUT' },
      { id: 7, attendance: 95, marks: 90, gpa: 9.2, assignments: 95, behavior: 90, income: 1200000, travel: 1, hours: 7, status: 'SAFE' },
      { id: 8, attendance: 68, marks: 58, gpa: 5.9, assignments: 60, behavior: 70, income: 320000, travel: 10, hours: 3, status: 'SAFE' },
    ];
    localStorage.setItem('dropout_dataset', JSON.stringify(defaultDataset));
  }
};

initMockData();

// HELPER FOR LOCAL STORAGE
const getLocalData = (key) => JSON.parse(localStorage.getItem(key));
const setLocalData = (key, data) => localStorage.setItem(key, JSON.stringify(data));

// CORE API SERVICE INTERFACE
export const api = {
  // Check Connection & Set mode
  setMockMode: (val) => { useMock = val; },
  isMockMode: () => useMock,

  // AUTHENTICATION APIs
  login: async (email, password, role) => {
    if (useMock) {
      const users = getLocalData('dropout_users');
      const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password && u.role === role);
      if (user) {
        const token = 'mock_jwt_token_for_' + user.email;
        localStorage.setItem('token', token);
        localStorage.setItem('currentUser', JSON.stringify(user));
        return { data: { token, user } };
      } else {
        throw new Error('Invalid email, password, or role');
      }
    }
    return client.post('/auth/login', { email, password, role });
  },

  register: async (studentData) => {
    if (useMock) {
      const users = getLocalData('dropout_users');
      const students = getLocalData('dropout_students');
      
      // Check if user exists
      if (users.some(u => u.email.toLowerCase() === studentData.email.toLowerCase())) {
        throw new Error('Email already registered');
      }

      // Check if roll number exists
      if (students.some(s => s.rollNo && s.rollNo.toLowerCase() === studentData.rollNo.toLowerCase())) {
        throw new Error('Roll number already registered');
      }

      const id = String(users.length + 1);
      const newUser = {
        id,
        email: studentData.email,
        password: studentData.password,
        name: studentData.name,
        role: 'STUDENT',
        department: studentData.department,
        rollNo: studentData.rollNo
      };

      const newProfile = {
        id,
        name: studentData.name,
        rollNo: studentData.rollNo,
        department: studentData.department,
        year: studentData.year || '1st',
        semester: studentData.semester || '1st',
        section: studentData.section || 'A',
        email: studentData.email,
        gender: studentData.gender,
        dob: studentData.dob,
        phone: studentData.phone,
        parentName: studentData.parentName,
        parentPhone: studentData.parentPhone,
        address: studentData.address,
        attendance: 100,
        internalMarks: 0,
        semGpa: 0,
        assignmentScore: 0,
        behavior: 80,
        feeStatus: 'Paid',
        health: 'Good',
        participation: 'Medium',
        familyIncome: 300000,
        travelDistance: 5,
        studyHours: 4,
        placementInterest: 'Yes',
        riskScore: 0,
        riskCategory: 'SAFE',
        confidenceScore: 100,
        reasons: 'New student, no metrics recorded yet.',
        suggestion: 'Welcome! Attend your classes regularly.'
      };

      users.push(newUser);
      students.push(newProfile);
      setLocalData('dropout_users', users);
      setLocalData('dropout_students', students);

      return { data: { success: true, user: newUser } };
    }
    return client.post('/auth/register', studentData);
  },

  getCurrentUser: () => {
    return JSON.parse(localStorage.getItem('currentUser'));
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
  },

  // STUDENTS CRUD APIs
  getStudents: async () => {
    if (useMock) {
      return { data: getLocalData('dropout_students') };
    }
    return client.get('/students');
  },

  getStudentById: async (id) => {
    if (useMock) {
      const students = getLocalData('dropout_students');
      const student = students.find(s => s.id === id);
      if (student) return { data: student };
      throw new Error('Student not found');
    }
    return client.get(`/students/${id}`);
  },

  saveStudent: async (student) => {
    if (useMock) {
      const students = getLocalData('dropout_students');
      if (student.id) {
        const idx = students.findIndex(s => s.id === student.id);
        if (idx !== -1) {
          students[idx] = { ...students[idx], ...student };
          setLocalData('dropout_students', students);
          return { data: students[idx] };
        }
      } else {
        student.id = String(students.length + 1);
        students.push(student);
        setLocalData('dropout_students', students);
        return { data: student };
      }
    }
    return client.post('/students', student);
  },

  deleteStudent: async (id) => {
    if (useMock) {
      const students = getLocalData('dropout_students');
      const filtered = students.filter(s => s.id !== id);
      setLocalData('dropout_students', filtered);
      return { data: { success: true } };
    }
    return client.delete(`/students/${id}`);
  },

  // FACULTY APIs
  getFaculty: async () => {
    if (useMock) {
      const users = getLocalData('dropout_users');
      return { data: users.filter(u => u.role === 'FACULTY') };
    }
    return client.get('/faculty');
  },

  saveFaculty: async (fac) => {
    if (useMock) {
      const users = getLocalData('dropout_users');
      if (fac.id) {
        const idx = users.findIndex(u => u.id === fac.id);
        if (idx !== -1) {
          users[idx] = { ...users[idx], ...fac };
          setLocalData('dropout_users', users);
          return { data: users[idx] };
        }
      } else {
        fac.id = String(users.length + 1);
        fac.role = 'FACULTY';
        fac.password = 'password';
        users.push(fac);
        setLocalData('dropout_users', users);
        return { data: fac };
      }
    }
    return client.post('/faculty', fac);
  },

  deleteFaculty: async (id) => {
    if (useMock) {
      const users = getLocalData('dropout_users');
      const filtered = users.filter(u => u.id !== id);
      setLocalData('dropout_users', filtered);
      return { data: { success: true } };
    }
    return client.delete(`/faculty/${id}`);
  },

  // PREDICTION API
  predictDropout: async (id, params) => {
    if (useMock) {
      const students = getLocalData('dropout_students');
      const idx = students.findIndex(s => s.id === id);
      if (idx === -1) throw new Error('Student not found');
      
      const s = { ...students[idx], ...params };
      
      // Calculate realistic custom risk scores based on input parameters
      let risk = 0;
      
      // Attendance: max weight 30%
      const attWeight = (100 - s.attendance) * 0.35;
      risk += attWeight;

      // Internal Marks: max weight 25%
      const gradesWeight = (100 - s.internalMarks) * 0.25;
      risk += gradesWeight;

      // Semester GPA: max weight 15%
      const gpaWeight = (10 - s.semGpa) * 1.5 * 10;
      risk += Math.max(0, gpaWeight);

      // Behavior: max weight 10%
      const behWeight = (100 - s.behavior) * 0.10;
      risk += behWeight;

      // Study hours: lower hours = higher risk (max 10%)
      const hoursWeight = Math.max(0, (6 - s.studyHours) * 1.5);
      risk += hoursWeight;

      // Family Income: lower income = higher risk (max 10%)
      if (s.familyIncome < 200000) risk += 10;
      else if (s.familyIncome < 400000) risk += 5;

      // Travel Distance: higher distance = higher risk (max 5%)
      if (s.travelDistance > 10) risk += 5;

      // Fee status: unpaid = +10% risk
      if (s.feeStatus === 'Unpaid') risk += 10;

      // Clean risk score range (0-100)
      s.riskScore = Math.min(98, Math.max(2, Math.round(risk)));
      
      if (s.riskScore < 30) {
        s.riskCategory = 'SAFE';
        s.suggestion = 'Consistent performance. Advised to participate in senior peer tutoring and extra-curricular clubs.';
        s.reasons = `High attendance of ${s.attendance}%, strong semester GPA of ${s.semGpa}, and satisfactory behavior score.`;
      } else if (s.riskScore < 70) {
        s.riskCategory = 'MEDIUM_RISK';
        s.suggestion = 'Schedule 1-on-1 counseling. Focus on raising attendance above 75%, and provide remedial mock tests.';
        s.reasons = `Moderate attendance (${s.attendance}%) and internal marks of ${s.internalMarks}%. Financial strain or travel fatigue may be factors.`;
      } else {
        s.riskCategory = 'HIGH_RISK';
        s.suggestion = 'Urgent: Schedule counselor-parent meeting. Initiate financial aid assistance process and mandatory remedial coaching.';
        s.reasons = `Critically low attendance (${s.attendance}%) combined with a GPA below threshold and pending fees status.`;
      }
      
      s.confidenceScore = Math.round(85 + Math.random() * 12);
      
      students[idx] = s;
      setLocalData('dropout_students', students);

      // Save activity log
      const logs = getLocalData('dropout_logs') || [];
      logs.unshift({ id: String(logs.length + 1), action: `AI Prediction run for ${s.name} (Risk: ${s.riskCategory})`, timestamp: new Date().toISOString() });
      setLocalData('dropout_logs', logs.slice(0, 100));

      return { data: s };
    }
    return client.post(`/predict/${id}`, params);
  },

  // COUNSELING APIs
  getAppointments: async () => {
    if (useMock) {
      return { data: getLocalData('dropout_appointments') };
    }
    return client.get('/counseling');
  },

  bookAppointment: async (app) => {
    if (useMock) {
      const appointments = getLocalData('dropout_appointments');
      const students = getLocalData('dropout_students');
      const stud = students.find(s => s.id === app.studentId);
      
      const newApp = {
        id: 'a' + (appointments.length + 1),
        studentId: app.studentId,
        studentName: stud ? stud.name : 'Unknown Student',
        counselor: app.counselor || 'Dr. Vivek Sharma',
        date: app.date,
        time: app.time,
        reason: app.reason,
        mode: app.mode || 'Online',
        status: 'PENDING',
        notes: '',
        recommendations: '',
        followUpDate: ''
      };
      
      appointments.push(newApp);
      setLocalData('dropout_appointments', appointments);

      // Add student notification
      const notifications = getLocalData('dropout_notifications');
      notifications.unshift({
        id: 'n' + (notifications.length + 1),
        userId: app.studentId,
        message: `Your appointment request with ${newApp.counselor} for ${newApp.date} is pending approval.`,
        type: 'COUNSELING',
        date: new Date().toISOString().split('T')[0],
        read: false
      });
      setLocalData('dropout_notifications', notifications);

      return { data: newApp };
    }
    return client.post('/counseling', app);
  },

  updateAppointmentStatus: async (id, status, notes, recs, followUp) => {
    if (useMock) {
      const appointments = getLocalData('dropout_appointments');
      const idx = appointments.findIndex(a => a.id === id);
      if (idx === -1) throw new Error('Appointment not found');
      
      appointments[idx].status = status;
      if (notes !== undefined) appointments[idx].notes = notes;
      if (recs !== undefined) appointments[idx].recommendations = recs;
      if (followUp !== undefined) appointments[idx].followUpDate = followUp;
      
      setLocalData('dropout_appointments', appointments);

      // Notify student
      const app = appointments[idx];
      const notifications = getLocalData('dropout_notifications');
      notifications.unshift({
        id: 'n' + (notifications.length + 1),
        userId: app.studentId,
        message: `Your appointment status with ${app.counselor} has been updated to: ${status}.`,
        type: 'COUNSELING',
        date: new Date().toISOString().split('T')[0],
        read: false
      });
      setLocalData('dropout_notifications', notifications);

      return { data: appointments[idx] };
    }
    return client.put(`/counseling/${id}`, { status, notes, recommendations: recs, followUpDate: followUp });
  },

  // CHATBOT API
  sendMessageToChatbot: async (message) => {
    if (useMock) {
      const msg = message.toLowerCase();
      let reply = "I'm here to support you! You can ask me about: Career Guidance, Stress Management, Time Management, Exam Tips, or Mental Health Support.";
      
      if (msg.includes('career') || msg.includes('job') || msg.includes('placement')) {
        reply = "🎓 **Career Guidance:** Focus on building hands-on projects and solving data structure problems. If you are in IT/CS, practice web development or Python programming. Learn systems engineering if you like mechanical/electronics. Let's schedule a mock interview session!";
      } else if (msg.includes('stress') || msg.includes('anxious') || msg.includes('pressure')) {
        reply = "🧘 **Stress Management:** Academic pressure is challenging, but remember that your health is priority #1. Break your learning down into 25-minute Pomodoro sessions. If you feel overwhelmed, talk to our campus counselor or call the student support helpline. You are not alone!";
      } else if (msg.includes('time') || msg.includes('schedule') || msg.includes('manage')) {
        reply = "📅 **Time Management:** Try mapping out your week. Dedicate 2 hours after classes to complete assignments and revise notes. Ensure you sleep 7-8 hours daily so your mind stays sharp. Avoid cramming at the last second!";
      } else if (msg.includes('exam') || msg.includes('test') || msg.includes('study')) {
        reply = "📝 **Exam Tips:** Solve past 3 years' question papers first. Write summary notes for each chapter. Don't hesitate to ask teachers to clear your backlog doubts. A regular study group also helps immensely!";
      } else if (msg.includes('mental') || msg.includes('sad') || msg.includes('depress')) {
        reply = "❤️ **Mental Health Support:** We offer absolute confidential support here. If you need someone to talk to, we can book an immediate counseling meeting for you. Reach out to Prof. Verma or Dr. Sharma anytime. Keep breathing, things will get better.";
      } else if (msg.includes('quote') || msg.includes('motivate')) {
        const quotes = [
          "\"Believe you can and you're halfway there.\" - Theodore Roosevelt",
          "\"The secret of getting ahead is getting started.\" - Mark Twain",
          "\"Your education is a dress rehearsal for a life that is yours to lead.\" - Nora Ephron",
          "\"Failure is simply the opportunity to begin again, this time more intelligently.\" - Henry Ford"
        ];
        reply = quotes[Math.floor(Math.random() * quotes.length)];
      }
      
      return { data: { reply } };
    }
    return client.post('/chatbot', { message });
  },

  // NOTIFICATION APIs
  getNotifications: async (userId) => {
    if (useMock) {
      const notifications = getLocalData('dropout_notifications');
      return { data: notifications.filter(n => n.userId === userId) };
    }
    return client.get(`/notifications/${userId}`);
  },

  markNotificationRead: async (id) => {
    if (useMock) {
      const notifications = getLocalData('dropout_notifications');
      const idx = notifications.findIndex(n => n.id === id);
      if (idx !== -1) {
        notifications[idx].read = true;
        setLocalData('dropout_notifications', notifications);
      }
      return { data: { success: true } };
    }
    return client.put(`/notifications/read/${id}`);
  },

  // DATASET MANAGEMENT & METRICS
  getDataset: async () => {
    if (useMock) {
      return { data: getLocalData('dropout_dataset') };
    }
    return client.get('/dataset');
  },

  uploadCsv: async (fileContent) => {
    if (useMock) {
      // Parse CSV client-side mock
      const lines = fileContent.split('\n');
      const headers = lines[0].split(',');
      const parsed = [];
      for (let i = 1; i < Math.min(lines.length, 100); i++) {
        if (!lines[i].trim()) continue;
        const vals = lines[i].split(',');
        const record = {};
        headers.forEach((h, idx) => {
          const key = h.trim().toLowerCase();
          const val = vals[idx]?.trim();
          record[key] = isNaN(val) ? val : Number(val);
        });
        record.id = i;
        parsed.push(record);
      }
      setLocalData('dropout_dataset', parsed);
      return { data: { size: parsed.length, message: 'CSV loaded successfully' } };
    }
    // real upload would be a FormData post
  },

  trainModel: async (algorithm) => {
    if (useMock) {
      // Return beautiful mock accuracies depending on selected model
      const metrics = {
        'Random Forest': { accuracy: 92.4, precision: 90.8, recall: 91.2, f1: 91.0, matrix: [[52, 4], [3, 41]] },
        'Decision Tree': { accuracy: 87.5, precision: 85.2, recall: 86.8, f1: 86.0, matrix: [[48, 8], [5, 39]] },
        'XGBoost': { accuracy: 94.1, precision: 93.2, recall: 92.5, f1: 92.8, matrix: [[54, 2], [3, 41]] },
        'Neural Network': { accuracy: 93.6, precision: 92.0, recall: 92.8, f1: 92.4, matrix: [[53, 3], [3, 41]] },
        'Logistic Regression': { accuracy: 85.2, precision: 83.1, recall: 84.0, f1: 83.5, matrix: [[46, 10], [6, 38]] },
        'Naive Bayes': { accuracy: 81.4, precision: 78.5, recall: 82.0, f1: 80.2, matrix: [[43, 13], [8, 36]] },
        'SVM': { accuracy: 89.0, precision: 87.5, recall: 88.0, f1: 87.7, matrix: [[50, 6], [5, 39]] },
      };
      
      const res = metrics[algorithm] || metrics['Random Forest'];
      
      // Save trained parameters to trigger UI updates
      localStorage.setItem('last_trained_model', JSON.stringify({ algorithm, ...res }));
      
      return { data: { success: true, algorithm, ...res } };
    }
    return client.post(`/model/train`, { algorithm });
  },

  // DATABASE MOCK BACKUP/RESTORE
  backupDb: async () => {
    if (useMock) {
      const backup = {
        users: getLocalData('dropout_users'),
        students: getLocalData('dropout_students'),
        appointments: getLocalData('dropout_appointments'),
        notifications: getLocalData('dropout_notifications'),
        dataset: getLocalData('dropout_dataset')
      };
      localStorage.setItem('db_backup_file', JSON.stringify(backup));
      return { data: { message: 'Database backup compiled and saved to local memory storage.' } };
    }
    return client.post('/admin/db/backup');
  },

  restoreDb: async () => {
    if (useMock) {
      const backup = localStorage.getItem('db_backup_file');
      if (!backup) throw new Error('No backup file found in memory.');
      const parsed = JSON.parse(backup);
      setLocalData('dropout_users', parsed.users);
      setLocalData('dropout_students', parsed.students);
      setLocalData('dropout_appointments', parsed.appointments);
      setLocalData('dropout_notifications', parsed.notifications);
      setLocalData('dropout_dataset', parsed.dataset);
      return { data: { message: 'Database successfully restored to backup version.' } };
    }
    return client.post('/admin/db/restore');
  }
};
