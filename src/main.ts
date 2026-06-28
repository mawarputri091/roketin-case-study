import { createApp } from 'vue';
import App from './App.vue';

import { library } from '@fortawesome/fontawesome-svg-core';
import { faFlag, faVenus, faMars, faPerson, faUsers } from '@fortawesome/free-solid-svg-icons';

// Daftarkan semua icon yang dipakai di aplikasi ini
library.add(faFlag, faVenus, faMars, faPerson, faUsers);

createApp(App).mount('#app');