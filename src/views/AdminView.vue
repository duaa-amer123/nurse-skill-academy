<template>
<div v-if="!auth.user || auth.user.role !== 'admin'" style="max-width:400px;margin:40px auto;padding:20px;text-align:center;background:white;border-radius:12px"><h1>🚫 مش أدمن</h1>
<p>هاي الصفحة بس للأدمن</p><button @click="$router.push('/')" style="background:#0f766e;color:white;border:none;padding:12px 20px;border-radius:8px">رجوع للرئيسية</button></div><div v-else>
<div style="max-width:600px;margin:20px auto;padding:15px">
<h1>👑 لوحة الأدمن - أهلا {{ auth.user?.name }}</h1>
<p style="text-align:center">
<RouterLink to="/admin/users" style="display:inline-block;background:#0f766e;color:white;padding:12px 20px;border-radius:10px;margin:5px;text-decoration:none;font-weight:bold">👥 إدارة المستخدمين</RouterLink>
<RouterLink to="/admin/stats" style="display:inline-block;background:#0369a1;color:white;padding:12px 20px;border-radius:10px;margin:5px;text-decoration:none;font-weight:bold">📊 الإحصائيات</RouterLink>
<RouterLink to="/admin/orders" style="display:inline-block;background:#b45309;color:white;padding:12px 20px;border-radius:10px;margin:5px;text-decoration:none;font-weight:bold">🧾 الطلبات</RouterLink>
</p>
<p>انتي الأدمن، بتقدري تضيفي دورة جديدة</p>
<div style="background:white;padding:15px;border-radius:12px">
<input v-model="title" placeholder="اسم الدورة" style="width:100%;padding:10px;margin:5px 0;border:1px solid #ddd;border-radius:8px;box-sizing:border-box" />
<input v-model="price" placeholder="السعر" type="number" style="width:100%;padding:10px;margin:5px 0;border:1px solid #ddd;border-radius:8px;box-sizing:border-box" />
<input v-model="image" placeholder="رابط صورة الدورة" style="width:100%;padding:10px;margin:5px 0;border:1px solid #ddd;border-radius:8px;box-sizing:border-box" />
<textarea v-model="description" placeholder="وصف الدورة" style="width:100%;padding:10px;margin:5px 0;border:1px solid #ddd;border-radius:8px;box-sizing:border-box"></textarea>
<button @click="add" style="background:#16a34a;color:white;border:none;padding:12px;width:100%;border-radius:8px">➕ إضافة الدورة</button>
</div>
<div style="background:white;padding:15px;border-radius:12px;margin-bottom:15px"><h3>🔑 تغيير كلمة السر</h3><input v-model="newPass" type="password" placeholder="كلمة السر الجديدة" style="width:100%;padding:10px;margin:5px 0;border:1px solid #ddd;border-radius:8px;box-sizing:border-box" /><button @click="doChange" style="background:#0f766e;color:white;border:none;padding:10px;width:100%;border-radius:8px">حفظ كلمة السر الجديدة</button><p v-if="msg" style="color:green">{{ msg }}</p></div><h2>كل الطلاب ({{ auth.users.length }})</h2>
<div v-for="u in auth.users" :key="u.username" style="background:white;padding:10px;margin:5px 0;border-radius:8px">👤 {{ u.name }} - @{{ u.username }} - {{ u.role === 'admin' ? '👑 أدمن' : 'طالب' }}</div>
<h2>كل الدورات</h2>
<div v-for="c in store.courses" :key="c.id" style="background:white;padding:10px;margin:5px 0;border-radius:8px;display:flex;justify-content:space-between">{{ c.title }} <button @click="del(c.id)" style="background:#ef4444;color:white;border:none;padding:5px 10px;border-radius:6px">حذف</button></div>
</div>
</div>
</template>
<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useCoursesStore } from '../stores/courses'
import api from '../services/api'
const auth = useAuthStore(); const store = useCoursesStore()
const title = ref(''); const newPass = ref(''); const msg = ref('')
function doChange(){ if(newPass.value.length < 4){ msg.value='كلمة السر لازم 4 حروف على الأقل'; return } auth.changePassword(newPass.value); msg.value='تم تغيير كلمة السر ✅ صارت: ' + newPass.value; newPass.value='' }; const price = ref(''); const image = ref(''); const description = ref('')
async function del(id){ await api.delete('/courses/'+id); store.courses = store.courses.filter(x => x.id !== id) }
async function add(){
  if(!title.value) return
  
  const { data } = await api.post('/courses', { title: title.value, price: Number(price.value)||0, image: image.value || 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400', description: description.value, lessons: ['الدرس 1: مقدمة', 'الدرس 2: أساسيات'] }); store.courses.push(data)
  title.value=''; price.value=''; image.value=''; description.value=''
  alert('تمت إضافة الدورة ✅')
}
</script>
