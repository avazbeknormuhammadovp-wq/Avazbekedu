// ===== MUALLIM SONIY - Core App =====

// ===== DATABASE (localStorage) =====
const DB = {
  get(key) { try { return JSON.parse(localStorage.getItem('ms_' + key)) || null; } catch { return null; } },
  set(key, val) { localStorage.setItem('ms_' + key, JSON.stringify(val)); },
  init() {
    if (!this.get('initialized')) {
      this.set('users', [
        { id: 1, name: 'Admin Muallim', email: 'admin@muallim.uz', password: '123456', role: 'admin', avatar: 'A', createdAt: '2025-01-01' },
        { id: 2, name: 'Abdulloh Karimov', email: 'teacher@muallim.uz', password: '123456', role: 'teacher', avatar: 'A', createdAt: '2025-01-05' },
        { id: 3, name: 'Zulfiya Yusupova', email: 'teacher2@muallim.uz', password: '123456', role: 'teacher', avatar: 'Z', createdAt: '2025-01-10' },
        { id: 4, name: 'Dilnoza Rashidova', email: 'student@muallim.uz', password: '123456', role: 'student', avatar: 'D', createdAt: '2025-02-01' },
        { id: 5, name: 'Bobur Toshmatov', email: 'bobur@muallim.uz', password: '123456', role: 'student', avatar: 'B', createdAt: '2025-02-10' },
      ]);
      this.set('categories', [
        { id: 1, name: 'Dasturlash', description: "Dasturlash tillari va texnologiyalari", icon: '💻' },
        { id: 2, name: 'Dizayn', description: "Grafik va web dizayn", icon: '🎨' },
        { id: 3, name: 'Matematika', description: "Umumiy va oliy matematika", icon: '📐' },
        { id: 4, name: "Ingliz tili", description: "Ingliz tili kurslar", icon: '🌐' },
        { id: 5, name: 'Biznes', description: "Biznes va menejment", icon: '📊' },
        { id: 6, name: 'Rus tili', description: "Rus tili kurslar", icon: '🇷🇺' },
      ]);
      this.set('courses', [
        { id: 1, title: "Python dasturlash asoslari", description: "Python dasturlash tilini noldan o'rganib, real loyihalar yarating.", categoryId: 1, teacherId: 2, thumbnail: '🐍', createdAt: '2025-01-15', level: 'Boshlang\'ich', duration: '24 soat', students: 342, rating: 4.8 },
        { id: 2, title: "Web dizayn: HTML, CSS, JavaScript", description: "Zamonaviy web saytlar yaratishni o'rganing.", categoryId: 2, teacherId: 2, thumbnail: '🌐', createdAt: '2025-01-20', level: 'O\'rta', duration: '32 soat', students: 218, rating: 4.9 },
        { id: 3, title: "Adobe Photoshop to'liq kurs", description: "Grafik dizayn san'atini bosqichma-bosqich o'rganing.", categoryId: 2, teacherId: 3, thumbnail: '🎨', createdAt: '2025-02-01', level: 'Boshlang\'ich', duration: '18 soat', students: 189, rating: 4.7 },
        { id: 4, title: "Ingliz tili A1-B2", description: "Ingliz tilini chuqur va tizimli o'rganish.", categoryId: 4, teacherId: 3, thumbnail: '🇬🇧', createdAt: '2025-02-10', level: 'Barcha', duration: '48 soat', students: 512, rating: 4.9 },
        { id: 5, title: "JavaScript Pro", description: "JavaScript ni professional darajada egallang.", categoryId: 1, teacherId: 2, thumbnail: '⚡', createdAt: '2025-02-15', level: 'O\'rta', duration: '36 soat', students: 275, rating: 4.8 },
        { id: 6, title: "Biznes menejment asoslari", description: "Biznesni to'g'ri boshqarish strategiyalari.", categoryId: 5, teacherId: 3, thumbnail: '📊', createdAt: '2025-02-20', level: 'O\'rta', duration: '20 soat', students: 167, rating: 4.6 },
        { id: 7, title: "React.js framework", description: "Modern React bilan web ilovalar yarating.", categoryId: 1, teacherId: 2, thumbnail: '⚛️', createdAt: '2025-03-01', level: 'Ilg\'or', duration: '40 soat', students: 198, rating: 4.9 },
        { id: 8, title: "Matematika olimpiadasi", description: "Olimpiadaga tayyorgarlik va murakkab masalalar.", categoryId: 3, teacherId: 3, thumbnail: '📐', createdAt: '2025-03-05', level: 'Ilg\'or', duration: '28 soat', students: 143, rating: 4.7 },
      ]);
      this.set('lessons', [
        { id: 1, courseId: 1, title: "Python haqida umumiy ma'lumot", description: "Python dasturlash tilining tarixi va imkoniyatlari.", videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw', order: 1, duration: '15 min' },
        { id: 2, courseId: 1, title: "O'rnatish va muhit sozlash", description: "Python va VS Code o'rnatish.", videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw', order: 2, duration: '20 min' },
        { id: 3, courseId: 1, title: "O'zgaruvchilar va ma'lumot turlari", description: "Python da o'zgaruvchilar bilan ishlash.", videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw', order: 3, duration: '25 min' },
        { id: 4, courseId: 1, title: "Shartlar va tsikllar", description: "if/else, for, while operatorlari.", videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw', order: 4, duration: '30 min' },
        { id: 5, courseId: 1, title: "Funksiyalar", description: "Funksiyalarni e'lon qilish va chaqirish.", videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw', order: 5, duration: '28 min' },
        { id: 6, courseId: 2, title: "HTML asoslari", description: "HTML teglari va tuzilmasi.", videoUrl: 'https://www.youtube.com/embed/qz0aGYrrlhU', order: 1, duration: '20 min' },
        { id: 7, courseId: 2, title: "CSS stillar", description: "CSS bilan sahifani bezash.", videoUrl: 'https://www.youtube.com/embed/qz0aGYrrlhU', order: 2, duration: '25 min' },
        { id: 8, courseId: 2, title: "Flexbox va Grid", description: "Zamonaviy layout texnikalar.", videoUrl: 'https://www.youtube.com/embed/qz0aGYrrlhU', order: 3, duration: '35 min' },
        { id: 9, courseId: 3, title: "Photoshop interfeysi", description: "Dastur bilan tanishish.", videoUrl: 'https://www.youtube.com/embed/IyR_uYsRdPs', order: 1, duration: '15 min' },
        { id: 10, courseId: 3, title: "Asosiy vositalar", description: "Brush, eraser, selection tools.", videoUrl: 'https://www.youtube.com/embed/IyR_uYsRdPs', order: 2, duration: '22 min' },
        { id: 11, courseId: 4, title: "Alphabet va tovushlar", description: "Ingliz tili alifbosi va talaffuz.", videoUrl: 'https://www.youtube.com/embed/AkMzg3DuFzE', order: 1, duration: '18 min' },
        { id: 12, courseId: 4, title: "Asosiy so'zlar", description: "Kundalik hayotda ishlatiladigan so'zlar.", videoUrl: 'https://www.youtube.com/embed/AkMzg3DuFzE', order: 2, duration: '24 min' },
        { id: 13, courseId: 5, title: "JavaScript kirish", description: "JS nima va nima uchun kerak?", videoUrl: 'https://www.youtube.com/embed/W6NZfCO5SIk', order: 1, duration: '20 min' },
        { id: 14, courseId: 5, title: "DOM bilan ishlash", description: "HTML elementlarni JS orqali boshqarish.", videoUrl: 'https://www.youtube.com/embed/W6NZfCO5SIk', order: 2, duration: '30 min' },
        { id: 15, courseId: 7, title: "React kirish", description: "React nima va nima uchun kerak?", videoUrl: 'https://www.youtube.com/embed/Tn6-PIqc4UM', order: 1, duration: '22 min' },
        { id: 16, courseId: 7, title: "JSX sintaksis", description: "JSX bilan komponentlar yaratish.", videoUrl: 'https://www.youtube.com/embed/Tn6-PIqc4UM', order: 2, duration: '28 min' },
      ]);
      this.set('enrollments', [
        { id: 1, userId: 4, courseId: 1, enrolledAt: '2025-02-15', progress: 60, completedLessons: [1, 2, 3] },
        { id: 2, userId: 4, courseId: 2, enrolledAt: '2025-02-20', progress: 33, completedLessons: [6] },
        { id: 3, userId: 5, courseId: 1, enrolledAt: '2025-03-01', progress: 20, completedLessons: [1] },
        { id: 4, userId: 5, courseId: 4, enrolledAt: '2025-03-05', progress: 50, completedLessons: [11] },
      ]);
      this.set('initialized', true);
    }
  }
};

// ===== AUTH =====
const Auth = {
  getCurrentUser() { return DB.get('currentUser'); },
  login(email, password) {
    const users = DB.get('users') || [];
    const user = users.find(u => u.email === email && u.password === password);
    if (user) { DB.set('currentUser', user); return { success: true, user }; }
    return { success: false, error: 'Email yoki parol noto\'g\'ri' };
  },
  register(name, email, password, role) {
    const users = DB.get('users') || [];
    if (users.find(u => u.email === email)) return { success: false, error: 'Bu email allaqachon ro\'yxatdan o\'tgan' };
    const id = Math.max(...users.map(u => u.id), 0) + 1;
    const avatar = name.charAt(0).toUpperCase();
    const user = { id, name, email, password, role, avatar, createdAt: new Date().toISOString().split('T')[0] };
    users.push(user);
    DB.set('users', users);
    DB.set('currentUser', user);
    return { success: true, user };
  },
  logout() { localStorage.removeItem('ms_currentUser'); window.location.href = 'index.html'; },
  requireAuth(role) {
    const user = this.getCurrentUser();
    if (!user) { window.location.href = 'login.html'; return null; }
    if (role && user.role !== role && user.role !== 'admin') { showToast('Bu sahifaga ruxsatingiz yo\'q', 'error'); window.location.href = 'index.html'; return null; }
    return user;
  }
};

// ===== THEME =====
const Theme = {
  init() {
    const saved = localStorage.getItem('ms_theme') || 'light';
    this.apply(saved);
  },
  toggle() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'light' ? 'dark' : 'light';
    this.apply(next);
  },
  apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ms_theme', theme);
    const btn = document.getElementById('themeToggle');
    if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
};

// ===== TOAST =====
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) { container = document.createElement('div'); container.className = 'toast-container'; document.body.appendChild(container); }
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.animation = 'slideIn 0.3s ease reverse'; setTimeout(() => toast.remove(), 300); }, 3500);
}

