// Handle Comments with LocalStorage
const commentForm = document.getElementById("commentForm");
const commentInput = document.getElementById("commentInput");
const commentList = document.getElementById("commentList");

function loadComments() {
  const comments = JSON.parse(localStorage.getItem("podcastComments")) || [];
  commentList.innerHTML = "";
  comments.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    commentList.appendChild(li);
  });
}

commentForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = commentInput.value.trim();
  if (text) {
    const comments = JSON.parse(localStorage.getItem("podcastComments")) || [];
    comments.push(text);
    localStorage.setItem("podcastComments", JSON.stringify(comments));
    commentInput.value = "";
    loadComments();
  }
});

window.addEventListener("DOMContentLoaded", loadComments);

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
