<template>
    <div class="card">
        <slot name="image"></slot>
        <div class="card-content">
            <slot></slot>
        </div>
    </div>
</template>
  
<script setup>
</script>
  
<style scoped>
.card {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 2rem;
  max-width: 800px;
}

.card-content {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.card {
  background: linear-gradient(160deg, #1e1e1e, #151515);
  padding: 1.5rem 2rem;
  border-radius: 16px;
  box-shadow: 0 0 25px #26a69a22, inset 0 0 12px #0b0b0b;
  transition: transform 0.2s ease, box-shadow 0.3s ease;
}

.card:hover {
  transform: translateY(-3px);
  box-shadow: 0 0 35px #26a69a44;
}
</style>
  