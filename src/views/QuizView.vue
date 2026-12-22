<template>
<div style="max-width:600px;margin:20px auto;padding:15px">
<button @click="$router.back()">← رجوع</button>
<h1>📝 امتحان: {{ course?.title }}</h1>
<div v-if="!finished">
<p>السؤال {{ current + 1 }} / {{ questions.length }}</p>
<div style="background:white;padding:15px;border-radius:12px">
<h3>{{ questions[current].q }}</h3>
<div v-for="(opt,i) in questions[current].options" :key="i" @click="answers[current]=i" :style="{background: answers[current]===i ? '#0f766e' : '#f1f5f9', color: answers[current]===i ? 'white' : 'black', padding:'12px', margin:'6px 0', borderRadius:'8px', cursor:'pointer'}">{{ opt }}</div>
</div>
<button @click="next" style="background:#0f766e;color:white;border:none;padding:12px;width:100%;border-radius:8px;margin-top:12px">{{ current === questions.length-1 ? 'إنهاء الامتحان' : 'التالي →' }}</button>
</div>
<div v-else style="text-align:center;background:white;padding:20px;border-radius:12px">
<h1 style="font-size:50px">{{ score >= 4 ? '🎉' : '😢' }}</h1>
<h2>جبتِ {{ score }} / {{ questions.length }}</h2>
<p v-if="score >= 4">مبروك! نجحتي، روحي خدي شهادتك 🎓</p>
<p v-else>حاولي مرة تانية، بتقدريها 💪</p>
<button @click="$router.push('/courses/' + $route.params.id)" style="background:#0f766e;color:white;border:none;padding:12px 25px;border-radius:8px">روحي للشهادة</button>
<button @click="restart" style="background:#f1f5f9;border:none;padding:12px 25px;border-radius:8px;margin-right:8px">إعادة الامتحان</button>
</div>
</div>
</template>
<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useCoursesStore } from '../stores/courses'
const route = useRoute()
const store = useCoursesStore()
const course = computed(() => store.courses.find(c => c.id == route.params.id))
const questions = ref([
{ q: 'ما هو المعدل الطبيعي لضغط الدم؟', options: ['120/80', '200/120', '90/50'], answer: 0 },
{ q: 'وين بنقيس النبض غالبا؟', options: ['الرسغ', 'الركبة', 'الكوع'], answer: 0 },
{ q: 'شو أول خطوة قبل أي إجراء تمريضي؟', options: ['غسل اليدين', 'لبس النظارة', 'شرب قهوة'], answer: 0 },
{ q: 'المعدل الطبيعي للحرارة؟', options: ['37 درجة', '40 درجة', '30 درجة'], answer: 0 },
{ q: 'شو بنعمل لو المريض عنده جرح؟', options: ['ننظفه ونغطيه', 'نتركه', 'نحط عليه تراب'], answer: 0 },
])
const current = ref(0)
const answers = ref({})
const finished = ref(false)
const score = computed(() => questions.value.filter((q,i) => answers.value[i] === q.answer).length)
  watch(finished, v => { if (v && score.value >= 4) localStorage.setItem('passed-' + route.params.id, '1') })
function next(){ if(current.value < questions.value.length-1) current.value++; else finished.value = true }
function restart(){ current.value=0; answers.value={}; finished.value=false }
</script>
