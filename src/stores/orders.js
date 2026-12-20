import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useOrdersStore = defineStore('orders', () => {
  const seed = [
    { id: 1, student: 'سارة أحمد', username: 'sara', course: 'أساسيات التمريض', price: 40, date: '2026-12-10', status: 'completed' },
    { id: 2, student: 'مريم خالد', username: 'mariam', course: 'تمريض الطوارئ', price: 60, date: '2026-12-11', status: 'completed' },
    { id: 3, student: 'نور الهدى', username: 'nour', course: 'تمريض الأطفال', price: 45, date: '2026-12-12', status: 'pending' },
    { id: 4, student: 'هبة عمر', username: 'heba', course: 'رعاية المسنين', price: 35, date: '2026-12-14', status: 'completed' },
    { id: 5, student: 'رنا سامي', username: 'rana', course: 'مكافحة العدوى', price: 25, date: '2026-12-15', status: 'cancelled' },
    { id: 6, student: 'سارة أحمد', username: 'sara', course: 'العناية بالجروح', price: 30, date: '2026-12-17', status: 'completed' }
  ]
  const saved = localStorage.getItem('nurse_orders')
  const orders = ref(saved ? JSON.parse(saved) : seed)
  function save(){ localStorage.setItem('nurse_orders', JSON.stringify(orders.value)) }
  function addOrder(student, username, course, price){
    orders.value.unshift({ id: Date.now(), student, username, course, price, date: new Date().toISOString().slice(0,10), status: 'completed' })
    save()
  }
  function setStatus(id, status){
    const o = orders.value.find(o => o.id === id)
    if(o){ o.status = status; save() }
  }
  save()
  return { orders, addOrder, setStatus, save }
})
