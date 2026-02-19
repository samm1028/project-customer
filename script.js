
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); 
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.about-text, .service, .portfolio-item').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  let idx = 0;
  const testi = document.querySelectorAll('.testimonial');
  setInterval(() => {
    testi[idx].classList.remove('active');
    idx = (idx + 1) % testi.length;
    testi[idx].classList.add('active');
  }, 4000);