<template>
<div style="max-width:100%;overflow-x:hidden;margin:0 auto;padding:0 10px;background:#f8fafc;box-sizing:border-box;min-height:100vh">
<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 15px;background:#0f766e;color:white"><span>👤 {{ auth.user?.name || 'ضيف' }}</span><button @click="logout" style="background:#ef4444;color:white;border:none;padding:6px 12px;border-radius:6px">خروج</button></div><div style="background:linear-gradient(135deg,#0f766e,#0f766e);color:white;padding:25px 20px;border-radius:0 0 25px 25px;text-align:center">
 <h1 style="margin:0;font-size:22px">أهلا {{ auth.user?.name || 'بك' }} 👋</h1>
<p style="opacity:0.9;margin:5px 0">كملي تعلمك اليوم، باقي خطوة وتصيري ممرضة محترفة</p>
<div style="background:rgba(255,255,255,0.2);border-radius:12px;padding:10px;margin-top:15px">🏆 عندك {{ finished }} شهادة • مسجلة في {{ enrolledCount }} دورة</div>
</div>
<div style="padding:15px">
<h2>📚 دوراتي</h2>
<div v-for="c in myCourses" :key="c.id" @click="$router.push('/courses/' + c.id)" style="background:white;padding:12px;margin:8px 0;border-radius:16px;overflow:hidden;position:relative;display:flex;box-shadow:0 4px 14px rgba(0,0,0,.06) !important;gap:10px;align-items:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);cursor:pointer">
<img :src="c.image" style="width:70px;height:70px;object-fit:cover;border-radius:10px" />
<div style="flex:1;text-align:right"><b>{{ c.title }}</b><br /><span style="color:#666;font-size:13px">التقدم: {{ getProgress(c) }}%</span><div style="background:#e5e7eb;height:6px;border-radius:5px;margin-top:5px;overflow:hidden;max-width:100%"><div :style="{width: getProgress(c) + '%', background:'#0f766e', height:'100%'}"></div></div></div>
<span style="font-size:20px">›</span>
</div>
<p v-if="myCourses.length===0" style="text-align:center;color:#666">لسه ما سجلتي في دورة، سجلي هلأ 👇</p>
<h2 style="margin-top:20px">✨ دورات مميزة</h2>
<div v-for="c in featured" :key="c.id" @click="$router.push('/courses/' + c.id)" style="background:white;padding:12px;margin:8px 0;border-radius:16px;overflow:hidden;position:relative;display:flex;box-shadow:0 4px 14px rgba(0,0,0,.06) !important;gap:10px;align-items:center;cursor:pointer">
<img :src="c.image" style="width:70px;height:70px;object-fit:cover;border-radius:10px" />
<div><b>{{ c.title }}</b><br /><span style="color:#0f766e;font-weight:bold">{{ c.price }} شيكل</span></div>
</div>
<button v-if="auth.user?.role === 'admin'" @click="$router.push('/admin')" style="background:#b45309;color:white;border:none;padding:12px;border-radius:12px;width:100%;margin-bottom:10px">👑 لوحة الأدمن</button><button @click="$router.push('/courses')" style="background:#0f766e;color:white;border:none;padding:14px;border-radius:12px;width:100%;margin-top:10px;font-size:16px">تصفح كل الدورات →</button>
</div>
</div>
</template>
<script setup>
import { computed } from 'vue'
import { useCoursesStore } from '../stores/courses'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'
const store = useCoursesStore()
const auth = useAuthStore()
const router = useRouter()
function logout(){ auth.logout(); router.push('/login') }
const enrolledCount = computed(() => store.enrolled.length)
const finished = computed(() => store.courses.filter(c => store.enrolled.includes(c.id) && (store.done[c.id] || []).length === c.lessons.length && c.lessons.length > 0).length)
const myCourses = computed(() => store.courses.filter(c => store.enrolled.includes(c.id)))
const featured = computed(() => store.courses.slice(0,3))
function getProgress(c){ const d = (store.done[c.id] || []).length; return Math.round(d / c.lessons.length * 100) }
</script>

<style scoped>
/* تحسين عام */
* { box-sizing: border-box; }
.hero { background: linear-gradient(135deg,#0f766e,#0e7490 60%,#0ea5e9) !important; border-radius: 20px !important; padding: 22px 16px !important; color: white; text-align:center; box-shadow: 0 10px 25px rgba(37,99,235,.25); }
.hero h1, .hero h2 { font-size: 22px !important; margin: 0 0 6px !important; }
.hero p { opacity:.9; font-size: 13px !important; }
.course-card, .card { background: white !important; border-radius: 16px !important; box-shadow: 0 4px 14px rgba(0,0,0,.07) !important; border: 1px solid #eef2ff !important; padding: 12px !important; margin: 10px 0 !important; overflow: hidden; display:flex; gap:12px; align-items:center; }
.course-card img, .card img { width: 72px !important; height: 72px !important; object-fit: cover; border-radius: 12px !important; flex-shrink: 0; }
.course-card h3, .card h3 { font-size: 15px !important; margin: 0 0 6px !important; color:#111827; }
button { border-radius: 12px !important; padding: 12px !important; font-weight: 700 !important; }
</style>
