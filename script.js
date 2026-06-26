const songs = [
{
    title: "Power House",
    artist: "Anirudth Ravichander",
    src: "music/song1.mp3",
    cover: "image/cover1.jpg"
},
{
    title: "Multiverse Drop",
    artist: "Unknown Artist",
    src: "music/song2.mp3",
    cover: "image/cover2.jpg"
},
{
    title: "Nallaru po",
    artist: "Sai Abhyankar",
    src: "music/song3.mp3",
    cover: "image/cover3.jpg"
}
];

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const playlist = document.getElementById("playlist");

let songIndex = 0;
let isPlaying = false;

function loadSong(index){

    title.textContent = songs[index].title;
    artist.textContent = songs[index].artist;

    cover.src = songs[index].cover;
    audio.src = songs[index].src;

    updatePlaylist();

}

function playSong(){

    audio.play();
    isPlaying = true;

    playBtn.innerHTML =
    '<i class="fa-solid fa-pause"></i>';

}

function pauseSong(){

    audio.pause();
    isPlaying = false;

    playBtn.innerHTML =
    '<i class="fa-solid fa-play"></i>';

}

playBtn.addEventListener("click",()=>{

    if(isPlaying){
        pauseSong();
    }
    else{
        playSong();
    }

});

function nextSong(){

    songIndex++;

    if(songIndex >= songs.length){
        songIndex = 0;
    }

    loadSong(songIndex);
    playSong();

}

function prevSong(){

    songIndex--;

    if(songIndex < 0){
        songIndex = songs.length - 1;
    }

    loadSong(songIndex);
    playSong();

}

nextBtn.addEventListener("click",nextSong);
prevBtn.addEventListener("click",prevSong);

function createPlaylist(){

    playlist.innerHTML="";

    songs.forEach((song,index)=>{

        const li=document.createElement("li");

        li.innerHTML=`
            <div class="song-info">
                <span>${song.title}</span>
                <span>${song.artist}</span>
            </div>
        `;

        li.addEventListener("click",()=>{

            songIndex=index;
            loadSong(songIndex);
            playSong();

        });

        playlist.appendChild(li);

    });

}

function updatePlaylist(){

    const items=document.querySelectorAll("#playlist li");

    items.forEach((item,index)=>{

        item.classList.remove("active");

        if(index===songIndex){
            item.classList.add("active");
        }

    });

}

createPlaylist();
loadSong(songIndex);
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");

const current = document.getElementById("current");
const duration = document.getElementById("duration");

const volume = document.getElementById("volume");

audio.addEventListener("timeupdate", updateProgress);

function updateProgress() {

    const { duration, currentTime } = audio;

    if (duration) {

        const percent = (currentTime / duration) * 100;
        progress.style.width = percent + "%";

        current.textContent = formatTime(currentTime);
        document.getElementById("duration").textContent = formatTime(duration);

    }

}

function formatTime(time) {

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;

}

progressContainer.addEventListener("click", (e) => {

    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;

    audio.currentTime = (clickX / width) * audio.duration;

});

volume.addEventListener("input", () => {

    audio.volume = volume.value / 100;

});

audio.addEventListener("ended", () => {

    nextSong();

});

audio.addEventListener("loadedmetadata", () => {

    duration.textContent = formatTime(audio.duration);

});

audio.volume = 1;