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
const recentRow = document.querySelectorAll(".recent-row");

let progress = 0;
let currentSeconds = 0;
let songCurrentIndex = 0;
let currentSong;
let isPlaying = false;
let activePlaylist = "songs"; // "songs", "albumSongs", "recentlyPlayed"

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

// progress bar update
let interval;
function startProgress() {
  if (isPlaying) return;
  isPlaying = true;
  clearInterval(interval);

  const totalSeconds = currentSong.duration;

  interval = setInterval(() => {
    if (currentSeconds >= totalSeconds) {
      clearInterval(interval);
      isPlaying = false;

      // কোন playlist active সেটা দেখো
      const playlist =
        activePlaylist === "recentlyPlayed"
          ? recentlyPlayed
          : activePlaylist === "albumSongs"
            ? albumSongs
            : songs;
      const isLastSong = songCurrentIndex >= playlist.length - 1;

      if (isLastSong) {
        // শেষ song, stop করো
        playIcon.classList.remove("hidden");
        pauseIcon.classList.add("hidden");
        currentSeconds = 0;
        progressBar.value = 0;
        progressBar.style.setProperty("--progress", "0%");
        currentTime.textContent = "0:00";
        return;
      }

      // পরের song play করো
      songCurrentIndex += 1;
      currentSong = playlist[songCurrentIndex];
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
  const totalSeconds = currentSong.duration;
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

// song rows array
const songs = [
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    img: "https://i.scdn.co/image/ab67616d00001e028863bc11d2aa12b54f5aeb36",
    duration: 200,
  },
  {
    title: "Shape of You",
    artist: "Ed Sheeran",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA20Aleqxn_MsyK1Ov66D0p6tEMuxd93x29g&s",
    duration: 234,
  },
  {
    title: "As It Was",
    artist: "Harry Styles",
    img: "https://i.scdn.co/image/ab67616d00001e02b46f74097655d7f353caab14",
    duration: 157,
  },
  {
    title: "Levitating",
    artist: "Dua Lipa",
    img: "https://i.scdn.co/image/ab67616d00001e0249d694203245f241a1bcaa72",
    duration: 203,
  },
  {
    title: "Bad Guy",
    artist: "Billie Eilish",
    img: "https://i.scdn.co/image/ab67616d00001e02a91c10fe9472d9bd89802e5a",
    duration: 194,
  },
  {
    title: "Save Your Tears",
    artist: "The Weeknd",
    img: "https://i.scdn.co/image/ab67616d00001e028863bc11d2aa12b54f5aeb36",
    duration: 215,
  },
  {
    title: "Perfect",
    artist: "Ed Sheeran",
    img: "https://i.pinimg.com/736x/9a/22/fb/9a22fbaa1c35182063a67cae7913175c.jpg",
    duration: 263,
  },
  {
    title: "Watermelon Sugar",
    artist: "Harry Styles",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjWc3FYI5HVzyExEr7gWtOnIExSAEiZsnp0g&s",
    duration: 174,
  },
  {
    title: "Don't Start Now",
    artist: "Dua Lipa",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwRvCz5iKATx4ZjSRjtf-XrZKNTYVG_Xo5Ww&s",
    duration: 182,
  },
  {
    title: "Therefore I Am",
    artist: "Billie Eilish",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPo_vNlEeyWvFUardgm0v9KBQq-HL7tCmoiA&s",
    duration: 174,
  },
  {
    title: "Anti-Hero",
    artist: "Taylor Swift",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVqDiG2UHWAFC-887kV7CZkLLmJuH-G_fa7w&s",
    duration: 200,
  },
  {
    title: "Starboy",
    artist: "The Weeknd ft. Daft Punk",
    img: "https://i.scdn.co/image/ab67616d00001e02a048415db06a5b6fa7ec4e1a",
    duration: 230,
  },
  {
    title: "Photograph",
    artist: "Ed Sheeran",
    img: "https://i.pinimg.com/474x/e8/c5/f3/e8c5f3d96ca51e603a567edc08c979c0.jpg",
    duration: 259,
  },
  {
    title: "Physical",
    artist: "Dua Lipa",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVIULqaAXpUOIPBYER5_04WsqU3FiwUHPFdg&s",
    duration: 194,
  },
  {
    title: "Adore You",
    artist: "Harry Styles",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgQTrWIBWC9J2mNl_z0KhTXsRY5BQ73mW8tg&s",
    duration: 207,
  },
  {
    title: "Happier Than Ever",
    artist: "Billie Eilish",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQS8f13qDVlXyziuAcufCfhn-j3byS9QrsNEg&s",
    duration: 245,
  },
  {
    title: "Cruel Summer",
    artist: "Taylor Swift",
    img: "https://i1.sndcdn.com/artworks-5g5F8juYAFi7-0-t500x500.jpg",
    duration: 178,
  },
  {
    title: "Die For You",
    artist: "The Weeknd",
    img: "https://i.pinimg.com/1200x/f0/97/8e/f0978e6881b65393cff70ad3de07e547.jpg",
    duration: 260,
  },
  {
    title: "Castle on the Hill",
    artist: "Ed Sheeran",
    img: "https://i.pinimg.com/736x/4c/6d/da/4c6dda82d21d2ebaa5b253096fcba73e.jpg",
    duration: 261,
  },
  {
    title: "Break My Heart",
    artist: "Dua Lipa",
    img: "https://i.pinimg.com/736x/46/f2/8a/46f28ab142ad2ec6becc694c5e97ff23.jpg",
    duration: 221,
  },
];

// album cards array
const albumSongs = [
  {
    title: "Starboy",
    artist: "The Weeknd",
    img: "https://i.scdn.co/image/ab67616d00001e02a048415db06a5b6fa7ec4e1a",
    duration: 230,
  },
  {
    title: "Shape of You",
    artist: "Ed Sheeran",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA20Aleqxn_MsyK1Ov66D0p6tEMuxd93x29g&s",
    duration: 234,
  },
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    img: "https://i.scdn.co/image/ab67616d00001e028863bc11d2aa12b54f5aeb36",
    duration: 200,
  },
  {
    title: "Midnight Rain",
    artist: "Taylor Swift",
    img: "https://i1.sndcdn.com/artworks-5g5F8juYAFi7-0-t500x500.jpg",
    duration: 174,
  },
];

function updeteNowPlaying() {
  const song = currentSong;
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
  const playlist =
    activePlaylist === "recentlyPlayed"
      ? recentlyPlayed
      : activePlaylist === "albumSongs"
        ? albumSongs
        : songs;
  songCurrentIndex = (songCurrentIndex + 1) % playlist.length;
  currentSong = playlist[songCurrentIndex];
  updeteNowPlaying();
});

btnPrev.addEventListener("click", () => {
  const playlist =
    activePlaylist === "recentlyPlayed"
      ? recentlyPlayed
      : activePlaylist === "albumSongs"
        ? albumSongs
        : songs;
  songCurrentIndex = (songCurrentIndex - 1 + playlist.length) % playlist.length;
  currentSong = playlist[songCurrentIndex];
  updeteNowPlaying();
});

currentSong = songs[0];
updeteNowPlaying();

// album card click
albumCard.forEach((card, index) => {
  card.addEventListener("click", (e) => {
    e.preventDefault();
    activePlaylist = "albumSongs";
    songCurrentIndex = index;
    currentSong = albumSongs[index];
    playIcon.classList.add("hidden");
    pauseIcon.classList.remove("hidden");
    updeteNowPlaying();
    startProgress();
  });
});

// song row click
songRow.forEach((row, index) => {
  row.addEventListener("click", (e) => {
    e.preventDefault();
    activePlaylist = "songs";
    songCurrentIndex = index % songs.length;
    currentSong = songs[songCurrentIndex];
    playIcon.classList.add("hidden");
    pauseIcon.classList.remove("hidden");
    updeteNowPlaying();
    startProgress();
  });
});

// recently played array
const recentlyPlayed = [
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    img: "https://i.scdn.co/image/ab67616d00001e028863bc11d2aa12b54f5aeb36",
    duration: 200,
  },
  {
    title: "Shape of You",
    artist: "Ed Sheeran",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA20Aleqxn_MsyK1Ov66D0p6tEMuxd93x29g&s",
    duration: 234,
  },
  {
    title: "As It Was",
    artist: "Harry Styles",
    img: "https://i.scdn.co/image/ab67616d00001e02b46f74097655d7f353caab14",
    duration: 157,
  },
  {
    title: "Levitating",
    artist: "Dua Lipa",
    img: "https://i.scdn.co/image/ab67616d00001e0249d694203245f241a1bcaa72",
    duration: 203,
  },
  {
    title: "Bad Guy",
    artist: "Billie Eilish",
    img: "https://i.scdn.co/image/ab67616d00001e02a91c10fe9472d9bd89802e5a",
    duration: 194,
  },
];

recentRow.forEach((row, index) => {
  row.addEventListener("click", (e) => {
    e.preventDefault();
    activePlaylist = "recentlyPlayed";
    songCurrentIndex = index;
    currentSong = recentlyPlayed[index];
    playIcon.classList.add("hidden");
    pauseIcon.classList.remove("hidden");
    updeteNowPlaying();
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
