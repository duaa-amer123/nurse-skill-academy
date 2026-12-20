import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { useCoursesStore } from './courses'

export const useCartStore = defineStore('cart', () => {
  const items = ref(JSON.parse(localStorage.getItem('cart') || '[]'))
  const coursesStore = useCoursesStore()

  const count = computed(() => items.value.length)
  const cartCourses = computed(() =>
    coursesStore.courses.filter(c => items.value.includes(c.id))
  )
  const total = computed(() =>
    cartCourses.value.reduce((sum, c) => sum + c.price, 0)
  )

  function add(id) {
    if (!items.value.includes(id)) items.value.push(id)
  }
  function remove(id) {
    items.value = items.value.filter(i => i !== id)
  }
  function clear() {
    items.value = []
  }
  function isInCart(id) {
    return items.value.includes(id)
  }

  watch(items, (v) => localStorage.setItem('cart', JSON.stringify(v)), { deep: true })

  return { items, count, cartCourses, total, add, remove, clear, isInCart }
})
