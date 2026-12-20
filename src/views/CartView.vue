<template>
<div style="max-width:600px;margin:20px auto;padding:15px">
<h1>🛒 سلة المشتريات</h1>
<p v-if="cart.cartCourses.length === 0">السلة فاضية، ضيفي دورة من صفحة الدورات</p>
<div v-for="c in cart.cartCourses" :key="c.id" style="border:1px solid #ddd;border-radius:12px;padding:15px;margin-bottom:12px;background:white">
<h3>{{ c.title }}</h3>
<p>{{ c.description }}</p>
<p><b>{{ c.price }} شيكل</b></p>
<button @click="cart.remove(c.id)" style="background:#fee2e2;color:#dc2626;border:0;padding:10px 15px;border-radius:8px">حذف من السلة</button>
</div>
<div v-if="cart.cartCourses.length > 0" style="border-top:1px solid #ddd;padding-top:15px">
<h3>المجموع: {{ cart.total }} شيكل</h3>
<button @click="checkout" style="width:100%;background:#059669;color:white;border:0;padding:14px;border-radius:12px;font-weight:bold">إتمام الشراء ✅</button>
</div>
</div>
</template>

<script setup>
import { useCartStore } from '../stores/cart'
import { useCoursesStore } from '../stores/courses'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useOrdersStore } from '../stores/orders'

const cart = useCartStore()
const courses = useCoursesStore()
const router = useRouter()
const auth = useAuthStore()
const orders = useOrdersStore()

function checkout() {
  cart.cartCourses.forEach(c => { courses.enroll(c.id); orders.addOrder(auth.user?.name || 'طالبة', auth.user?.username || '', c.title, c.price) })
  cart.clear()
  alert('مبروك 🎉 تم الشراء بنجاح')
  router.push('/my-courses')
}
</script>
