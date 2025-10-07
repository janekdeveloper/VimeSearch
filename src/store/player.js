// src/store/player.js
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const usePlayerStore = defineStore('player', () => {
  const player = ref(null)
  const loading = ref(false)
  const error = ref('')

  async function fetchPlayerByName(nickname) {
    loading.value = true
    error.value = ''
    try {
      const resp = await fetch(`https://api.vimeworld.com/user/name/${nickname}`)
      if (!resp.ok) throw new Error(`HTTP error: ${resp.status}`)
      const data = await resp.json()
      if (data.length === 0) {
        player.value = null
      } else {
        player.value = data[0]
      }
    } catch (err) {
      error.value = 'Ошибка при загрузке'
      console.error(err)
    } finally {
      loading.value = false
    }
  }

  async function fetchPlayerByID(id) {
    loading.value = true
    error.value = ''
    try {
      const resp = await fetch(`https://api.vimeworld.com/user/${id}`)
      if (!resp.ok) throw new Error(`HTTP error: ${resp.status}`)
      const data = await resp.json()
      if (data.length === 0) {
        player.value = null
      } else {
        player.value = data[0]
      }
    } catch (err) {
      error.value = 'Ошибка при загрузке'
      console.error(err)
    } finally {
      loading.value = false
    }
  }

  async function fetchRandomPlayer() {
    loading.value = true
    error.value = ''
    try {
      // Диапазон ID на VimeWorld начинается примерно с 1 и может доходить до нескольких миллионов.
      // Возьмём верхнюю границу с запасом.
      const randomId = Math.floor(Math.random() * 4000000) + 1
    
      const resp = await fetch(`https://api.vimeworld.com/user/${randomId}`)
      if (!resp.ok) throw new Error(`HTTP error: ${resp.status}`)
      const data = await resp.json()
  
      if (data.length === 0) {
        // Если ID несуществующий, рекурсивно пробуем снова
        return await fetchRandomPlayer()
      } else {
        console.log(randomId)
        player.value = data[0]
        return data[0] // Вернём игрока, чтобы использовать его имя
      }
    } catch (err) {
      error.value = 'Ошибка при загрузке случайного игрока'
      console.error(err)
    } finally {
      loading.value = false
    }
  }
  

  const skinUrl = computed(() => {
    if (!player.value) return ''
    return `https://skin.vimeworld.ru/body/${player.value.username}.png`
  })

  return { player, loading, error, fetchPlayerByName, fetchPlayerByID, fetchRandomPlayer, skinUrl }
})
