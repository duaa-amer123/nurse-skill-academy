<template>
<div>
<nav style="background:#0f766e;padding:15px;display:flex;gap:15px;justify-content:center">
<RouterLink to="/" style="color:white">الرئيسية</RouterLink>
<RouterLink to="/courses" style="color:white">الدورات</RouterLink>
<RouterLink to="/my-courses" style="color:white">دوراتي</RouterLink>
<RouterLink to="/cart" style="color:white">🛒 السلة ({{ cart.count }})</RouterLink>
<RouterLink v-if="!auth.user || auth.user.role === 'admin'" to="/admin" style="color:white">⚙️ الأدمن</RouterLink>
</nav>
<div style="padding:20px;max-width:800px;margin:auto"><RouterView /></div>
</div>
</template>

<style>
* { box-sizing: border-box !important; }
html,body,#app { width:100% !important; max-width:100% !important; overflow-x:hidden !important; margin:0; padding:0; }
img { max-width:100%; }
</style>

<script setup>
import { useCartStore } from "./stores/cart"
import { useAuthStore } from "./stores/auth"
const cart = useCartStore()
const auth = useAuthStore()
</script>
