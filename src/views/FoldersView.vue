<template>
<div style="max-width:600px;margin:20px auto;padding:15px">
<h1>مجلدات الدورات</h1>
<button @click="router.push('/courses')" style="width:100%;padding:14px;border-radius:12px;border:0;background:#0f766e;color:white;font-weight:bold;margin-bottom:15px">📂 كل الدورات ({{ store.courses.length }})</button>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
<div v-for="f in folders" :key="f.name" @click="router.push({path:'/courses',query:{folder:f.name}})" style="background:white;border-radius:14px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.12);cursor:pointer">
<img :src="f.img" style="width:100%;height:130px;object-fit:cover;display:block" />
<div style="padding:10px;color:#0f172a"><b>{{ f.name }}</b><br><small>{{ count(f.name) }} دورة</small></div>
</div>
</div>
</div>
</template>
<script setup>
import { useRouter } from 'vue-router'
import { useCoursesStore } from '../stores/courses'
import { folders, folderOf } from '../data/folders'
const router = useRouter()
const store = useCoursesStore()
const count = n => store.courses.filter(c=>folderOf(c)===n).length
</script>
