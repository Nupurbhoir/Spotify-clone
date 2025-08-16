// Redirect to login page if not logged in
if (!localStorage.getItem("loggedIn")) {
    window.location.href = "login.html";
  }
  
  // Mood mode color theming
  const moodColors = {
    happy: "#f5d020",
    sad: "#4b6584",
    chill: "#55efc4",
    study: "#74b9ff",
    party: "#fd79a8",
    default: "#121212"
  };
  
  const moodSelector = document.getElementById("moodSelector");
  if (moodSelector) {
    moodSelector.addEventListener("change", function () {
      const selectedMood = this.value;
      document.body.style.backgroundColor =
        moodColors[selectedMood] || moodColors.default;
    });
  }
  
  // Search in sidebar library
  const searchInput = document.querySelector(".search-input");
  const libraryItems = document.querySelectorAll(".library-list li");
  
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.toLowerCase();
      libraryItems.forEach((item) => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? "block" : "none";
      });
    });
  }
  
  document.addEventListener("DOMContentLoaded", () => {
    const categoryButtons = document.querySelectorAll(".categories button");
    const cards = document.querySelectorAll(".top-cards .card");
    const audio = document.getElementById("audioPlayer");
    const playPauseIcon = document.getElementById("playPauseIcon");
    const playBtns = document.querySelectorAll("#playBtn");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
  
    let isPlaying = false;
    let currentSrc = "";
  
    // Category toggle
    categoryButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        categoryButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
  
        const filter = btn.textContent.toLowerCase();
        cards.forEach((card) => {
          const type = card.dataset.type;
          card.style.display = filter === "all" || type === filter ? "flex" : "none";
        });
      });
    });
  
    // Play/pause toggle for main control
    function togglePlay() {
      if (!audio) return;
  
      if (isPlaying) {
        audio.pause();
        playPauseIcon.src = "play.png";
        playPauseIcon.alt = "Play";
      } else {
        audio.play();
        playPauseIcon.src = "pause.png";
        playPauseIcon.alt = "Pause";
      }
  
      isPlaying = !isPlaying;
    }
  
    playBtns.forEach((btn) => {
      btn.addEventListener("click", togglePlay);
    });
  
    // Handle card click to play audio
    cards.forEach(card => {
      card.addEventListener("click", () => {
        const audioSrc = card.getAttribute("data-audio");
        if (!audioSrc) return;
  
        if (audio.src !== audioSrc) {
          audio.src = audioSrc;
          audio.play();
          playPauseIcon.src = "assets/pause.svg";
          playPauseIcon.alt = "Pause";
          isPlaying = true;
          currentSrc = audioSrc;
        } else {
          togglePlay();
        }
      });
    });
  
    // On audio end
    if (audio) {
      audio.addEventListener("ended", () => {
        playPauseIcon.src = "assets/play.svg";
        playPauseIcon.alt = "Play";
        isPlaying = false;
      });
    }
  
    // Prev / Next (demo)
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        alert("Previous track");
      });
    }
  
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        alert("Next track");
      });
    }
  });
  document.querySelector('.sidebar-toggle').addEventListener('click', () => {
    document.querySelector('.sidebar').classList.toggle('visible');
  });
  const audio = document.getElementById("audioPlayer");
const playBtn = document.getElementById("playBtn");
const playPauseIcon = document.getElementById("playPauseIcon");
const progressBar = document.querySelector(".progress-bar input");

// Example song info
const defaultTrack = {
  title: "Ye Tune Kya Kiya",
  artist: "Pritam, Javed Bashir",
  src: "tere.mp3",
  cover: "yeah.jpg"
};

function loadTrack(track) {
  audio.src = track.src;
  document.querySelector(".track-info img").src = track.cover;
  document.querySelector(".track-info strong").textContent = track.title;
  document.querySelector(".track-info small").textContent = track.artist;
  playPauseIcon.src = "pause.png";
  audio.play();
}

playBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    playPauseIcon.src = "pause.png";
  } else {
    audio.pause();
    playPauseIcon.src = "play.png";
  }
});

audio.addEventListener("timeupdate", () => {
  progressBar.value = audio.currentTime;
  progressBar.max = audio.duration;
});

progressBar.addEventListener("input", () => {
  audio.currentTime = progressBar.value;
});

window.addEventListener("DOMContentLoaded", () => {
  loadTrack(defaultTrack);
});
const volumeSlider = document.getElementById("volumeSlider");

volumeSlider.addEventListener("input", () => {
  audio.volume = volumeSlider.value;
});

///---------///
const isPremium = false; // change this later for premium users

function playMusicWithAd() {
  if (!isPremium) {
    const ad = new Audio("ads/audio/ad1.mp3"); // Your ad audio file
    ad.play();

    ad.onended = () => {
      const song = new Audio("music/song1.mp3"); // Your actual song
      song.play();
    };
  } else {
    const song = new Audio("music/song1.mp3");
    song.play();
  }
}
<button onclick="playWithAd()">▶ Play Jhol</button>
function toggleAdBanner() {
  const ad = document.getElementById("adBanner");
  if (ad.style.display === "none") {
    ad.style.display = "flex";
  } else {
    ad.style.display = "none";
  }
}
function closeAd() {
  document.getElementById("adBanner").style.display = "none";
  document.querySelector(".toggle-ad-btn").style.display = "block";
}

function showAd() {
  document.getElementById("adBanner").style.display = "flex";
  document.querySelector(".toggle-ad-btn").style.display = "none";
}

// Optional: Automatically hide toggle button initially
window.addEventListener("DOMContentLoaded", () => {
  document.querySelector(".toggle-ad-btn").style.display = "none";
});
// 
function closeAd() {
  document.getElementById('spotifyAd').style.display = 'none';
}
