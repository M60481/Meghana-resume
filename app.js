// Make nav bar glow on scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 30) {
    nav.style.background = "rgba(0,0,0,0.7)";
    nav.style.boxShadow = "0 0 15px #00ffcc";
  } else {
    nav.style.background = "rgba(255,255,255,0.1)";
    nav.style.boxShadow = "none";
  }
});
