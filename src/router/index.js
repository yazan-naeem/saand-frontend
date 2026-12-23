import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';

// مسارات الموقع العام
const Home = () => import('../views/Home.vue');
const Articles = () => import('../views/Articles.vue');
const ArticleDetails = () => import('../views/ArticleDetails.vue');
const LinkChecker = () => import('../views/LinkChecker.vue');
const Quizzes = () => import('../views/Quizzes.vue');
const QuizDetails = () => import('../views/QuizDetails.vue');
const SafetyGuide = () => import('../views/SafetyGuide.vue');
const Sources = () => import('../views/Sources.vue');
const Login = () => import('../views/Login.vue');
const Register = () => import('../views/Register.vue');
const ForgotPassword = () => import('../views/ForgotPassword.vue');
const UserDashboard = () => import('../views/UserDashboard.vue');
const NotFound = () => import('../views/NotFound.vue');

// غلاف وصفحات لوحة الإدارة المستقلة
const AdminLayout = () => import('../layouts/AdminLayout.vue');
const DashboardOverview = () => import('../views/admin/DashboardOverview.vue');
const ContentManager = () => import('../views/admin/ContentManager.vue');
const UsersManager = () => import('../views/admin/UsersManager.vue');
const QuizzesManager = () => import('../views/admin/QuizzesManager.vue');
const SecurityCenter = () => import('../views/admin/SecurityCenter.vue');
const ReportsManager = () => import('../views/admin/ReportsManager.vue');
const AnalyticsReports = () => import('../views/admin/AnalyticsReports.vue');
const NotificationsMgr = () => import('../views/admin/NotificationsMgr.vue');
const PlatformSettings = () => import('../views/admin/PlatformSettings.vue');

const routes = [
  // مسارات الموقع العام
  { path: '/', name: 'Home', component: Home, meta: { title: 'الرئيسية - سند' } },
  { path: '/articles', name: 'Articles', component: Articles, meta: { title: 'مكتبة التوعية - سند' } },
  { path: '/articles/:slug', name: 'ArticleDetails', component: ArticleDetails, meta: { title: 'المقال - سند' } },
  { path: '/link-checker', name: 'LinkChecker', component: LinkChecker, meta: { title: 'فاحص الروابط - سند' } },
  { path: '/quizzes', name: 'Quizzes', component: Quizzes, meta: { title: 'الاختبارات التفاعلية - سند' } },
  { path: '/quizzes/:id', name: 'QuizDetails', component: QuizDetails, meta: { title: 'بدء الاختبار - سند' } },
  { path: '/safety-guide', name: 'SafetyGuide', component: SafetyGuide, meta: { title: 'دليل الاستجابة للحوادث - سند' } },
  { path: '/sources', name: 'Sources', component: Sources, meta: { title: 'المصادر الموثوقة - سند' } },
  { path: '/login', name: 'Login', component: Login, meta: { guestOnly: true, title: 'تسجيل الدخول - سند' } },
  { path: '/register', name: 'Register', component: Register, meta: { guestOnly: true, title: 'إنشاء حساب - سند' } },
  { path: '/forgot-password', name: 'ForgotPassword', component: ForgotPassword, meta: { guestOnly: true, title: 'استعادة كلمة المرور - سند' } },
  { path: '/user/dashboard', name: 'UserDashboard', component: UserDashboard, meta: { requiresAuth: true, title: 'لوحة الحساب - سند' } },

  // مسارات لوحة الإدارة المتكاملة
  {
    path: '/admin',
    component: AdminLayout,
    meta: { requiresAdmin: true },
    children: [
      { path: '', name: 'AdminOverview', component: DashboardOverview, meta: { title: 'لوحة المعلومات - سند' } },
      { path: 'content', name: 'AdminContent', component: ContentManager, meta: { title: 'إدارة المحتوى - سند' } },
      { path: 'users', name: 'AdminUsers', component: UsersManager, meta: { title: 'إدارة المستخدمين - سند' } },
      { path: 'quizzes', name: 'AdminQuizzes', component: QuizzesManager, meta: { title: 'إدارة الاختبارات - سند' } },
      { path: 'security', name: 'AdminSecurity', component: SecurityCenter, meta: { title: 'مركز الأمن - سند' } },
      { path: 'reports', name: 'AdminReports', component: ReportsManager, meta: { title: 'إدارة البلاغات - سند' } },
      { path: 'analytics', name: 'AdminAnalytics', component: AnalyticsReports, meta: { title: 'التحليلات - سند' } },
      { path: 'notifications', name: 'AdminNotifications', component: NotificationsMgr, meta: { title: 'الإشعارات - سند' } },
      { path: 'settings', name: 'AdminSettings', component: PlatformSettings, meta: { title: 'إعدادات المنصة - سند' } },
    ]
  },

  // مسار 404
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound, meta: { title: '404 - صفحة مفقودة | سند' } }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  }
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  if (to.meta.title) {
    document.title = to.meta.title;
  }

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next({ name: 'Login' });
  } else if (to.meta.requiresAdmin && !authStore.isAdmin) {
    next({ name: 'Home' });
  } else if (to.meta.guestOnly && authStore.isAuthenticated) {
    next({ name: 'UserDashboard' });
  } else {
    next();
  }
});

export default router;
