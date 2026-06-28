<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import StatsCard from './components/StatsCard.vue';
import UserTable from './components/UserTable.vue';
import { fetchUsers } from './services/userApi';
import { mapRawUserToUser, useUserStats } from './composables/useUserStats';
import type { User } from './types/user';

const users = ref<User[]>([]);
const isLoading = ref(true);
const errorMessage = ref('');

// Statistik dihitung otomatis setiap kali data users berubah
const stats = computed(() => useUserStats(users.value));

const genderIcon = computed(() =>
  stats.value.mostCommonGender === 'female' ? ['fas', 'venus'] : ['fas', 'mars']
);

onMounted(async () => {
  try {
    const rawUsers = await fetchUsers(25);
    users.value = rawUsers.map(mapRawUserToUser);
  } catch (error) {
    errorMessage.value = 'Gagal mengambil data user. Silakan coba lagi.';
    console.error(error);
  } finally {
    isLoading.value = false;
  }
});
</script>

<template>
  <div class="dashboard">
    <div class="dashboard__card">
      <h2 class="dashboard__title">Member Dashboard</h2>

      <div v-if="isLoading" class="dashboard__loading">Memuat data...</div>
      <div v-else-if="errorMessage" class="dashboard__error">{{ errorMessage }}</div>

      <template v-else>
        <div class="dashboard__stats">
          <StatsCard
            label="Different Nationality"
            :value="String(stats.differentNationalities)"
            :icon="['fas', 'flag']"
          />
          <StatsCard
            label="Most Gender"
            :value="stats.mostCommonGender === 'female' ? 'Female' : 'Male'"
            :icon="genderIcon"
          />
          <StatsCard
            label="Average Age"
            :value="String(stats.averageAge)"
            :icon="['fas', 'person']"
          />
          <StatsCard
            label="Average Membership"
            :value="`~${stats.averageMembership} year`"
            :icon="['fas', 'users']"
          />
        </div>

        <UserTable :users="users" />
      </template>
    </div>
  </div>
</template>

<style scoped>
.dashboard {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 40px 20px;
  background-color: #ffffff;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.dashboard__card {
  width: 100%;
  max-width: 700px;
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.08);
  padding: 24px;
}

.dashboard__title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 20px;
  color: #1a1a2e;
}

.dashboard__stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 20px;
}

.dashboard__loading,
.dashboard__error {
  text-align: center;
  padding: 40px 0;
  color: #8a8aa3;
}

.dashboard__error {
  color: #d6336c;
}
</style>