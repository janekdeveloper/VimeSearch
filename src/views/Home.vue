<template>
  <div class="home-container">
    <h1>Vime Search</h1>
    <input v-model="nickname" type="text" placeholder="Введите ник игрока" />
    <div class="row">
      <button @click="goToPlayer">Найти</button>
      <button @click="imFeelingLucky" :disabled="playerStore.loading">
        {{ playerStore.loading ? "Поиск..." : "Мне повезёт" }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { usePlayerStore } from "../store/player";

const nickname = ref("");
const router = useRouter();
const playerStore = usePlayerStore();

function goToPlayer() {
  const name = nickname.value;
  if (!name) return;
  router.push({ name: "Player", params: { nickname: name } });
}

async function imFeelingLucky() {
  const randomPlayer = await playerStore.fetchRandomPlayer();
  if (randomPlayer) {
    router.push({ name: "Player", params: { nickname: randomPlayer.username } });
  }
}
</script>

<style scoped>
.home-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 4rem;
  gap: 2rem;
}

.row {
  display: flex;
  flex-direction: row;
  gap: 2rem;
  flex-wrap: wrap;
  justify-content: center;
}
</style>
