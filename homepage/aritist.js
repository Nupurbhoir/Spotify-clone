// You can enhance this later with click handlers or dynamic loading
document.querySelectorAll('.artist-card').forEach(card => {
    card.addEventListener('click', () => {
      alert(`You clicked on ${card.querySelector('p').textContent}`);
    });
  });
  