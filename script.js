(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Theme initialization & toggle
  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  applyTheme(savedTheme);

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    if (themeToggle) {
      themeToggle.innerHTML =
        theme === "dark"
          ? '<i class="fas fa-sun"></i>'
          : '<i class="fas fa-moon"></i>';
    }
  }

  themeToggle?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  });

  // Mobile menu toggle
  menuToggle?.addEventListener("click", () => {
    navMenu?.classList.toggle("open");
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu?.classList.remove("open");
    });
  });

  // Active nav highlight on scroll
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${id}`
          );
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));

  // Contact form delivery via mailto
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = contactForm.elements.name?.value.trim() || "";
    const email = contactForm.elements.email?.value.trim() || "";
    const message = contactForm.elements.message?.value.trim() || "";

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || "Visitor"}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:dharshanrameshreddy@gmail.com?subject=${subject}&body=${body}`;

    if (formStatus) {
      formStatus.textContent = `Opening your email client to send this message to dharshanrameshreddy@gmail.com...`;
    }
    contactForm.reset();
  });

  // Project category filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const match = filter === "all" || categories.includes(filter);
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // Scroll reveal animation
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  // Copy email button
  const copyEmailBtn = document.getElementById("copy-email-btn");
  copyEmailBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("dharshanrameshreddy@gmail.com");
      copyEmailBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
      setTimeout(() => {
        copyEmailBtn.innerHTML = '<i class="fas fa-copy"></i> Copy Email';
      }, 2000);
    } catch {
      window.location.href = "mailto:dharshanrameshreddy@gmail.com";
    }
  });

  // 3D Tilt Physics for Project Cards & Avatar
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReducedMotion) {
    const tiltCards = document.querySelectorAll(".project-card");
    tiltCards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateY = ((x / rect.width) - 0.5) * 12;
        const rotateX = ((y / rect.height) - 0.5) * -12;

        card.style.setProperty("--mouse-x", `${(x / rect.width) * 100}%`);
        card.style.setProperty("--mouse-y", `${(y / rect.height) * 100}%`);
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });

    const avatarFrame = document.querySelector(".avatar-frame");
    avatarFrame?.addEventListener("mousemove", (e) => {
      const rect = avatarFrame.getBoundingClientRect();
      const rotateY = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
      const rotateX = ((e.clientY - rect.top) / rect.height - 0.5) * -18;
      avatarFrame.style.animation = "none";
      avatarFrame.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
    });

    avatarFrame?.addEventListener("mouseleave", () => {
      avatarFrame.style.transform = "";
      avatarFrame.style.animation = "float3d 5.5s ease-in-out infinite";
    });
  }

  // Three.js 3D Hero Canvas
  const canvas = document.getElementById("hero-3d-canvas");
  if (canvas && window.THREE && !prefersReducedMotion) {
    const THREE = window.THREE;
    const hero = document.getElementById("hero");
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      hero.clientWidth / hero.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 5.5;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(hero.clientWidth, hero.clientHeight);

    // Wireframe Icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(1.7, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const icosahedron = new THREE.Mesh(icoGeo, icoMat);
    icosahedron.position.set(2.1, 0.1, 0);
    scene.add(icosahedron);

    // Inner TorusKnot
    const knotGeo = new THREE.TorusKnotGeometry(0.75, 0.22, 80, 14);
    const knotMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const torusKnot = new THREE.Mesh(knotGeo, knotMat);
    torusKnot.position.set(2.1, 0.1, 0);
    scene.add(torusKnot);

    // Glowing Orbital Ring
    const ringGeo = new THREE.TorusGeometry(2.35, 0.018, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.35,
    });
    const orbitalRing = new THREE.Mesh(ringGeo, ringMat);
    orbitalRing.position.set(2.1, 0.1, 0);
    orbitalRing.rotation.x = Math.PI / 3;
    scene.add(orbitalRing);

    // 3D Particle Starfield
    const count = 240;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 14;
      positions[i + 1] = (Math.random() - 0.5) * 8;
      positions[i + 2] = (Math.random() - 0.5) * 6;
    }
    const partGeo = new THREE.BufferGeometry();
    partGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const partMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.045,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(partGeo, partMat);
    scene.add(particles);

    let targetX = 0;
    let targetY = 0;
    hero.addEventListener("mousemove", (e) => {
      const rect = hero.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.6;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.4;
    });

    window.addEventListener("resize", () => {
      if (!hero) return;
      camera.aspect = hero.clientWidth / hero.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(hero.clientWidth, hero.clientHeight);
    });

    function animate() {
      requestAnimationFrame(animate);
      const scrollFactor = Math.min(window.scrollY / 600, 1);
      icosahedron.rotation.y += 0.003;
      icosahedron.rotation.x += 0.0015;
      torusKnot.rotation.y -= 0.004;
      torusKnot.rotation.z += 0.002;
      orbitalRing.rotation.z += 0.004;
      orbitalRing.rotation.y += 0.002;
      particles.rotation.y += 0.0008;

      camera.position.z = 5.5 - scrollFactor * 1.1;
      camera.position.x += (targetX - camera.position.x) * 0.04;
      camera.position.y += (-targetY - camera.position.y) * 0.04;
      camera.lookAt(scene.position);
      renderer.render(scene, camera);
    }
    animate();
  }

  // Scroll Progress Bar
  const scrollProgress = document.getElementById("scroll-progress");
  window.addEventListener(
    "scroll",
    () => {
      if (!scrollProgress) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    },
    { passive: true }
  );

  // Hero Role Typewriter
  const typedRole = document.getElementById("typed-role");
  if (typedRole && !prefersReducedMotion) {
    const roles = [
      "Full-Stack Software Developer",
      "Next.js & TypeScript Architect",
      "Node.js & PostgreSQL Engineer",
      "AI & Cloud Systems Builder",
    ];
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    function tickTypewriter() {
      const current = roles[roleIdx];
      if (deleting) {
        charIdx--;
        typedRole.textContent = current.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tickTypewriter, 350);
          return;
        }
        setTimeout(tickTypewriter, 35);
      } else {
        charIdx++;
        typedRole.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
          setTimeout(tickTypewriter, 1900);
          return;
        }
        setTimeout(tickTypewriter, 60);
      }
    }
    setTimeout(tickTypewriter, 1800);
  }
})();