// ===== MODAL =====
function openModal(id) { const m = document.getElementById(id); if (m) m.classList.add('open'); }
function closeModal(id) { const m = document.getElementById(id); if (m) m.classList.remove('open'); }

// ===== NAVBAR UPDATE =====
function updateNavbar() {
  const user = Auth.getCurrentUser();
  const navActions = document.getElementById('navActions');
  if (!navActions) return;
  if (user) {
    const dashLink = user.role === 'admin' ? 'admin-dashboard.html' : user.role === 'teacher' ? 'teacher-dashboard.html' : 'student-dashboard.html';
    navActions.innerHTML = `
      <button class="theme-toggle" id="themeToggle" onclick="Theme.toggle()">🌙</button>
      <a href="${dashLink}" class="btn btn-ghost btn-sm">👤 ${user.name.split(' ')[0]}</a>
      <button class="btn btn-sm" style="background:var(--danger);color:white;border:none" onclick="Auth.logout()">Chiqish</button>`;
  } else {
    navActions.innerHTML = `
      <button class="theme-toggle" id="themeToggle" onclick="Theme.toggle()">🌙</button>
      <a href="login.html" class="btn btn-ghost btn-sm">Kirish</a>
      <a href="register.html" class="btn btn-primary btn-sm">Ro'yxatdan o'tish</a>`;
  }
  Theme.init();
}

