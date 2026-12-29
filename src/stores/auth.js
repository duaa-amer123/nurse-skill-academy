import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../services/api'
export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))
  const users = ref(JSON.parse(localStorage.getItem('users') || '[]'))
  function save(){ localStorage.setItem('user', JSON.stringify(user.value)); localStorage.setItem('users', JSON.stringify(users.value)) }
  async function login(username, password){
    try {
      const { data } = await api.post('/login', { username, password })
      user.value = data.user
      localStorage.setItem('token', data.token)
      save(); return true
    } catch { return false }
  }
  async function register(name, username, password){
    try {
      const { data } = await api.post('/register', { name, username, password })
      user.value = data.user
      localStorage.setItem('token', data.token)
      save(); return true
    } catch { return false }
  }
  function logout(){ user.value = null; localStorage.removeItem('token'); save() }
  function changePassword(newPass){ if(!user.value) return false; user.value.password = newPass; save(); return true }
  function updateUser(username, data){ const u = users.value.find(x => x.username === username); if(u){ Object.assign(u, data); save() } }
  function addDemoUsers(){
  if(users.value.length) return
  const d = new Date().toISOString()
  users.value = [
    { name:'Admin', username:'admin', role:'admin', status:'active', joinedAt:d, createdAt:d, created_at:d, courses:[], coursesCount:0 },
    { name:'Sara Ahmed', username:'sara', role:'student', status:'active', joinedAt:d, createdAt:d, created_at:d, courses:[1,2], coursesCount:2 },
    { name:'Omar Khaled', username:'omar', role:'student', status:'active', joinedAt:d, createdAt:d, created_at:d, courses:[1], coursesCount:1 },
    { name:'Lina Hassan', username:'lina', role:'student', status:'active', joinedAt:d, createdAt:d, created_at:d, courses:[1,2,3], coursesCount:3 },
    { name:'Yousef Nasser', username:'yousef', role:'student', status:'active', joinedAt:d, createdAt:d, created_at:d, courses:[1], coursesCount:1 },
    { name:'Maya Salem', username:'maya', role:'student', status:'active', joinedAt:d, createdAt:d, created_at:d, courses:[1,2], coursesCount:2 }
  ]
  save()
  }
  return { user, users, login, register, logout, changePassword, updateUser, addDemoUsers }
})
