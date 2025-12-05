type Playable = {
    play(): void
}
type Pausable = {
    pause(): void
}
type Seekable = {
    seek(position: number): void
}
type Downloadable = {
    download(): void
}

type AudioFile = Playable & Pausable & Downloadable;
type VideoFile = Playable & Pausable & Seekable & Downloadable;
type StreamingContent = Playable & Pausable & Seekable;

