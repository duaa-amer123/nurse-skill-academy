<template>
<div style="max-width:600px;margin:20px auto;padding:15px">
<h1>دوراتي</h1>
<p v-if="myCourses.length === 0">لم تسجلي في أي دورة بعد</p>
<div v-for="c in myCourses" :key="c.id" style="background:white;padding:15px;margin:10px 0;border-radius:10px">
<img :src="c.image" style="width:100%;height:150px;object-fit:cover;border-radius:8px" />
<h3>{{ c.title }}</h3><p>{{ c.description }}</p>
<button @click="$router.push('/courses/' + c.id)" style="background:#0f766e;color:white;border:none;padding:8px 15px;border-radius:6px;margin-left:8px">عرض الدورة</button>
<button @click="store.unenroll(c.id)" style="background:#ef4444;color:white;border:none;padding:8px 15px;border-radius:6px">إلغاء التسجيل</button>
</div>
</div>
</template>
<script setup>
import { computed } from 'vue'
import { useCoursesStore } from '../stores/courses'
const store = useCoursesStore()
const myCourses = computed(() => store.courses.filter(c => store.enrolled.includes(c.id)))
</script>
