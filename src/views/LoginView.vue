<template>
<div style="max-width:400px;margin:40px auto;padding:20px;text-align:center">
<h1>🎓 منصة التمريض</h1>
<p>سجلي دخول أو اعملي حساب جديد</p>
<div style="background:white;padding:20px;border-radius:12px">
<input v-model="name" v-if="isRegister" placeholder="اسمك الكامل" style="width:100%;padding:12px;margin:6px 0;border:1px solid #ddd;border-radius:8px;box-sizing:border-box" />
<input v-model="username" placeholder="اسم المستخدم" style="width:100%;padding:12px;margin:6px 0;border:1px solid #ddd;border-radius:8px;box-sizing:border-box" />
<input v-model="password" type="password" placeholder="كلمة السر" style="width:100%;padding:12px;margin:6px 0;border:1px solid #ddd;border-radius:8px;box-sizing:border-box" />
<p v-if="error" style="color:red">{{ error }}</p>
<button @click="doAction" style="background:#0f766e;color:white;border:none;padding:12px;width:100%;border-radius:8px">{{ isRegister ? 'إنشاء حساب' : 'دخول' }}</button>
<p @click="isRegister = !isRegister" style="color:#0f766e;cursor:pointer;margin-top:12px">{{ isRegister ? 'عندك حساب؟ سجلي دخول' : 'ما عندك حساب؟ اعملي حساب' }}</p>
<div style="background:#fef3c7;padding:10px;border-radius:8px;margin-top:15px;font-size:13px">حساب الأدمن للتجربة:<br /><b>duaa</b> / <b>1234</b></div>
</div>
</div>
</template>
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
const auth = useAuthStore()
const router = useRouter()
const name = ref(''); const username = ref(''); const password = ref('')
const isRegister = ref(false); const error = ref('')
async function doAction(){
  if(isRegister.value){ if(await auth.register(name.value, username.value, password.value)) router.push('/'); else error.value = 'اسم المستخدم موجود'; }
  else { if(await auth.login(username.value, password.value)) router.push('/'); else error.value = 'اسم المستخدم أو كلمة السر غلط'; }
}
</script>
