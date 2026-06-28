<script setup lang="ts">
import type { User } from '../types/user';

interface Props {
  users: User[];
}

defineProps<Props>();

// Helper untuk mengubah kode nationality jadi URL gambar bendera
function getFlagUrl(nationality: string): string {
  return `https://flagcdn.com/w40/${nationality.toLowerCase()}.png`;
}
</script>

<template>
  <div class="user-table">
    <table>
      <tbody>
        <tr v-for="(user, index) in users" :key="index">
          <td class="user-table__avatar-cell">
            <img :src="user.avatar" :alt="user.fullName" class="user-table__avatar" />
            <div>
              <div class="user-table__name">{{ user.fullName }}</div>
              <div class="user-table__email">{{ user.email }}</div>
            </div>
          </td>
          <td>{{ user.age }}</td>
          <td>
            <span
              class="user-table__gender-badge"
              :class="`user-table__gender-badge--${user.gender}`"
            >
              {{ user.gender }}
            </span>
          </td>
          <td>
            <img :src="getFlagUrl(user.nationality)" :alt="user.nationality" class="user-table__flag" />
          </td>
          <td class="user-table__address">{{ user.address }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.user-table {
  background-color: #f4f5fa;
  border-radius: 12px;
  padding: 8px;
  max-height: 480px;
  overflow-y: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

tr {
  border-bottom: 1px solid #e4e4ee;
}

tr:last-child {
  border-bottom: none;
}

td {
  padding: 10px 8px;
  font-size: 13px;
  color: #1a1a2e;
  vertical-align: middle;
}

.user-table__avatar-cell {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 200px;
}

.user-table__avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
}

.user-table__name {
  font-weight: 600;
}

.user-table__email {
  font-size: 12px;
  color: #8a8aa3;
}

.user-table__gender-badge {
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 12px;
  text-transform: capitalize;
}

.user-table__gender-badge--female {
  background-color: #ffe1ec;
  color: #d6336c;
}

.user-table__gender-badge--male {
  background-color: #d6ecff;
  color: #1c7ed6;
}

.user-table__flag {
  width: 24px;
  border-radius: 2px;
}

.user-table__address {
  color: #6c6c85;
}
</style>