const audio = document.getElementById('audio');
const playBtn = document.getElementById('play-btn');
const playIcon = document.getElementById('play-icon');
const seekBar = document.getElementById('seek-bar');
const title = document.getElementById('track-title');
const artist = document.getElementById('track-artist');
const cover = document.getElementById('track-cover');

let isPlaying = false;

function loadSong(titleText, artistText, file, imageSrc) {
  audio.src = file;
  title.textContent = titleText;
  artist.textContent = artistText;
  cover.src = imageSrc;
  audio.play();
  isPlaying = true;
  playIcon.src = 'pause.png'; // update to pause icon
}

playBtn.addEventListener('click', () => {
  if (isPlaying) {
    audio.pause();
    playIcon.src = 'play.png';
  } else {
    audio.play();
    playIcon.src = 'pause.png';
  }
  isPlaying = !isPlaying;
});

audio.addEventListener('timeupdate', () => {
  seekBar.value = (audio.currentTime / audio.duration) * 100 || 0;
});

seekBar.addEventListener('input', () => {
  audio.currentTime = (seekBar.value / 100) * audio.duration;
});
// Handle Podcast Audio Playback using data-src with toggle logic
const previewButtons = document.querySelectorAll(".play-btn");
const audioPlayer = document.getElementById("audioPlayer");
let currentlyPlayingBtn = null;

previewButtons.forEach(button => {
  button.addEventListener("click", () => {
    const src = button.getAttribute("data-src");

    // If the same button is clicked and audio is playing, pause it
    if (currentlyPlayingBtn === button && !audioPlayer.paused) {
      audioPlayer.pause();
      audioPlayer.currentTime = 0;
      button.textContent = "▶ Preview episode";
      currentlyPlayingBtn = null;
      return;
    }

    // Reset previous button (if any)
    if (currentlyPlayingBtn && currentlyPlayingBtn !== button) {
      currentlyPlayingBtn.textContent = "▶ Preview episode";
    }

    // Update and play new audio
    audioPlayer.src = src;
    audioPlayer.load();
    audioPlayer.play()
      .then(() => {
        previewButtons.forEach(btn => btn.textContent = "▶ Preview episode"); // Reset all
        button.textContent = "⏸ Stop episode";
        currentlyPlayingBtn = button;
      })
      .catch(err => {
        console.error("Audio failed to play:", err);
        alert("Audio failed to play. Check browser or file permissions.");
      });
  });
});
