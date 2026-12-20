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
  function addDemoUsers(){}
  return { user, users, login, register, logout, changePassword, updateUser, addDemoUsers }
})
