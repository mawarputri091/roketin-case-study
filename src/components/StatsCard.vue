<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';

interface Props {
  label: string;
  value: string;
  icon: string[];
}

defineProps<Props>();
</script>

<template>
  <div class="stats-card">
    <div class="stats-card__text">
      <div class="stats-card__value">{{ value }}</div>
      <div class="stats-card__label">{{ label }}</div>
    </div>
    <FontAwesomeIcon :icon="icon" class="stats-card__icon" />
  </div>
</template>

<style scoped>
.stats-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #f4f5fa;
  border-radius: 12px;
  padding: 16px 20px;
  flex: 1;
}

.stats-card__value {
  font-size: 22px;
  font-weight: 700;
  color: #1a1a2e;
}

.stats-card__label {
  font-size: 13px;
  color: #8a8aa3;
  margin-top: 2px;
}

.stats-card__icon {
  font-size: 22px;
  color: #1a1a2e;
}
</style>