<template>
<div style="max-width:600px;margin:20px auto;padding:15px">
<RouterLink to="/folders">⬅️ رجوع للمجلدات</RouterLink>
<h1>{{ folder || 'كل الدورات' }}</h1>
<input v-model="search" placeholder="ابحث عن دورة..." style="width:100%;padding:12px;border-radius:8px;border:1px solid #ddd;margin-bottom:15px;box-sizing:border-box" />
<div v-for="c in filtered" :key="c.id"><CourseCard :course="c" @enroll="store.enroll" /><button @click="cart.add(c.id)" style="width:100%;background:#f59e0b;color:white;border:0;padding:12px;border-radius:10px;margin-bottom:15px;font-weight:bold">{{ cart.isInCart(c.id) ? "✅ موجود بالسلة" : "🛒 أضف للسلة" }}</button></div>
<p v-if="filtered.length==0">لا توجد نتائج</p>
</div>
</template>
<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCoursesStore } from '../stores/courses'
import CourseCard from '../components/CourseCard.vue'
import { useCartStore } from '../stores/cart'
import { folderOf } from '../data/folders'
const store = useCoursesStore()
const cart = useCartStore()
const route = useRoute()
const search = ref('')
const folder = computed(() => route.query.folder || '')
const filtered = computed(() => store.courses.filter(c =>
(!folder.value || folderOf(c)===folder.value) &&
(c.title.includes(search.value) || c.description.includes(search.value))))
</script>
