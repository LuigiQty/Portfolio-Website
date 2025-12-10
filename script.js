// ==========================
// EXISTING PROGRESS BAR CODE
// ==========================
const observerOptions = {
  threshold: 0.5,
  rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const progressBar = entry.target.querySelector('.progress-bar');
      const width = entry.target.getAttribute('data-width');
      setTimeout(() => {
        progressBar.style.width = width + '%';
      }, 200);
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.skill-card').forEach(card => {
  observer.observe(card);
  card.addEventListener('click', () => {
    card.classList.toggle('expanded');
  });
});


// ==========================
// SMOOTH SCROLL NAVIGATION
// ==========================
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 60,
        behavior: 'smooth'
      });
    }
  });
});


// ==========================
// GSAP + ScrollTrigger SETUP
// ==========================
gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: "power2.out", duration: 1.2 });

// HOME SECTION (cinematic zoom-out background only)
gsap.to("#home", {
  scale: 0.9,
  opacity: 1, // keep background visible
  scrollTrigger: {
    trigger: "#home",
    start: "top top",
    end: "bottom top",
    scrub: 1
  }
});

// Text animation — independent and stays readable
gsap.from("#home .hero-content", {
  scale: 1.2,
  opacity: 0,
  y: 80,
  scrollTrigger: {
    trigger: "#home",
    start: "top 80%",
    end: "bottom 60%",
    scrub: 1
  }
});

// ABOUT SECTION (clip-path reveal + fade)
gsap.from("#about", {
  clipPath: "circle(0% at 50% 50%)",
  opacity: 0,
  scrollTrigger: {
    trigger: "#about",
    start: "top 80%",
    end: "top 40%",
    scrub: 1
  }
});
gsap.to("#about", {
  clipPath: "circle(150% at 50% 50%)",
  opacity: 1,
  scrollTrigger: {
    trigger: "#about",
    start: "top 80%",
    end: "top 30%",
    scrub: 1
  }
});

// SKILLS SECTION (cinematic parallax zoom)
gsap.from("#skills", {
  backgroundPosition: "50% 120%",
  opacity: 0,
  scrollTrigger: {
    trigger: "#skills",
    start: "top 90%",
    end: "bottom 60%",
    scrub: 1
  }
});
gsap.to("#skills", {
  backgroundPosition: "50% 50%",
  opacity: 1,
  scrollTrigger: {
    trigger: "#skills",
    start: "top 80%",
    end: "bottom 30%",
    scrub: 1
  }
});

// CONTACT SECTION (fade-in upward)
gsap.from("#contact", {
  y: 100,
  opacity: 0,
  scrollTrigger: {
    trigger: "#contact",
    start: "top 90%",
    end: "top 70%",
    scrub: 1
  }
});
// ==========================
// TYPING + ERASING LOOP EFFECT
// ==========================
document.addEventListener("DOMContentLoaded", () => {
  const nameElement = document.getElementById("typed-name");
  const text = "Luigi Anlocotan";
  let i = 0;
  let isDeleting = false;

  function typeEffect() {
    // Typing
    if (!isDeleting && i < text.length) {
      const span = document.createElement("span");
      span.textContent = text.charAt(i);
      span.style.color = "#7aec7aff";
      nameElement.appendChild(span);
      i++;
      setTimeout(typeEffect, 150);

    // Pause before delete
    } else if (!isDeleting && i === text.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);

    // Erasing
    } else if (isDeleting && i > 0) {
      nameElement.removeChild(nameElement.lastChild);
      i--;
      setTimeout(typeEffect, 100);

    // Restart
    } else {
      isDeleting = false;
      setTimeout(typeEffect, 500);
    }
  }

  typeEffect();
});


// ==========================
// PROFESSIONAL HERO IMAGE ANIMATION
// ==========================
// Glow & Rotate In Animation
window.addEventListener("load", () => {
  gsap.from(".profile-image", {
    scale: 0.7,
    rotationY: 45,
    opacity: 0,
    boxShadow: "0 0 60px rgba(173, 255, 47, 0.5)",
    duration: 1.8,
    ease: "expo.out"
  });

  // Subtle float after
  gsap.to(".profile-image", {
    y: -10,
    duration: 3,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    delay: 2
  });
});

// ==========================
// SKILL CARD SIMPLE ANIMATION
// ==========================
document.addEventListener("DOMContentLoaded", () => {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    console.error("GSAP or ScrollTrigger not found!");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const cards = gsap.utils.toArray(".skill-card");
  console.log(`[skills] Found ${cards.length} skill-card(s)`);

  if (cards.length === 0) return;

  // Initial hidden state
  gsap.set(cards, {
    opacity: 0,
    y: 80,
    rotationY: 90,
    transformOrigin: "center center",
  });

  // Animate each card as it scrolls into view
  cards.forEach((card, i) => {
    gsap.to(card, {
      scrollTrigger: {
        trigger: card,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      opacity: 1,
      y: 0,
      rotationY: 0,
      duration: 1.2,
      ease: "back.out(1.7)",
      delay: i * 0.2,
    });
  });
});

gsap.registerPlugin(ScrollTrigger);

gsap.from(".skill-card", {
  scrollTrigger: {
    trigger: ".skills-grid",
    start: "top 80%",
  },
  opacity: 0,
  y: 50,
  duration: 0.8,
  stagger: 0.2,
  ease: "power3.out"
});



 const sliderTrack = document.getElementById('sliderTrack');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const dotsContainer = document.getElementById('dotsContainer');
        
        let currentIndex = 0;
        const totalSlides = 3;

        // Create dots
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }

        const dots = document.querySelectorAll('.dot');

        function updateSlider() {
            sliderTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });
        }

        function goToSlide(index) {
            currentIndex = index;
            updateSlider();
        }

        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
            updateSlider();
        });

        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % totalSlides;
            updateSlider();
        });

        // Auto-play (optional)
        setInterval(() => {
            currentIndex = (currentIndex + 1) % totalSlides;
            updateSlider();
        }, 5000);



        const starField = document.getElementById("star-field");
const profileImg = document.querySelector(".profile-image");

// Function to generate stars
function burstStars() {
  starField.style.opacity = 1; // fade in star layer

  for (let i = 0; i < 350; i++) {
    const star = document.createElement("div");
    star.classList.add("star");

    // random position
    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";

    // random size
    const s = Math.random() * 3 + 1;
    star.style.width = s + "px";
    star.style.height = s + "px";

    // add to page
    starField.appendChild(star);

    // remove after animation
    setTimeout(() => star.remove(), 3000);
  }

  // fade out after 1.5s
  setTimeout(() => {
    starField.style.opacity = 3;
  }, 1500);
}

// Trigger on clicking the picture
profileImg.addEventListener("click", burstStars);







document.getElementById("contact-form").addEventListener("submit", async function(e) {
    e.preventDefault(); // prevent default form submit

    const feedback = document.getElementById("contact-feedback");
    feedback.style.color = "orange";
    feedback.textContent = "Sending...";

    const formData = new FormData(this);

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        if (result.success) {
            feedback.style.color = "green";
            feedback.textContent = "Message sent successfully!";
            this.reset();
        } else {
            feedback.style.color = "red";
            feedback.textContent = "Failed to send message.";
        }
    } catch (err) {
        feedback.style.color = "red";
        feedback.textContent = "Error sending message.";
        console.error(err);
    }
});
