<template>
<div>
<nav style="background:#0f766e;padding:15px;display:flex;gap:15px;justify-content:center">
<RouterLink to="/" style="color:white">الرئيسية</RouterLink>
<RouterLink to="/folders" style="color:white">الدورات</RouterLink>
<RouterLink to="/my-courses" style="color:white">دوراتي</RouterLink>
<RouterLink to="/cart" style="color:white">🛒 السلة ({{ cart.count }})</RouterLink>
<RouterLink v-if="auth.user?.role === 'admin'" to="/admin" style="color:white;margin:0 10px">الأدمن</RouterLink>
</nav>
<div style="padding:20px;max-width:800px;margin:auto">
<button v-if="route.path !== '/'" @click="goBack" style="background:white;color:#0f766e;border:1px solid #0f766e;border-radius:20px;padding:6px 16px;margin-bottom:15px;cursor:pointer;font-size:15px">→ رجوع</button>
<RouterView />
</div>
</div>
</template>

<style>
* { box-sizing: border-box !important; }
html,body,#app { width:100% !important; max-width:100% !important; overflow-x:hidden !important; margin:0; padding:0; }
img { max-width:100%; }
</style>

<script setup>
import { useRoute, useRouter } from "vue-router"
import { useCartStore } from "./stores/cart"
import { useAuthStore } from "./stores/auth"
const cart = useCartStore()
const auth = useAuthStore()
const route = useRoute()
const router = useRouter()
function goBack() {
  if (window.history.length > 1) router.back()
  else router.push("/")
}
</script>
