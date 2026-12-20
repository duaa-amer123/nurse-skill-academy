<template>
  <section dir="rtl" style="max-width:1000px;margin:auto;padding:20px">
    <h1 style="text-align:center">🧾 إدارة الطلبات</h1>
    <p style="text-align:center">
      <RouterLink to="/admin">لوحة الأدمن</RouterLink> |
      <RouterLink to="/admin/users">المستخدمين</RouterLink> |
      <RouterLink to="/admin/orders"><b>الطلبات</b></RouterLink> |
      <RouterLink to="/admin/stats">الإحصائيات</RouterLink>
    </p>
    <p style="text-align:center">
      كل الطلبات: <b>{{ store.orders.length }}</b> |
      مكتملة: <b>{{ count('completed') }}</b> |
      قيد الانتظار: <b>{{ count('pending') }}</b> |
      ملغية: <b>{{ count('cancelled') }}</b> |
      إيرادات المكتملة: <b>${{ revenue }}</b>
    </p>
    <p style="text-align:center">
      <input v-model="q" placeholder="ابحثي باسم الطالبة أو الدورة" style="padding:10px;width:55%">
      <select v-model="filter" style="padding:10px">
        <option value="">كل الحالات</option>
        <option value="completed">مكتمل</option>
        <option value="pending">قيد الانتظار</option>
        <option value="cancelled">ملغي</option>
      </select>
    </p>
    <table>
      <thead><tr><th>#</th><th>الطالبة</th><th>الدورة</th><th>السعر</th><th>التاريخ</th><th>الحالة</th><th>تغيير</th></tr></thead>
      <tbody>
        <tr v-for="o in filtered" :key="o.id">
          <td>{{ o.id }}</td><td>{{ o.student }}</td><td>{{ o.course }}</td>
          <td>${{ o.price }}</td><td>{{ o.date }}</td>
          <td><span :class="o.status">{{ label(o.status) }}</span></td>
          <td>
            <select :value="o.status" @change="store.setStatus(o.id, $event.target.value)">
              <option value="completed">مكتمل</option>
              <option value="pending">قيد الانتظار</option>
              <option value="cancelled">ملغي</option>
            </select>
          </td>
        </tr>
        <tr v-if="!filtered.length"><td colspan="7">ما في طلبات مطابقة</td></tr>
      </tbody>
    </table>
  </section>
</template>
<script setup>
import { ref, computed } from 'vue'
import { useOrdersStore } from '../stores/orders'
const store = useOrdersStore()
const q = ref('')
const filter = ref('')
const filtered = computed(() => store.orders.filter(o =>
  (!filter.value || o.status === filter.value) &&
  (o.student.includes(q.value) || o.course.includes(q.value) || o.username.includes(q.value))
))
const count = s => store.orders.filter(o => o.status === s).length
const revenue = computed(() => store.orders.filter(o => o.status === 'completed').reduce((a,o) => a + o.price, 0))
const label = s => s === 'completed' ? '✅ مكتمل' : s === 'pending' ? '⏳ قيد الانتظار' : '❌ ملغي'
</script>
<style scoped>
table{width:100%;border-collapse:collapse;background:white}
th,td{border:1px solid #ddd;padding:10px;text-align:center}
th{background:#0f766e;color:white}
.completed{color:green;font-weight:bold}
.pending{color:#b45309;font-weight:bold}
.cancelled{color:red;font-weight:bold}
</style>
