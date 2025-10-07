<template>
  <div class="player-page">
    <div v-if="playerStore.loading">Загрузка...</div>
    <div v-else-if="playerStore.error">Произошла ошибка!</div>
    <div v-else-if="!playerStore.player">Игрок не найден!</div>
    <Card v-else>
      <template #image>
        <img :src="playerStore.skinUrl" alt="Player Skin" class="player-skin" />
      </template>
      <h2>{{ playerStore.player.username }}</h2>
      <p>Уровень: {{ playerStore.player.level }}</p>
      <p>Ранг(донат): {{ playerStore.player.rank }}</p>
      <p>Время в игре: {{ playedHours }} часов</p>
      <p>Последний визит: {{ lastSeenFormatted }}</p>

      <div v-if="playerStore.player.guild" class="guild">
        <h3>Гильдия: {{ playerStore.player.guild.name }}</h3>
        <img :src="playerStore.player.guild.avatar_url" alt="Guild avatar" />
      </div>
    </Card>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { usePlayerStore } from '../store/player'
import Card from '../components/Card.vue'

const playerStore = usePlayerStore()
const props = defineProps(['nickname'])

onMounted(() => {
    playerStore.fetchPlayerByName(props.nickname)
})

const playedHours = computed(() => {
  if (!playerStore.player) return 0
  return (playerStore.player.playedSeconds / 3600).toFixed(1)
})

const lastSeenFormatted = computed(() => {
  if (!playerStore.player || playerStore.player.lastSeen < 0) return 'Никогда'
  const date = new Date(playerStore.player.lastSeen * 1000)
  return date.toLocaleString()
})
</script>


<style scoped>
.player-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
}

.player-skin {
  width: 160px;
  height: 320px;
  border-radius: 16px;
  /* border: 2px solid #26a69a; */
  /* box-shadow: 0 0 15px #26a69a33; */
}

</style>