// ===== COURSE HELPERS =====
function getCoursesByTeacher(teacherId) { return (DB.get('courses') || []).filter(c => c.teacherId === teacherId); }
function getLessonsByCourse(courseId) { return (DB.get('lessons') || []).filter(l => l.courseId === courseId).sort((a,b)=>a.order-b.order); }
function getEnrollmentsByUser(userId) { return (DB.get('enrollments') || []).filter(e => e.userId === userId); }
function getEnrollmentsByCourse(courseId) { return (DB.get('enrollments') || []).filter(e => e.courseId === courseId); }
function getUserById(id) { return (DB.get('users') || []).find(u => u.id === id); }
function getCategoryById(id) { return (DB.get('categories') || []).find(c => c.id === id); }
function getCourseById(id) { return (DB.get('courses') || []).find(c => c.id === id); }

function isEnrolled(userId, courseId) {
  return (DB.get('enrollments') || []).some(e => e.userId === userId && e.courseId === courseId);
}

function enrollUser(userId, courseId) {
  const enrollments = DB.get('enrollments') || [];
  if (enrollments.some(e => e.userId === userId && e.courseId === courseId)) return false;
  const id = Math.max(...enrollments.map(e => e.id), 0) + 1;
  enrollments.push({ id, userId, courseId, enrolledAt: new Date().toISOString().split('T')[0], progress: 0, completedLessons: [] });
  DB.set('enrollments', enrollments);
  const courses = DB.get('courses') || [];
  const ci = courses.findIndex(c => c.id === courseId);
  if (ci !== -1) { courses[ci].students = (courses[ci].students || 0) + 1; DB.set('courses', courses); }
  return true;
}

