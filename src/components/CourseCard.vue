<template>
<div class="course-card" @click="$router.push('/courses/' + course.id)" style="background:white;padding:15px;margin:10px 0;border-radius:10px;cursor:pointer">
<img :src="course.image" style="width:100%;height:150px;object-fit:cover;border-radius:8px" />
<h3>{{ course.title }}</h3><p>{{ course.description }}</p><p>{{ course.price }} شيكل</p>
<button @click.stop="$emit('enroll', course.id)" style="background:#0f766e;color:white;border:none;padding:8px 15px;border-radius:6px">سجل الان</button>
</div>
</template>
<script setup>
defineProps(['course'])
defineEmits(['enroll'])
</script>
<style scoped>
.course-card{transition:filter .2s}
.course-card:hover{filter:brightness(.85)}
</style>
