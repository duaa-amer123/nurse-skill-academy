<template>
<div class="page">
<div class="head">
<h1>👥 إدارة المستخدمين</h1>
<div class="tabs">
<RouterLink to="/admin">لوحة الأدمن</RouterLink>
<RouterLink to="/admin/users" class="on">المستخدمين</RouterLink>
<RouterLink to="/admin/stats">الإحصائيات</RouterLink>
    <RouterLink to="/admin/orders">الطلبات</RouterLink>
</div>
</div>
<div class="tools">
<input v-model="q" placeholder="🔍 ابحثي بالاسم أو اسم المستخدم" />
<select v-model="role">
<option value="">كل الأدوار</option>
<option value="admin">أدمن</option>
<option value="student">طالبة</option>
</select>
<select v-model="status">
<option value="">كل الحالات</option>
<option value="active">نشطة</option>
<option value="suspended">موقوفة</option>
</select>
</div>
<p>النتيجة: {{ filtered.length }} من {{ auth.users.length }}</p>
<p v-if="msg" class="msg">{{ msg }}</p>
<div v-for="u in filtered" :key="u.username" class="card">
<div class="info">
<b>{{ u.name }}</b>
<span>@{{ u.username }}</span>
<span class="badge">{{ u.role === 'admin' ? 'أدمن' : 'طالبة' }}</span>
<span class="badge" :class="u.status">{{ u.status === 'suspended' ? 'موقوفة' : 'نشطة' }}</span>
</div>
<div class="actions">
<button @click="startEdit(u)">✏️ تعديل</button>
<button @click="toggle(u)">{{ u.status === 'suspended' ? 'تفعيل' : 'إيقاف' }}</button>
</div>
<form v-if="editing === u.username" class="edit" @submit.prevent="saveEdit(u)">
<input v-model="form.name" placeholder="الاسم" required />
<select v-model="form.role">
<option value="student">طالبة</option>
<option value="admin">أدمن</option>
</select>
<select v-model="form.status">
<option value="active">نشطة</option>
<option value="suspended">موقوفة</option>
</select>
<button class="save">حفظ</button>
<button type="button" @click="editing = ''">إلغاء</button>
</form>
</div>
<p v-if="!filtered.length" class="empty">لا توجد نتائج مطابقة</p>
</div>
</template>
<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
const auth = useAuthStore()
const q = ref(''), role = ref(''), status = ref('')
const editing = ref(''), msg = ref('')
const form = ref({ name: '', role: 'student', status: 'active' })
onMounted(() => auth.addDemoUsers())
const filtered = computed(() => auth.users.filter(u =>
(!q.value || u.name.includes(q.value) || u.username.includes(q.value)) &&
(!role.value || u.role === role.value) &&
(!status.value || (u.status || 'active') === status.value)
))
function startEdit(u){ editing.value = u.username; form.value = { name: u.name, role: u.role, status: u.status || 'active' } }
function saveEdit(u){ auth.updateUser(u.username, { ...form.value }); editing.value = ''; msg.value = 'تم الحفظ ✅' }
function toggle(u){ auth.updateUser(u.username, { status: u.status === 'suspended' ? 'active' : 'suspended' }); msg.value = 'تم تغيير الحالة ✅' }
</script>
<style scoped>
.page{max-width:900px;margin:auto;padding:20px}
.head{display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;align-items:center}
.tabs{display:flex;gap:8px}
.tabs a{padding:8px 14px;border:1px solid #0d9488;border-radius:20px;color:#0f766e;text-decoration:none}
.tabs a.on{background:#0d9488;color:#fff}
.tools{display:grid;grid-template-columns:2fr 1fr 1fr;gap:10px;margin:18px 0 8px}
input,select{padding:11px;border:1px solid #ccc;border-radius:10px;width:100%}
.card{background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:14px;margin:10px 0}
.info{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.badge{background:#ccfbf1;color:#115e59;padding:3px 10px;border-radius:20px;font-size:13px}
.badge.suspended{background:#fee2e2;color:#991b1b}
.actions{display:flex;gap:8px;margin-top:10px}
button{padding:8px 16px;border:0;border-radius:10px;background:#f0fdfa;color:#0f766e;cursor:pointer}
.edit{display:grid;grid-template-columns:2fr 1fr 1fr auto auto;gap:8px;margin-top:12px}
.save{background:#0d9488;color:#fff}
.msg{color:#0f766e}
.empty{text-align:center;color:#666;padding:30px}
@media(max-width:640px){.tools,.edit{grid-template-columns:1fr}}
</style>
