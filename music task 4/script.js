
// Get HTML Elements
const audio = document.getElementById("audio");

const songTitle = document.getElementById("songTitle");
const artist = document.getElementById("artist");

const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const progress = document.getElementById("progress");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const volume = document.getElementById("volume");
const playlist = document.getElementById("playlist");


// Song List
// Add your own audio files inside the songs folder.

const songs = [
    {
        title: "Aalaporan Tamizhan",
        artist: "A.R. Rahman",
        file: "songs/aalaporan-tamizhan.mp3"
    },

    {
        title: "Nenjukkul Peidhidum",
        artist: "Harris Jayaraj",
        file: "songs/nenjukkul-peidhidum.mp3"
    },

    {
        title: "Oru Naalil",
        artist: "Yuvan Shankar Raja",
        file: "songs/oru-naalil.mp3"
    },

    {
        title: "Vaathi Coming",
        artist: "Anirudh Ravichander",
        file: "songs/vaathi-coming.mp3"
    },

    {
        title: "Raja Raja Chozhan",
        artist: "Ilaiyaraaja",
        file: "songs/raja-raja-chozhan.mp3"
    },

    {
        title: "Enjoy Enjaami",
        artist: "Santhosh Narayanan",
        file: "songs/enjoy-enjaami.mp3"
    },

    {
        title: "Aayiram Jannal",
        artist: "G.V. Prakash Kumar",
        file: "songs/aayiram-jannal.mp3"
    }
];


// Current Song Index
let songIndex = 0;


// Format Time
function formatTime(time) {

    if (!Number.isFinite(time)) {
        return "0:00";
    }

    let minutes = Math.floor(time / 60);

    let seconds = Math.floor(time % 60);

    return minutes + ":" + String(seconds).padStart(2, "0");
}


// Load Song
function loadSong(index) {

    songIndex = index;

    const song = songs[songIndex];

    songTitle.textContent = song.title;

    artist.textContent = song.artist;

    audio.src = song.file;

    progress.value = 0;

    currentTime.textContent = "0:00";

    duration.textContent = "0:00";

    updatePlaylist();
}


// Play Song
function playSong() {

    audio.play()
        .then(() => {
            playBtn.textContent = "⏸";
        })
        .catch(() => {
            playBtn.textContent = "▶";
            alert("Unable to play this song. Check that the audio file exists.");
        });

}


// Pause Song
function pauseSong() {

    audio.pause();

    playBtn.textContent = "▶";

}


// Play or Pause
playBtn.addEventListener("click", () => {

    if (audio.paused) {

        playSong();

    } else {

        pauseSong();

    }

});


// Previous Song
prevBtn.addEventListener("click", () => {

    songIndex--;

    if (songIndex < 0) {
        songIndex = songs.length - 1;
    }

    loadSong(songIndex);

    playSong();

});


// Next Song
nextBtn.addEventListener("click", () => {

    songIndex++;

    if (songIndex >= songs.length) {
        songIndex = 0;
    }

    loadSong(songIndex);

    playSong();

});


// Update Progress Bar
audio.addEventListener("timeupdate", () => {

    if (Number.isFinite(audio.duration) && audio.duration > 0) {

        const percentage =
            (audio.currentTime / audio.duration) * 100;

        progress.value = percentage;

        currentTime.textContent =
            formatTime(audio.currentTime);

        duration.textContent =
            formatTime(audio.duration);

    }

});


// Seek Song
progress.addEventListener("input", () => {

    if (Number.isFinite(audio.duration) && audio.duration > 0) {

        audio.currentTime =
            (progress.value / 100) * audio.duration;

    }

});


// Volume Control
volume.addEventListener("input", () => {

    audio.volume = volume.value;

});


// Autoplay Next Song
audio.addEventListener("ended", () => {

    nextBtn.click();

});


// Create Playlist
function createPlaylist() {

    playlist.innerHTML = "";

    songs.forEach((song, index) => {

        const songItem = document.createElement("div");

        songItem.classList.add("song-item");

        songItem.innerHTML = `
            <div class="song-details">
                <h3>${song.title}</h3>
                <p>${song.artist}</p>
            </div>

            <span class="song-duration">♫</span>
        `;

        songItem.addEventListener("click", () => {

            loadSong(index);

            playSong();

        });

        playlist.appendChild(songItem);

    });

    updatePlaylist();

}


// Highlight Current Song
function updatePlaylist() {

    const songItems =
        document.querySelectorAll(".song-item");

    songItems.forEach((item, index) => {

        item.classList.toggle(
            "active",
            index === songIndex
        );

    });

}


// Initialize Player
audio.volume = volume.value;

createPlaylist();

loadSong(0);
