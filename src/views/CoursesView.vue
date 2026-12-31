<template>
<div style="max-width:600px;margin:20px auto;padding:15px">
<h1>الدورات</h1>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:15px">
<button @click="folder=''" :style="btn(folder==='')">📂 كل الدورات ({{ store.courses.length }})</button>
<button v-for="f in folders" :key="f.name" @click="folder=f.name" :style="btn(folder===f.name)">📁 {{ f.name }} ({{ count(f.name) }})</button>
</div>
<input v-model="search" placeholder="ابحث عن دورة..." style="width:100%;padding:12px;border-radius:8px;border:1px solid #ddd;margin-bottom:15px;box-sizing:border-box" />
<div v-for="c in filtered" :key="c.id"><CourseCard :course="c" @enroll="store.enroll" /><button @click="cart.add(c.id)" style="width:100%;background:#f59e0b;color:white;border:0;padding:12px;border-radius:10px;margin-bottom:15px;font-weight:bold">{{ cart.isInCart(c.id) ? "✅ موجود بالسلة" : "🛒 أضف للسلة" }}</button></div>
<p v-if="filtered.length==0">لا توجد نتائج</p>
</div>
</template>
<script setup>
import { ref, computed } from 'vue'
import { useCoursesStore } from '../stores/courses'
import CourseCard from '../components/CourseCard.vue'
import { useCartStore } from '../stores/cart'
const store = useCoursesStore()
const cart = useCartStore()
const search = ref('')
const folder = ref('')
const folders = [
{ name:'أساسيات التمريض', keys:['أساسيات','مقدمة','أخلاقيات','تقييم'] },
{ name:'التشريح والعلوم الأساسية', keys:['تشريح','أحياء','كيمياء','مصطلحات','إحصاء','نمو'] },
{ name:'الباطني والجراحة والطوارئ', keys:['باطني','إسعاف','مركزة','مكثفة','جروح','طوارئ'] },
{ name:'الأمومة والطفولة', keys:['نساء','ولادة','أطفال','حديثي'] },
{ name:'الأدوية والتغذية', keys:['أدوية','تغذية','عدوى','وبائيات'] },
{ name:'الصحة النفسية والمجتمع', keys:['مجتمع','نفسية','عقلية','مسنين','كبار','تلطيفية','تثقيف'] },
{ name:'الإدارة والبحث والتدريب', keys:['إدارة','قيادة','بحث','تدريب','بديل'] }
]
function folderOf(c){
for (const f of folders) if (f.keys.some(k=>c.title.includes(k))) return f.name
return 'أساسيات التمريض'
}
const count = n => store.courses.filter(c=>folderOf(c)===n).length
const btn = active => `padding:14px 8px;border-radius:12px;border:2px solid ${active?'#0ea5e9':'#e5e7eb'};background:${active?'#e0f2fe':'white'};color:#0f172a;font-weight:bold;cursor:pointer`
const filtered = computed(() => store.courses.filter(c =>
(!folder.value || folderOf(c)===folder.value) &&
(c.title.includes(search.value) || c.description.includes(search.value))))
</script>
