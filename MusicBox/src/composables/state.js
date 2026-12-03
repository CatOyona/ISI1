import {ref, computed} from "vue"

export const playlists = ref([])
export const currentPlaylistId = ref(null)
export const currentTrackId = ref(null)
export const isPlaying = ref(false)
export const repeatMode = ref("list")
export const progress = ref(0)

export const currentPlaylist = computed(() =>
    playlists.value.find(p => p.id === currentPlaylistId.value)
)

export const currentTrack = computed(() =>
    currentPlaylist.value?.find(t => t.id === currentTrackId.value)
)