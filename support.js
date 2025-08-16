function submitQuery() {
    const query = document.getElementById('queryText').value.trim();
  
    if (query === "") {
      alert("Please type your query before submitting.");
      return;
    }
  
    // Backend integration point (placeholder)
    console.log("User submitted:", query);
  
    alert("Thanks! Your query has been submitted.");
    document.getElementById('queryText').value = "";
  }
  
  function toggleNavbar() {
    const nav = document.getElementById('navLinks');
    nav.classList.toggle('open');
  }
  
  function toggleTheme() {
    document.body.classList.toggle('light');
  }
  
  // FAQ Toggle
  document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
      const answer = button.nextElementSibling;
      answer.style.display = answer.style.display === "block" ? "none" : "block";
    });
  });
  // Mouse movement wave shift
  document.addEventListener("mousemove", function (e) {
    const waves = document.querySelectorAll(".wave");
    const moveX = (e.clientX / window.innerWidth) * 50;

    waves.forEach((wave, i) => {
      const offset = (i + 1) * 15;
      wave.style.transform = `translateX(${moveX - offset}px)`;
    });
  });

  // Optional scroll parallax effect
  window.addEventListener("scroll", function () {
    const waves = document.querySelectorAll(".wave");
    const scrollY = window.scrollY;

    waves.forEach((wave, i) => {
      const speed = (i + 1) * 0.3;
      wave.style.transform = `translateY(${scrollY * speed}px)`;
    });
  });