import { createWebHashHistory, createRouter } from 'vue-router'

import PlaylistView from '../views/PlaylistView.vue'
import PlaylistsManagerView from '../views/PlaylistsManagerView.vue'

const routes = [
  { path: '/', component: PlaylistView },
  { path: '/playlists', component: PlaylistsManagerView },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router