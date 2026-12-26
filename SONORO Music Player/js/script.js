
const songs = [
  { songName: "Tere Liye", artist: "Atif Aslam", filePath: "songs/1.mp3", coverPath: "images/img1.png" },
  { songName: "Aadat", artist: "Atif Aslam", filePath: "songs/2.mp3", coverPath: "images/img2.jpg" },
  { songName: "Blinding Lights", artist: "The Weeknd", filePath: "songs/3.mp3", coverPath: "images/img3.jpg" },
  { songName: "Dhun", artist: "Arijit Singh", filePath: "songs/4.mp3", coverPath: "images/img4.jpg" },
  { songName: "Die For You", artist: "The Weeknd", filePath: "songs/5.mp3", coverPath: "images/img5.jpg" },
  { songName: "Dekhte Dekhte", artist: "Atif Aslam", filePath: "songs/6.mp3", coverPath: "images/img6.jpg" },
  { songName: "Starboy", artist: "The Weeknd", filePath: "songs/7.mp3", coverPath: "images/img7.jpg" },
  { songName: "Save Your Tears", artist: "The Weeknd", filePath: "songs/8.mp3", coverPath: "images/img8.webp" },
  { songName: "Timeless", artist: "The Weeknd", filePath: "songs/9.mp3", coverPath: "images/img9.png" },
  { songName: "Tu Hain Toh Main Hoon", artist: "Arijit Singh", filePath: "songs/10.mp3", coverPath: "images/img10.jpg" },
  { songName: "Ve Kamleya", artist: "Arijit Singh", filePath: "songs/11.mp3", coverPath: "images/img11.jpg" },
  { songName: "Tum Hi Ho", artist: "Arijit Singh", filePath: "songs/12.mp3", coverPath: "images/img12.jpg" },
  { songName: "Jeena Jeena", artist: "Atif Aslam", filePath: "songs/13.mp3", coverPath: "images/img13.jpg" },
  { songName: "Dil Diyan Gallan", artist: "Atif Aslam", filePath: "songs/14.mp3", coverPath: "images/img14.jpg" }
];

// Add lyrics only if you have permission to publish them.
const lyrics = {};

const $ = id => document.getElementById(id);
const audio = $("audioPlayer");
const songContainer = $("songListContainer");
const recentContainer = $("recentContainer");
const searchButton = $("searchButton");
const searchContainer = $("searchContainer");
const searchInput = $("searchInput");
const closeSearch = $("closeSearch");
const songsHeading = $("songsHeading");
const noResults = $("noResults");
const showAllButton = $("showAllButton");
const playButton = $("playButton");
const nextButton = $("nextButton");
const previousButton = $("previousButton");
const progressBar = $("myProgressBar");
const currentSongImage = $("currentSongImage");
const currentSongName = $("currentSongName");
const currentArtistName = $("currentArtistName");
const nowPlayingOverlay = $("nowPlayingOverlay");
const signupPopup = $("signupPopup");

let currentSong = 0;
let selectedArtist = "All";
let recentSongs = [];

function getLoggedInUser() {
  try {
    return JSON.parse(localStorage.getItem("loggedInUser"));
  } catch (_) {
    return null;
  }
}

function isUserLoggedIn() {
  return !!getLoggedInUser();
}

function showSignupPopup(index) {
  $("popupSongImage").src = songs[index].coverPath;
  signupPopup.classList.add("show");
  signupPopup.setAttribute("aria-hidden", "false");
}

function hideSignupPopup() {
  signupPopup.classList.remove("show");
  signupPopup.setAttribute("aria-hidden", "true");
}

$("closePopup").addEventListener("click", hideSignupPopup);
$("closePopupBottom").addEventListener("click", hideSignupPopup);

signupPopup.addEventListener("click", event => {
  if (event.target === signupPopup) hideSignupPopup();
});

function createSongList() {
  songContainer.innerHTML = "";

  songs.forEach((song, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "songlist";
    card.dataset.index = index;

    card.innerHTML = `
      <img src="${song.coverPath}" alt="">
      <span class="song-title">${song.songName}</span>
      <span class="songListPlay"><i class="fa fa-play-circle"></i></span>
    `;

    card.addEventListener("click", () => playSong(index));
    songContainer.appendChild(card);
  });
}

function updateSongInfo() {
  const song = songs[currentSong];

  currentSongName.textContent = song.songName;
  currentArtistName.textContent = song.artist;
  currentSongImage.src = song.coverPath;
  currentSongImage.alt = song.songName + " album cover";

  $("largeSongImage").src = song.coverPath;
  $("largeSongImage").alt = song.songName + " album artwork";
  $("largeSongName").textContent = song.songName;
  $("largeArtistName").textContent = song.artist;

  $("lyricsContent").textContent =
    lyrics[currentSong] ||
    "Lyrics are not available for this song yet. Add lyrics you have permission to use in the lyrics object in script.js.";
}

function updatePlayButton() {
  playButton.querySelector("i").className = audio.paused
    ? "fa fa-play-circle"
    : "fa fa-pause-circle";

  playButton.setAttribute("aria-label", audio.paused ? "Play" : "Pause");
  updateSongList();
}

function updateSongList() {
  document.querySelectorAll(".songlist").forEach((card, index) => {
    card.classList.toggle("active", index === currentSong);

    const icon = card.querySelector("i");

    if (icon) {
      icon.className =
        index === currentSong && !audio.paused
          ? "fa fa-pause-circle"
          : "fa fa-play-circle";
    }
  });
}

