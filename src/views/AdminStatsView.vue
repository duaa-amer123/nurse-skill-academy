<template>
<div class="page">
<div class="head">
<h1>📊 الإحصائيات</h1>
<div class="tabs">
<RouterLink to="/admin">لوحة الأدمن</RouterLink>
<RouterLink to="/admin/users">المستخدمين</RouterLink>
<RouterLink to="/admin/stats" class="on">الإحصائيات</RouterLink>
    <RouterLink to="/admin/orders">الطلبات</RouterLink>
</div>
</div>
<div class="grid">
<div class="stat"><span>👥</span><b>{{ total }}</b><p>كل المستخدمين</p></div>
<div class="stat"><span>🎓</span><b>{{ students }}</b><p>طالبات</p></div>
<div class="stat"><span>🛡️</span><b>{{ admins }}</b><p>أدمن</p></div>
<div class="stat"><span>✅</span><b>{{ active }}</b><p>نشطات</p></div>
<div class="stat"><span>⛔</span><b>{{ suspended }}</b><p>موقوفات</p></div>
<div class="stat"><span>📚</span><b>{{ courses.courses.length }}</b><p>دورات</p></div>
</div>
<div class="box">
<h3>المستخدمين حسب الدور</h3>
<div class="row"><span>طالبات</span><div class="bar"><div class="fill" :style="{width: pct(students)+'%'}"></div></div><b>{{ pct(students) }}%</b></div>
<div class="row"><span>أدمن</span><div class="bar"><div class="fill alt" :style="{width: pct(admins)+'%'}"></div></div><b>{{ pct(admins) }}%</b></div>
<h3>المستخدمين حسب الحالة</h3>
<div class="row"><span>نشطات</span><div class="bar"><div class="fill" :style="{width: pct(active)+'%'}"></div></div><b>{{ pct(active) }}%</b></div>
<div class="row"><span>موقوفات</span><div class="bar"><div class="fill red" :style="{width: pct(suspended)+'%'}"></div></div><b>{{ pct(suspended) }}%</b></div>
</div>
<div class="box">
<h3>أسعار الدورات</h3>
<p>متوسط السعر: <b>${{ avgPrice }}</b> | مجموع الأسعار: <b>${{ totalPrice }}</b></p>
<div v-for="c in courses.courses" :key="c.id || c.title" class="row">
<span class="title">{{ c.title }}</span>
<div class="bar"><div class="fill" :style="{width: pricePct(c.price)+'%'}"></div></div>
<b>${{ c.price }}</b>
</div>
</div>
</div>
</template>
<script setup>
import { computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useCoursesStore } from '../stores/courses'
const auth = useAuthStore()
const courses = useCoursesStore()
onMounted(() => auth.addDemoUsers())
const total = computed(() => auth.users.length)
const admins = computed(() => auth.users.filter(u => u.role === 'admin').length)
const students = computed(() => auth.users.filter(u => u.role !== 'admin').length)
const active = computed(() => auth.users.filter(u => (u.status || 'active') === 'active').length)
const suspended = computed(() => auth.users.filter(u => u.status === 'suspended').length)
const totalPrice = computed(() => courses.courses.reduce((s,c) => s + Number(c.price || 0), 0))
const avgPrice = computed(() => courses.courses.length ? Math.round(totalPrice.value / courses.courses.length) : 0)
const maxPrice = computed(() => Math.max(1, ...courses.courses.map(c => Number(c.price || 0))))
function pct(n){ return total.value ? Math.round(n * 100 / total.value) : 0 }
function pricePct(p){ return Math.round(Number(p || 0) * 100 / maxPrice.value) }
</script>
<style scoped>
.page{max-width:900px;margin:auto;padding:20px}
.head{display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;align-items:center}
.tabs{display:flex;gap:8px}
.tabs a{padding:8px 14px;border:1px solid #0d9488;border-radius:20px;color:#0f766e;text-decoration:none}
.tabs a.on{background:#0d9488;color:#fff}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:12px;margin:20px 0}
.stat{background:#fff;border:1px solid #e5e7eb;border-radius:16px;padding:18px;text-align:center}
.stat span{font-size:28px}
.stat b{display:block;font-size:32px;color:#0f766e;margin:6px 0}
.stat p{margin:0;color:#666}
.box{background:#fff;border:1px solid #e5e7eb;border-radius:16px;padding:18px;margin:14px 0}
.row{display:grid;grid-template-columns:90px 1fr 60px;gap:10px;align-items:center;margin:10px 0}
.row .title{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bar{background:#e5e7eb;height:16px;border-radius:20px;overflow:hidden}
.bar .fill{display:block;height:16px;background:#0d9488;border-radius:20px;transition:width .4s}
.bar .fill.alt{background:#f59e0b}
.bar .fill.red{background:#ef4444}
@media(max-width:640px){.row{grid-template-columns:70px 1fr 50px}}
.bar{padding:0 !important;margin:0 !important;box-shadow:none !important}
.bar .fill{padding:0 !important;margin:0 !important;box-shadow:none !important}
</style>
