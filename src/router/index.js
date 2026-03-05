import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth' 

// Import Layout (Hanya Layout yang disarankan import statis)
import AdminLayout from '@/layouts/AdminLayout.vue'
import StudentLayout from '@/layouts/StudentLayout.vue'

const routes = [
  {
      path: '/',  
      name: 'Login',
      component: () => import('../views/auth/LoginView.vue') 
  },
  
  // ADMIN ROUTES
  {
    path: '/admin',
    component: AdminLayout,
    meta: { requiresAuth: true, role: 'admin' }, 
    children: [
      { path: 'dashboard', name: 'AdminDashboard', component: () => import('@/views/admin/Dashboard.vue') },
      { path: 'bank-soal', name: 'BankSoal', component: () => import('@/views/admin/BankSoal.vue') },
      { path: 'academic', name: 'AcademicData', component: () => import('@/views/admin/DataMapel.vue') },
      { path: 'exams', name: 'ExamSchedule', component: () => import('@/views/admin/JadwalUjian.vue') },
      { path: 'exams/:id/results', name: 'ExamResults', component: () => import('@/views/admin/HasilNilai.vue') },
      { path: 'rekap-nilai', name: 'RekapNilai', component: () => import('@/views/admin/RekapNilai.vue') },
      { path: 'students', name: 'DataSiswa', component: () => import('@/views/admin/DataSiswa.vue') },
      { path: 'settings', name: 'Pengaturan', component: () => import('@/views/admin/Pengaturan.vue') },
      
      // PERBAIKAN 1: Koreksi Jawaban
      { path: 'koreksi/:nilaiId', name: 'KoreksiJawaban', component: () => import('@/views/admin/KoreksiJawaban.vue') },
      // PERBAIKAN 2: Path dibedakan agar tidak bentrok dengan di atas
      { path: 'koreksi-esai/:id', name: 'KoreksiEsai', component: () => import('@/views/admin/KoreksiEsai.vue') },
      
      { path: 'cetak-kartu', name: 'CetakKartu', component: () => import('@/views/admin/CetakKartu.vue') },
      
      // PERBAIKAN 3: Hapus garis miring di depan path anak
      { path: 'monitoring/:id', name: 'MonitoringUjian', component: () => import('@/views/admin/MonitoringUjian.vue') },
      { path: 'maintenance', name: 'Maintenance', component: () => import('@/views/admin/Maintenance.vue') },
      { path: 'changelog', name: 'AdminChangelog', component: () => import('@/views/admin/ChangelogView.vue'), meta: { title: 'Info Update' } }
    ]
  },

  // STUDENT ROUTES
  {
    path: '/student',
    component: StudentLayout, 
    meta: { requiresAuth: true, role: 'siswa' },
    children: [
      { path: 'dashboard', name: 'StudentDashboard', component: () => import('@/views/student/Dashboard.vue') },
      { path: 'exam/:id', name: 'StudentExam', component: () => import('@/views/student/ExamView.vue') },
      // PERBAIKAN 4: Hapus garis miring di depan path anak
      { path: 'change-password', name: 'StudentChangePassword', component: () => import('@/views/student/GantiPassword.vue'), meta: { requiresAuth: true, role: 'siswa' } }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation Guard
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const isAuthenticated = authStore.isAuthenticated
  const userRole = authStore.user?.role

  if (to.meta.requiresAuth && !isAuthenticated) {
    return next('/')
  }

  if (to.meta.guest && isAuthenticated) {
    if (userRole === 'admin' || userRole === 'guru') return next('/admin/dashboard')
    return next('/student/dashboard')
  }

  next()
})

export default router