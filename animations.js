(function () {
  const toRad = (deg) => (deg * Math.PI) / 180;

  function initHeroMotion() {
    const floaters = [...document.querySelectorAll('[data-motion="float"]')];
    const orbiters = [...document.querySelectorAll('[data-motion="orbit"]')];
    const state = { tick: 0 };

    function animate(time) {
      state.tick = time * 0.06;
      orbiters.forEach((orbiter, index) => {
        const radius = Number(orbiter.dataset.radius) || 120;
        const speed = Number(orbiter.dataset.speed) || 0.5;
        const angle = (state.tick * speed + index * 45) % 360;
        const x = Math.cos(toRad(angle)) * radius;
        const y = Math.sin(toRad(angle)) * radius;
        orbiter.style.transform = `translate(${x}px, ${y}px)`;
        orbiter.style.opacity = "0.22";
      });

      floaters.forEach((node) => {
        const delay = Number(node.style.getPropertyValue("--delay")) || 0;
        const offset = Math.sin((time / 1000 + delay) * 2) * 12;
        const rotate = Math.cos((time / 1100 + delay) * 1.2) * 6;
        node.style.transform = `translateY(${offset}px) rotate(${rotate}deg)`;
      });

      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }

  function initScrollReveal() {
    const revealNodes = [...document.querySelectorAll(".reveal")];
    if (!revealNodes.length || !("IntersectionObserver" in window)) {
      revealNodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    revealNodes.forEach((node) => io.observe(node));
  }

  function initParallax() {
    const hero = document.querySelector(".hero-visual");
    if (!hero) return;

    window.addEventListener("scroll", () => {
      const scrollY = window.scrollY;
      hero.style.transform = `translateY(${scrollY * 0.04}px)`;
    });
  }

  window.AppAnimations = {
    initHeroMotion,
    initScrollReveal,
    initParallax,
  };
})();

