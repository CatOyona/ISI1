import {Track} from "./Track"

export class Playlist {
    constructor(id = crypto.randomUUID(), name,  tracks = []) {
        this.id = id
        this.name = name
        this.tracks = tracks
    }

    get size() {
        return this.tracks.length
    }

    addTrack(track) {
        this.tracks.push(track)
    }

    removeTrack(id) {
        this.tracks = this.tracks.filter(t => t.id != id)
    }
}