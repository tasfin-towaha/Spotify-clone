//DOM elements
const btn = document.getElementById("btn-play");
const playIcon = document.getElementById("play-icon");
const pauseIcon = document.getElementById("pause-icon");
const progressBar = document.getElementById("progress-bar");
const currentTime = document.getElementById("current-time");
const totalTime = document.getElementById("total-time");
const volumeBar = document.getElementById("volume-bar");
const btnShuffle = document.getElementById("btn-shuffle");
const btnRepeat = document.getElementById("btn-repeat");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const nowPlayingImg = document.getElementById("now-playing-img");
const nowPlayingTitle = document.getElementById("now-playing-title");
const nowPlayingArtist = document.getElementById("now-playing-artist");
const likeBtn = document.getElementById("btn-like");
const likeBtnSvg = document.getElementById("like-btn-svg");
const greeting = document.getElementById("greeting");
const btnBack = document.getElementById("btn-back");
const btnForward = document.getElementById("btn-forward");
const recommendedSection = document.getElementById("recommended-section");
const recommendedFullView = document.getElementById("recommended-full-view");
const btnShowAllRecommended = document.getElementById(
  "btn-show-all-recommended",
);
const btnBackRecommended = document.getElementById("btn-back-recommended");
const albumCard = document.querySelectorAll(".album-card");
const songRow = document.querySelectorAll(".song-row");

let progress = 0;
let currentSeconds = 0;
let songCurrentIndex = 0;
let rowSongIndex = 0;

let isPlaying = false;

// play pause toggle
btn.addEventListener("click", () => {
  playIcon.classList.toggle("hidden");
  pauseIcon.classList.toggle("hidden");

  if (!isPlaying) {
    startProgress();
  } else {
    pauseProgress();
  }
});

