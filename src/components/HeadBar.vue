<template>
  <header class="app-header" role="banner">
    <!-- Кнопка домой (отображается только не на главной странице) -->
    <button
      v-if="!isHome"
      class="icon-btn home-btn"
      @click="goHome"
      title="Главная"
      aria-label="Главная"
      :aria-pressed="false"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
      </svg>
    </button>

    <!-- Бренд -->
    <div class="brand" @click="goHome" style="cursor: pointer">
      <div class="logo" aria-hidden="true">VS</div>
      <div class="app-title">
        <div class="main-title">Vime</div>
        <div class="sub-title">Search</div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from "vue";
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const route = useRoute();

const isHome = computed(() => route.name === "Home");

function goHome() {
  if (!isHome.value) router.push({ name: "Home" });
}
</script>

<style scoped>
.app-header {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0.75rem 1rem;
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  backdrop-filter: blur(6px);
  background: linear-gradient(180deg, rgba(18, 18, 18, 0.6), transparent);
  border-bottom-left-radius: 12px;
  border-bottom-right-radius: 12px;
}

/* Кнопка домой */
.home-btn {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
}

/* Кнопка иконки */
.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: transparent;
  border: 1px solid transparent;
  color: #e0f7fa;
  cursor: pointer;
  transition: all 0.2s ease;
  padding: 6px;
}

.icon-btn:hover {
  background: rgba(38, 166, 154, 0.08);
  color: #9be7c4;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(38, 166, 154, 0.12);
}

/* Бренд */
.brand {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  user-select: none;
}

.logo {
  width: 38px;
  height: 38px;
  border-radius: 8px;
  background: linear-gradient(145deg, rgba(38, 166, 154, 0.16), rgba(38, 166, 154, 0.06));
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  color: #9be7c4;
}

.app-title {
  line-height: 1.1;
  text-align: right;
}

.app-title .main-title {
  font-weight: 600;
  font-size: 1.25rem;
  color: #9be7c4;
}

.app-title .sub-title {
  font-size: 0.85rem;
  color: #bcded0;
}

/* =======================
   📱 Адаптивность
   ======================= */
@media (max-width: 600px) {
  .app-header {
    padding: 0.5rem 0.75rem;
  }

  .logo {
    width: 32px;
    height: 32px;
  }

  .app-title .main-title {
    font-size: 1rem;
  }

  .app-title .sub-title {
    font-size: 0.75rem;
  }

  .home-btn {
    left: 0.5rem;
  }
}

@media (max-width: 400px) {
  .app-title {
    display: none; /* на очень маленьких экранах показываем только логотип */
  }
}
</style>
