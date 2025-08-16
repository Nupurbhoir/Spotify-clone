const genres = {
    pop: [
      "Top 50 Global",
      "Pop Rising",
      "Today's Top Hits",
      "Pop Mix India"
    ],
    bollywood: [
      "Bollywood Butter",
      "Desi Hits",
      "Hot Hindi",
      "Bollywood Chill"
    ],
    indie: [
      "Indie India",
      "Fresh Finds",
      "Indie Chill",
      "Indie Pop Playlist"
    ]
  };
  
  function switchTab(genre) {
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => tab.classList.remove('active'));
  
    const currentTab = Array.from(tabs).find(tab =>
      tab.textContent.toLowerCase() === genre
    );
    if (currentTab) currentTab.classList.add('active');
  
    const container = document.getElementById('genre-content');
    container.innerHTML = '';
  
    genres[genre].forEach(title => {
      const card = document.createElement('div');
      card.className = 'feature-card';
      card.innerHTML = `<h3>${title}</h3><p>Enjoy the latest ${genre} vibes</p>`;
      container.appendChild(card);
    });
  }
  
  // Set default genre
  switchTab('pop');
// Genre tabs already present above
// Add below genre tab code:

document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const answer = btn.nextElementSibling;
      answer.style.display = answer.style.display === 'block' ? 'none' : 'block';
    });
  });
// script.js
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
      button.classList.toggle('active');
      const answer = button.nextElementSibling;
      answer.style.display = answer.style.display === 'block' ? 'none' : 'block';
    });
  });
      