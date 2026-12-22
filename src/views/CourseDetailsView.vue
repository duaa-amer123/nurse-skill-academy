<template>
<div style="max-width:600px;margin:20px auto;padding:15px">
<button @click="$router.back()" style="border:none;background:none;font-size:18px">← رجوع</button>
<div v-if="course">
<img :src="course.image" style="width:100%;height:250px;object-fit:cover;border-radius:16px;box-shadow:0 4px 14px rgba(0,0,0,.06)" />
<h1>{{ course.title }}</h1>
<p>{{ course.description }}</p>
<p style="font-weight:bold">{{ course.price }} شيكل</p>
<p>التقدم: {{ progress }}% ✅</p>
<progress :value="progress" max="100" style="width:100%;height:15px"></progress>
<div v-if="progress === 100 && passed" style="margin-top:20px">
<div style="background:linear-gradient(135deg,#fffbeb 0%,#fef3c7 50%,#fffbeb 100%);padding:8px;border-radius:16px;box-shadow:0 4px 14px rgba(0,0,0,.06);box-shadow:0 10px 30px rgba(0,0,0,0.15)">
<div style="border:3px solid #d4af37;border-radius:8px;padding:5px">
<div style="border:1px solid #d4af37;border-radius:6px;padding:25px;text-align:center;background:white">
<div style="font-size:28px">✦ ✦ ✦</div>
<p style="color:#0f766e;letter-spacing:3px;font-size:12px;margin:5px 0">أكاديمية التمريض | NURSE SKILL ACADEMY</p>
<h1 style="font-family:Georgia,serif;font-size:36px;color:#0f766e;margin:10px 0">شهادة إتمام</h1>
<p style="color:#666;letter-spacing:4px;font-size:11px">CERTIFICATE OF COMPLETION</p>
<div style="width:60px;height:2px;background:#d4af37;margin:15px auto"></div>
<p style="color:#666;font-size:15px">بكل فخر نمنح هذه الشهادة إلى</p>
<h2 style="font-family:Georgia,serif;font-size:38px;color:#111;margin:10px 0">دعاء سخيل</h2>
<p style="color:#666">لإتمامها بنجاح دورة</p>
<h2 style="font-size:26px;color:#0f766e;margin:8px 0">✦ {{ course.title }} ✦</h2>
<div style="display:inline-block;background:#fef3c7;color:#92400e;padding:6px 18px;border-radius:20px;font-weight:bold;margin:10px 0">⭐ بتقدير ممتاز - 100%</div>
<p style="color:#888;font-size:13px">15 ديسمبر 2026 • غزة - فلسطين</p>
<div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:25px">
<div style="text-align:center"><p style="font-family:cursive;font-size:24px;color:#0f766e;margin:0">Dr. Ahmed</p><div style="border-top:1px solid #999;width:120px;margin:5px auto"></div><p style="font-size:12px;color:#666;margin:0">مدير الأكاديمية</p></div>
<div style="width:75px;height:75px;background:radial-gradient(circle,#fde68a,#d97706);border-radius:50%;border:3px solid #0f766e;display:flex;flex-direction:column;align-items:center;justify-content:center;color:white;box-shadow:0 0 0 3px #fef3c7"><span style="font-size:26px">🏅</span><span style="font-size:8px;font-weight:bold">معتمدة</span></div>
<div style="text-align:center"><p style="font-size:12px;color:#666;margin:0">رقم الشهادة</p><p style="font-weight:bold;color:#0f766e">NSA-2026-{{ course.id }}01</p><p style="font-size:11px;color:#999">QR للتحقق ✓</p></div>
</div>
</div>
</div>
</div>
<button @click="printCert" style="background:#0f766e;color:white;border:none;padding:12px 25px;border-radius:8px;width:100%;margin-top:12px">🖨️ طباعة الشهادة</button>
</div>
<h3>🎥 دروس الدورة:</h3>
<div v-for="(l,i) in course.lessons" :key="i" @click="openLesson(l)" style="background:#f1f5f9;padding:12px;margin:5px 0;border-radius:8px;cursor:pointer">
{{ isDone(l) ? '✅' : '⬜' }} الدرس {{ i+1 }}: {{ l.title || l }} <span style="float:left">▶️</span>
</div>
<div v-if="selectedLesson" style="background:white;border:1px solid #ddd;padding:12px;border-radius:16px;box-shadow:0 4px 14px rgba(0,0,0,.06);margin-top:15px">
<h3>▶️ {{ selectedLesson.title || selectedLesson }}</h3>
<a :href="`https://www.youtube.com/watch?v=${videoId}`" target="_blank" style="display:block;position:relative"><img :src="`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`" style="width:100%;border-radius:10px" /><div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:rgba(0,0,0,0.6);color:white;width:60px;height:60px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:28px">▶️</div></a>
<a :href="`https://www.youtube.com/watch?v=${videoId}`" target="_blank" style="display:block;background:#ff0000;color:white;text-align:center;padding:10px;border-radius:8px;text-decoration:none;margin-bottom:10px">▶️ افتحي الفيديو في يوتيوب لو ما اشتغل هون</a><p style="color:#666;font-size:13px">شاهدي الفيديو للآخر، وبعدين اضغطي "تممت الدرس ✅"</p>
<button @click="store.toggleLesson(course.id, selectedLesson.title || selectedLesson); selectedLesson=''" style="background:#16a34a;color:white;border:none;padding:12px;width:100%;border-radius:8px">تممت الدرس ✅</button>
</div>
<button @click="$router.push('/quiz/' + course.id)" style="background:#f59e0b;color:white;border:none;padding:12px;width:100%;border-radius:8px;margin-top:10px">📝 ابدأ الامتحان</button><button @click="enroll" style="background:#0f766e;color:white;border:none;padding:12px 25px;border-radius:8px;width:100%;margin-top:15px">{{ isEnrolled ? 'مسجلة ✅' : 'سجل الان' }}</button>
</div>
</div>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useCoursesStore } from '../stores/courses'
const route = useRoute()
const store = useCoursesStore()
const course = computed(() => store.courses.find(c => c.id == route.params.id))
const isEnrolled = computed(() => store.enrolled.includes(Number(route.params.id)))
const isDone = (l) => (store.done[course.value.id] || []).includes(l.title || l)
const progress = computed(() => { if (!course.value) return 0; const d = (store.done[course.value.id] || []).length; return Math.round(d / course.value.lessons.length * 100) })
  const passed = computed(() => localStorage.getItem('passed-' + route.params.id) === '1')
const selectedLesson = ref('')
const videoId = computed(() => selectedLesson.value?.videoId || 'UGOeeqSo_ws')
function enroll() { store.enroll(Number(route.params.id)) }
function printCert() { window.print() }
function openLesson(l) { selectedLesson.value = l }
</script>
