const panels = document.querySelectorAll(".panel");
const wrapper = document.querySelector(".wrapper");
const pillars = document.querySelectorAll(".pillar");

let index = 0;
let locked = false;

/* =======================
   INTRO CINEMATIC
======================= */
gsap.from("#intro img", {
  scale: 0.5,
  opacity: 0,
  duration: 1.5,
  ease: "power4.out"
});

gsap.to("#intro", {
  opacity: 0,
  delay: 2.2,
  duration: 1,
  onComplete: () => {
    document.getElementById("intro").style.display = "none";
    playPanelAnimation(panels[0]);
  }
});

/* =======================
   PANEL ANIMATION
======================= */
function playPanelAnimation(panel) {
  const items = panel.querySelectorAll(
    "img, h1, h2, h3, p, span, .pillar"
  );

  gsap.set(items, { opacity: 0, y: 60 });

  const tl = gsap.timeline({
    defaults: { duration: 0.8, ease: "power3.out" }
  });

  if (panel.classList.contains("hero")) {
    tl.fromTo(items,
      { scale: 0.9, y: 80 },
      { scale: 1, y: 0, opacity: 1, stagger: 0.18 }
    );
  }
  else if (panel.querySelector(".pillars")) {
    tl.fromTo(items,
      { scale: 0.85, y: 40 },
      { scale: 1, y: 0, opacity: 1, stagger: 0.2 }
    );
  }
  else if (panel.classList.contains("dark")) {
    tl.fromTo(items,
      { x: -80 },
      { x: 0, opacity: 1, stagger: 0.15 }
    );
  }
  else {
    tl.fromTo(items,
      { y: 60 },
      { y: 0, opacity: 1, stagger: 0.15 }
    );
  }
}

/* =======================
   NAVIGASI PANEL
======================= */
function goToPanel(i) {
  if (i < 0 || i >= panels.length || locked) return;

  locked = true;
  index = i;

  wrapper.scrollTo({
    top: panels[i].offsetTop,
    behavior: "smooth"
  });

  setTimeout(() => {
    playPanelAnimation(panels[i]);
    locked = false;
  }, 900);
}

/* =======================
   SCROLL 1x = 1 PANEL
======================= */
window.addEventListener("wheel", e => {
  if (locked) return;
  e.preventDefault();
  e.deltaY > 0 ? goToPanel(index + 1) : goToPanel(index - 1);
}, { passive: false });

/* =======================
   ARROW NAVIGATION
======================= */
window.addEventListener("keydown", e => {
  if (locked) return;
  if (e.key === "ArrowDown") goToPanel(index + 1);
  if (e.key === "ArrowUp") goToPanel(index - 1);
});

/* =======================
   PILLAR ANIMATION (HOVER + PRESS)
======================= */
pillars.forEach(pillar => {

  // anticipation (cursor masuk)
  pillar.addEventListener("mouseenter", () => {
    gsap.to(pillar, {
      scale: 1.04,
      y: -6,
      duration: 0.25,
      ease: "power2.out",
      boxShadow: "0 28px 60px rgba(0,0,0,0.75)"
    });
  });

  // balik normal
  pillar.addEventListener("mouseleave", () => {
    gsap.to(pillar, {
      scale: 1,
      y: 0,
      duration: 0.3,
      ease: "power3.out",
      boxShadow: "0 18px 36px rgba(0,0,0,0.55)"
    });
  });

  // press (mouse ditekan)
  pillar.addEventListener("mousedown", () => {
    gsap.to(pillar, {
      scale: 0.96,
      y: 2,
      duration: 0.12,
      ease: "power1.in"
    });
  });

  // release (mouse dilepas)
  pillar.addEventListener("mouseup", () => {
    gsap.to(pillar, {
      scale: 1.04,
      y: -6,
      duration: 0.18,
      ease: "power2.out"
    });
  });

  // klik → pindah panel
  pillar.addEventListener("click", () => {
    goToPanel(parseInt(pillar.dataset.target));
  });

});

/* =======================
   INIT
======================= */
setTimeout(() => {
  goToPanel(0);
}, 2600);