// format time in mm:ss
function formatTime(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${min}:${sec}`;
}

// set total time

// progress bar updete
let interval;
function startProgress() {
  if (isPlaying) return;
  isPlaying = true;
  clearInterval(interval);

  const totalSeconds = songs[songCurrentIndex].duration;

  interval = setInterval(() => {
    if (currentSeconds >= totalSeconds) {
      clearInterval(interval);
      isPlaying = false;
      playIcon.classList.remove("hidden");
      pauseIcon.classList.add("hidden");
      songCurrentIndex = (songCurrentIndex + 1) % songs.length;
      updeteNowPlaying();
      pauseIcon.classList.remove("hidden");
      playIcon.classList.add("hidden");
      startProgress();
      return;
    } else {
      currentSeconds += 1;
      progress = (currentSeconds / totalSeconds) * 100;
      progressBar.value = progress;
      progressBar.style.setProperty("--progress", `${progress}%`);

      currentTime.textContent = formatTime(currentSeconds);
    }
  }, 1000);
}

function pauseProgress() {
  clearInterval(interval);
  isPlaying = false;
}

progressBar.addEventListener("input", () => {
  progress = Number(progressBar.value);
  progressBar.style.setProperty("--progress", `${progress}%`);

  const totalSeconds = songs[songCurrentIndex].duration;
  currentSeconds = (progress / 100) * totalSeconds;
  currentTime.textContent = formatTime(currentSeconds);
});

// volume color update
volumeBar.addEventListener("input", () => {
  volumeBar.style.setProperty("--volume", `${volumeBar.value}%`);
});

// shuffle and repeat toggle
btnShuffle.addEventListener("click", () => {
  btnShuffle.classList.toggle("text-[#1ed760]");
  btnShuffle.classList.toggle("text-[#b3b3b3]");
});

btnRepeat.addEventListener("click", () => {
  btnRepeat.classList.toggle("text-[#1ed760]");
  btnRepeat.classList.toggle("text-[#b3b3b3]");
});

// prev and next button click
const songs = [
  {
    title: "Star boy",
    artist: "The Weeknd",
    img: "https://i.scdn.co/image/ab67616d00001e02a048415db06a5b6fa7ec4e1a",
    duration: 230,
  },
  {
    title: "Shape of You",
    artist: "Ed Sheeran",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA20Aleqxn_MsyK1Ov66D0p6tEMuxd93x29g&s",
    duration: 254,
  },
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    img: "https://i.scdn.co/image/ab67616d00001e028863bc11d2aa12b54f5aeb36",
    duration: 195,
  },
  {
    title: "Midnight Rain",
    artist: "Taylor Swift",
    img: "https://i1.sndcdn.com/artworks-5g5F8juYAFi7-0-t500x500.jpg",
    duration: 180,
  },
];

function updeteNowPlaying() {
  const song = songs[songCurrentIndex];
  nowPlayingImg.src = song.img;
  nowPlayingArtist.textContent = song.artist;
  nowPlayingTitle.textContent = song.title;

  currentSeconds = 0;
  clearInterval(interval);
  isPlaying = false;
  totalTime.textContent = formatTime(song.duration);
  currentTime.textContent = "0:00";
  progressBar.value = 0;
  progressBar.style.setProperty("--progress", `0%`);
}

btnNext.addEventListener("click", () => {
  songCurrentIndex = (songCurrentIndex + 1) % songs.length;
  updeteNowPlaying();
});

btnPrev.addEventListener("click", () => {
  songCurrentIndex = (songCurrentIndex - 1 + songs.length) % songs.length;
  updeteNowPlaying();
});

updeteNowPlaying();

// album card click
albumCard.forEach((card, index) => {
  card.addEventListener("click", (e) => {
    e.preventDefault();
    songCurrentIndex = index;
    if (!e.target.classList.contains("albumCard")) {
      playIcon.classList.add("hidden");
      pauseIcon.classList.remove("hidden");
    }
    updeteNowPlaying();
    startProgress();
  });
});

// song row click
const rowSongs = [
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    img: "https://i.scdn.co/image/ab67616d00001e028863bc11d2aa12b54f5aeb36",
    duration: 195,
  },
  {
    title: "Shape of You",
    artist: "Ed Sheeran",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA20Aleqxn_MsyK1Ov66D0p6tEMuxd93x29g&s",
    duration: 254,
  },
  {
    title: "As It Was",
    artist: "Harry Styles",
    img: "https://i.scdn.co/image/ab67616d00001e02b46f74097655d7f353caab14",
    duration: 142,
  },
  {
    title: "Levitating",
    artist: "Dua Lipa",
    img: "https://i.scdn.co/image/ab67616d00001e0249d694203245f241a1bcaa72",
    duration: 193,
  },
  {
    title: "Bad Guy",
    artist: "Billie Eilish",
    img: "https://i.scdn.co/image/ab67616d00001e02a91c10fe9472d9bd89802e5a",
    duration: 188,
  },
];

function updateNowPlayingFromRow() {
  const songRow = rowSongs[rowSongIndex];
  nowPlayingImg.src = songRow.img;
  nowPlayingArtist.textContent = songRow.artist;
  nowPlayingTitle.textContent = songRow.title;

  currentSeconds = 0;
  clearInterval(interval);
  isPlaying = false;
  totalTime.textContent = formatTime(songRow.duration);
  currentTime.textContent = "0:00";
  progressBar.value = 0;
  progressBar.style.setProperty("--progress", `0%`);
}

songRow.forEach((row, index) => {
  row.addEventListener("click", (e) => {
    e.preventDefault();
    rowSongIndex = index;
    if (!e.target.classList.contains("songRow")) {
      playIcon.classList.add("hidden");
      pauseIcon.classList.remove("hidden");
    }
    updateNowPlayingFromRow();
    startProgress();
  });
});

// like button toggle
likeBtn.addEventListener("click", () => {
  likeBtnSvg.classList.toggle("fill-red-500");
  likeBtnSvg.classList.toggle("stroke-red-500");
});

// greeting based on time
function updeteGreeting() {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) {
    greeting.innerHTML = "Good morning";
  } else if (hour >= 12 && hour < 17) {
    greeting.innerHTML = "Good afternoon";
  } else if (hour >= 17 && hour < 22) {
    greeting.innerHTML = "Good evening";
  } else {
    greeting.innerHTML = "Good night";
  }
}
updeteGreeting();

// browser history navigation
btnBack.addEventListener("click", () => {
  window.history.back();
});

btnForward.addEventListener("click", () => {
  window.history.forward();
});

// initial volume bar color
volumeBar.style.setProperty("--volume", `${volumeBar.value}%`);

// recommended section toggle
btnShowAllRecommended.addEventListener("click", () => {
  recommendedSection.classList.add("hidden");
  recommendedFullView.classList.remove("hidden");
});

btnBackRecommended.addEventListener("click", () => {
  recommendedFullView.classList.add("hidden");
  recommendedSection.classList.remove("hidden");
});
