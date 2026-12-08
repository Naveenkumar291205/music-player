const audio = document.getElementById('audio');
const playPauseBtn = document.getElementById('play-pause-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const volumeSlider = document.getElementById('volume-slider');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const songTitle = document.getElementById('song-title');
const artist = document.getElementById('artist');
const albumArt = document.getElementById('album-art');
const songList = document.getElementById('song-list');
const fileInput = document.getElementById('file-input');
const selectFilesBtn = document.getElementById('select-files-btn');
const player = document.getElementById('player');
const playlist = document.getElementById('playlist');

let songs = [];
let currentSongIndex = 0;

function loadSong(song) {
    audio.src = song.src;
    songTitle.textContent = song.title;
    artist.textContent = song.artist;
    albumArt.src = song.albumArt;
}

function playSong() {
    audio.play();
    playPauseBtn.textContent = '⏸';
    playPauseBtn.classList.add('playing');
}

function pauseSong() {
    audio.pause();
    playPauseBtn.textContent = '▶';
    playPauseBtn.classList.remove('playing');
}

function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(songs[currentSongIndex]);
    playSong();
}

function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(songs[currentSongIndex]);
    playSong();
}

function updateProgress() {
    const { currentTime, duration } = audio;
    const progressPercent = (currentTime / duration) * 100;
    progressBar.value = progressPercent;

    currentTimeEl.textContent = formatTime(currentTime);
    durationEl.textContent = formatTime(duration);
}

function setProgress(e) {
    const width = progressBar.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    audio.currentTime = (clickX / width) * duration;
}

function formatTime(time) {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function setVolume() {
    audio.volume = volumeSlider.value / 100;
}

function createPlaylist() {
    songList.innerHTML = '';
    songs.forEach((song, index) => {
        const li = document.createElement('li');
        li.textContent = `${song.title} - ${song.artist}`;
        li.addEventListener('click', () => {
            currentSongIndex = index;
            loadSong(song);
            playSong();
        });
        songList.appendChild(li);
    });
}

function updateActiveSong() {
    const lis = songList.querySelectorAll('li');
    lis.forEach((li, index) => {
        if (index === currentSongIndex) {
            li.classList.add('active');
        } else {
            li.classList.remove('active');
        }
    });
}

// Event listeners
playPauseBtn.addEventListener('click', () => {
    if (audio.paused) {
        playSong();
    } else {
        pauseSong();
    }
});

prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);

audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('ended', nextSong);

progressBar.addEventListener('input', (e) => {
    const duration = audio.duration;
    audio.currentTime = (e.target.value / 100) * duration;
});

volumeSlider.addEventListener('input', setVolume);

audio.addEventListener('play', updateActiveSong);
audio.addEventListener('pause', updateActiveSong);

// File selection
selectFilesBtn.addEventListener('click', () => {
    fileInput.click();
});

fileInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files);
    songs = files.map(file => ({
        title: file.name.replace(/\.[^/.]+$/, ''),
        artist: 'Unknown Artist',
        src: URL.createObjectURL(file),
        albumArt: 'https://via.placeholder.com/100x100?text=🎵'
    }));
    currentSongIndex = 0;
    createPlaylist();
    if (songs.length > 0) {
        player.style.display = 'block';
        playlist.style.display = 'block';
        loadSong(songs[0]);
    }
});

// Initialize - hide player and playlist initially
player.style.display = 'none';
playlist.style.display = 'none';