function markLessonComplete(userId, courseId, lessonId) {
  const enrollments = DB.get('enrollments') || [];
  const ei = enrollments.findIndex(e => e.userId === userId && e.courseId === courseId);
  if (ei === -1) return;
  if (!enrollments[ei].completedLessons.includes(lessonId)) {
    enrollments[ei].completedLessons.push(lessonId);
    const lessons = getLessonsByCourse(courseId);
    enrollments[ei].progress = Math.round((enrollments[ei].completedLessons.length / lessons.length) * 100);
    DB.set('enrollments', enrollments);
  }
}

// ===== RENDER COURSE CARD =====
function renderCourseCard(course, showEnroll = true) {
  const teacher = getUserById(course.teacherId);
  const category = getCategoryById(course.categoryId);
  const enrollments = getEnrollmentsByCourse(course.id);
  const lessons = getLessonsByCourse(course.id);
  const user = Auth.getCurrentUser();
  const enrolled = user && isEnrolled(user.id, course.id);
  const stars = '⭐'.repeat(Math.round(course.rating || 4.5));
  return `
    <div class="course-card" onclick="window.location='course-detail.html?id=${course.id}'">
      <div class="course-thumb-img" style="font-size:3.5rem">${course.thumbnail || '📚'}</div>
      <div class="course-card-body">
        <span class="course-category">${category ? category.name : 'Umumiy'}</span>
        <h3>${course.title}</h3>
        <p>${course.description.slice(0, 80)}...</p>
        <div class="course-teacher">
          <div class="teacher-avatar">${teacher ? teacher.avatar : 'T'}</div>
          <span class="teacher-name">${teacher ? teacher.name : 'O\'qituvchi'}</span>
        </div>
        <div class="rating">${stars} <span style="color:var(--text-muted);margin-left:4px">(${course.rating || 4.5})</span></div>
        <div class="course-meta">
          <span>📚 ${lessons.length} dars</span>
          <span>👥 ${enrollments.length} talaba</span>
          <span>⏱ ${course.duration || '20 soat'}</span>
        </div>
        ${showEnroll ? `<div style="margin-top:1rem">
          ${enrolled ? `<a href="lesson.html?courseId=${course.id}&lessonId=${lessons[0]?.id}" class="btn btn-primary btn-sm" onclick="event.stopPropagation()" style="width:100%;justify-content:center">▶ Davom ettirish</a>`
          : `<button class="btn btn-outline btn-sm" style="width:100%;justify-content:center" onclick="event.stopPropagation();handleEnroll(${course.id})">+ Kursga yozilish</button>`}
        </div>` : ''}
      </div>
    </div>`;
}

function handleEnroll(courseId) {
  const user = Auth.getCurrentUser();
  if (!user) { showToast("Yozilish uchun tizimga kiring", 'warning'); window.location.href = 'login.html'; return; }
  if (user.role === 'teacher' || user.role === 'admin') { showToast("O'qituvchilar kursga yozilmaydi", 'info'); return; }
  const ok = enrollUser(user.id, courseId);
  if (ok) { showToast("Kursga muvaffaqiyatli yozildingiz! 🎉", 'success'); setTimeout(() => location.reload(), 1200); }
  else showToast("Siz allaqachon bu kursga yozilgansiz", 'info');
}

// ===== GLOBAL INIT =====
document.addEventListener('DOMContentLoaded', () => {
  DB.init();
  updateNavbar();
  Theme.init();

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => mobileNav.classList.toggle('open'));
  }

  // Sidebar toggle for dashboards
  const sidebarToggle = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('sidebar');
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
  }

  // Close modal on overlay click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.classList.remove('open'); });
  });

  // Animate progress bars
  setTimeout(() => {
    document.querySelectorAll('.progress-fill, .progress-bar-fill').forEach(bar => {
      const w = bar.getAttribute('data-width') || bar.style.width;
      bar.style.width = '0';
      requestAnimationFrame(() => { bar.style.width = w; });
    });
  }, 200);
});
