import LoginView from '../views/LoginView.vue'
import AdminView from '../views/AdminView.vue'
import AdminUsersView from '../views/AdminUsersView.vue'
import AdminStatsView from '../views/AdminStatsView.vue'
import AdminOrdersView from '../views/AdminOrdersView.vue'
import CartView from '../views/CartView.vue'
import QuizView from '../views/QuizView.vue'
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CoursesView from '../views/CoursesView.vue'
import FoldersView from '../views/FoldersView.vue'
import MyCoursesView from '../views/MyCoursesView.vue'
import CourseDetailsView from '../views/CourseDetailsView.vue'
const routes = [{ path: '/', component: HomeView }, { path: '/courses', component: CoursesView }, { path: '/folders', component: FoldersView }, { path: '/my-courses', component: MyCoursesView }, { path: '/courses/:id', component: CourseDetailsView },
  { path: '/quiz/:id', component: QuizView }
,
  { path: '/login', component: LoginView },
  { path: '/cart', component: CartView },
  { path: '/admin', component: AdminView },
  { path: '/admin/users', component: AdminUsersView },
  { path: '/admin/stats', component: AdminStatsView },
    { path: '/admin/orders', component: AdminOrdersView }
]
const router = createRouter({ history: createWebHistory(), routes })
router.beforeEach((to) => {
  if (to.path.startsWith('/admin')) {
    try {
      const u = JSON.parse(localStorage.getItem('user') || 'null')
      if (!u || u.role !== 'admin') return '/login'
    } catch { return '/login' }
  }
})
export default router
