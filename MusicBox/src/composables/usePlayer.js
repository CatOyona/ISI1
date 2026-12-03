import {isPlaying, progress, currentTrack} from "./state"

const audio = new Audio()
audio.addEventListener("timeupdate", () => {
    progress.value = audio.currentTime/audio.duration
})

function play(trackId) {
    
}