function addToRecent(index) {
  recentSongs = [
    index,
    ...recentSongs.filter(item => item !== index)
  ].slice(0, 8);

  recentContainer.innerHTML = "";

  recentSongs.forEach(songIndex => {
    const song = songs[songIndex];
    const card = document.createElement("button");

    card.type = "button";
    card.className = "recent-card";

    card.innerHTML = `
      <img src="${song.coverPath}" alt="">
      <h3>${song.songName}</h3>
      <p>${song.artist}</p>
    `;

    card.addEventListener("click", () => playSong(songIndex));
    recentContainer.appendChild(card);
  });
}

function playSong(index) {
  if (!Number.isInteger(index) || index < 0 || index >= songs.length) return;

  if (!isUserLoggedIn()) {
    audio.pause();
    showSignupPopup(index);
    return;
  }

  hideSignupPopup();
  currentSong = index;
  audio.src = songs[index].filePath;
  audio.load();

  progressBar.value = 0;
  $("currentTime").textContent = "0:00";
  $("totalDuration").textContent = "0:00";

  updateSongInfo();
  updateSongList();

  audio.play().catch(error => {
    console.error("Audio playback error:", error);
    alert("Could not play " + songs[index].filePath +
      ". Check that the MP3 file exists in your songs folder.");
  });
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  return Math.floor(seconds / 60) + ":" +
    String(Math.floor(seconds % 60)).padStart(2, "0");
}

function filterSongs() {
  const query = searchInput.value.toLowerCase().trim();
  let visible = 0;

  document.querySelectorAll(".songlist").forEach((card, index) => {
    const song = songs[index];

    const matchesArtist =
      selectedArtist === "All" || song.artist === selectedArtist;

    const matchesSearch =
      song.songName.toLowerCase().includes(query) ||
      song.artist.toLowerCase().includes(query);

    const show = matchesArtist && matchesSearch;

    card.classList.toggle("hide", !show);
    if (show) visible++;
  });

  songsHeading.textContent =
    selectedArtist === "All" ? "Songs" : selectedArtist + " Songs";

  noResults.classList.toggle("show", visible === 0);
  showAllButton.hidden = selectedArtist === "All";
}

function openFullPlayer() {
  if (!isUserLoggedIn()) {
    showSignupPopup(currentSong);
    return;
  }

  updateSongInfo();
  nowPlayingOverlay.classList.add("show");
  nowPlayingOverlay.setAttribute("aria-hidden", "false");
}

function closeFullPlayer() {
  nowPlayingOverlay.classList.remove("show");
  nowPlayingOverlay.setAttribute("aria-hidden", "true");
}

createSongList();
filterSongs();
updateSongInfo();
updatePlayButton();

document.querySelectorAll(".artist-card").forEach(card => {
  card.addEventListener("click", () => {
    selectedArtist = card.dataset.artist;
    searchInput.value = "";
    filterSongs();

    document.querySelector(".trending-songs").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});

showAllButton.addEventListener("click", () => {
  selectedArtist = "All";
  searchInput.value = "";
  filterSongs();
});

searchButton.addEventListener("click", event => {
  event.preventDefault();
  searchContainer.classList.toggle("show");

  if (searchContainer.classList.contains("show")) {
    searchInput.focus();
  }
});

searchInput.addEventListener("input", filterSongs);

closeSearch.addEventListener("click", () => {
  searchContainer.classList.remove("show");
  searchInput.value = "";
  selectedArtist = "All";
  filterSongs();
});

playButton.addEventListener("click", () => {
  if (!isUserLoggedIn()) {
    showSignupPopup(currentSong);
    return;
  }

  if (!audio.src) {
    playSong(currentSong);
  } else if (audio.paused) {
    audio.play().catch(error => console.error(error));
  } else {
    audio.pause();
  }
});

nextButton.addEventListener("click", () => {
  playSong((currentSong + 1) % songs.length);
});

previousButton.addEventListener("click", () => {
  playSong((currentSong - 1 + songs.length) % songs.length);
});

audio.addEventListener("play", () => {
  updatePlayButton();
  addToRecent(currentSong);
  updateSongInfo();
});

audio.addEventListener("pause", updatePlayButton);

audio.addEventListener("ended", () => {
  playSong((currentSong + 1) % songs.length);
});

audio.addEventListener("loadedmetadata", () => {
  $("totalDuration").textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;

  progressBar.value = (audio.currentTime / audio.duration) * 100;
  $("currentTime").textContent = formatTime(audio.currentTime);
  $("totalDuration").textContent = formatTime(audio.duration);
});

progressBar.addEventListener("input", () => {
  if (audio.duration) {
    audio.currentTime = (Number(progressBar.value) / 100) * audio.duration;
  }
});

$("openNowPlaying").addEventListener("click", openFullPlayer);
currentSongImage.addEventListener("click", openFullPlayer);
$("closeNowPlaying").addEventListener("click", closeFullPlayer);

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    hideSignupPopup();
    closeFullPlayer();
  }
});



// OPEN HOME SEARCH WHEN COMING FROM ABOUT

const homeSearchParams = new URLSearchParams(window.location.search);

if (homeSearchParams.get("openSearch") === "1") {

    const homeSearchContainer = document.getElementById("searchContainer");
    const homeSearchInput = document.getElementById("searchInput");

    if (homeSearchContainer && homeSearchInput) {
        homeSearchContainer.classList.add("show");

        setTimeout(() => {
            homeSearchInput.focus();
        }, 200);
    }

    window.history.replaceState(
        {},
        document.title,
        window.location.pathname
    );
}

