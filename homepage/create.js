const createBtn = document.getElementById('createBtn');
const popup = document.getElementById('popup');

createBtn.addEventListener('click', () => {
  popup.style.display = popup.style.display === 'block' ? 'none' : 'block';
});

// Close popup on outside click
document.addEventListener('click', (e) => {
  if (!popup.contains(e.target) && !createBtn.contains(e.target)) {
    popup.style.display = 'none';
  }
});
