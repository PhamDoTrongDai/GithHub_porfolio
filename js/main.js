(() => {
  const grid = document.getElementById("projects-grid");
  const modal = document.getElementById("project-modal");
  const modalIndex = document.getElementById("modal-index");
  const modalBadge = document.getElementById("modal-badge");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalFeatures = document.getElementById("modal-features");
  const modalStack = document.getElementById("modal-stack");
  const modalRepo = document.getElementById("modal-repo-link");
  const modalClose = document.getElementById("modal-close");
  const emailEl = document.getElementById("contact-email");
  const toast = document.getElementById("toast");
  const typewriterEl = document.getElementById("typewriter-text");

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove("hidden");
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => toast.classList.add("hidden"), 2200);
  }

  // Typewriter
  const roles = ["Fresher Full-stack Web", "Node.js & MongoDB Builder", "Intern Web Dev"];
  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function tickTypewriter() {
    if (!typewriterEl) return;
    const current = roles[roleIdx];
    if (!deleting) {
      charIdx += 1;
      typewriterEl.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        window.setTimeout(tickTypewriter, 1300);
        return;
      }
    } else {
      charIdx -= 1;
      typewriterEl.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
      }
    }
    window.setTimeout(tickTypewriter, deleting ? 55 : 95);
  }
  tickTypewriter();

  // Scroll reveal
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => observer.observe(el));

  // Render projects + modal
  const projects = window.PORTFOLIO_PROJECTS || [];
  if (grid) {
    grid.innerHTML = projects
      .map(
        (p) => `
          <article data-project-index="${p.index}" class="glass-card cursor-pointer rounded-2xl p-6 hover:border-cyan-400/50 hover:-translate-y-1 transition space-y-3">
            <div class="flex items-center gap-2">
              <span class="text-xs font-mono text-cyan-300">${p.index}</span>
              <span class="px-2 py-0.5 text-[11px] rounded-full bg-white/5 border border-white/10 text-slate-300">${p.badge}</span>
            </div>
            <h3 class="text-xl font-semibold text-white">${p.title}</h3>
            <p class="text-sm text-slate-300 leading-relaxed">${p.summary}</p>
          </article>
        `
      )
      .join("");

    grid.addEventListener("click", (event) => {
      const card = event.target.closest("[data-project-index]");
      if (!card) return;
      const p = projects.find((item) => item.index === card.dataset.projectIndex);
      if (!p || !modal) return;

      modalIndex.textContent = p.index;
      if (modalBadge) modalBadge.textContent = p.badge || "Project";
      modalTitle.textContent = p.title;
      modalDesc.textContent = p.description;
      if (modalFeatures) {
        modalFeatures.innerHTML = (p.features || [])
          .map((f) => `<li class="flex items-start gap-2"><span class="text-emerald-400">✓</span><span>${f}</span></li>`)
          .join("");
      }
      modalStack.innerHTML = (p.stack || [])
        .map((tag) => `<span class="px-2.5 py-1 text-xs rounded-lg bg-white/5 border border-white/10 text-slate-200">${tag}</span>`)
        .join("");
      if (modalRepo) modalRepo.href = p.repoUrl || "#";

      modal.classList.remove("hidden");
      modal.classList.add("flex");
      window.requestAnimationFrame(() => modal.classList.add("is-open"));
    });
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    window.setTimeout(() => {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    }, 200);
  }

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // Network canvas
  const canvas = document.getElementById("bg-network");
  const ctx = canvas?.getContext("2d");
  if (canvas && ctx) {
    const nodes = Array.from({ length: 34 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00045,
      vy: (Math.random() - 0.5) * 0.00045
    }));

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    function draw() {
      if (!document.documentElement.classList.contains("lamp-is-off")) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const color = getComputedStyle(document.documentElement).getPropertyValue("--lamp-color").trim() || "#38bdf8";

        for (let i = 0; i < nodes.length; i += 1) {
          const a = nodes[i];
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > 1) a.vx *= -1;
          if (a.y < 0 || a.y > 1) a.vy *= -1;

          const ax = a.x * canvas.width;
          const ay = a.y * canvas.height;
          ctx.fillStyle = color;
          ctx.globalAlpha = 0.45;
          ctx.beginPath();
          ctx.arc(ax, ay, 1.8, 0, Math.PI * 2);
          ctx.fill();

          for (let j = i + 1; j < nodes.length; j += 1) {
            const b = nodes[j];
            const bx = b.x * canvas.width;
            const by = b.y * canvas.height;
            const dist = Math.hypot(ax - bx, ay - by);
            if (dist < 145) {
              ctx.strokeStyle = color;
              ctx.globalAlpha = (1 - dist / 145) * 0.18;
              ctx.beginPath();
              ctx.moveTo(ax, ay);
              ctx.lineTo(bx, by);
              ctx.stroke();
            }
          }
        }
        ctx.globalAlpha = 1;
      }
      window.requestAnimationFrame(draw);
    }
    draw();
  }
  // 1. Thanh tiến độ cuộn
  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress";
  document.body.appendChild(progressBar);

  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    progressBar.style.width = `${pct}%`;
  }, { passive: true });

  // 2. Spotlight theo chuột toàn trang
  const spotlight = document.createElement("div");
  spotlight.className = "cursor-spotlight";
  document.body.appendChild(spotlight);

  window.addEventListener("pointermove", (e) => {
    document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
    document.documentElement.style.setProperty("--my", `${e.clientY}px`);
  }, { passive: true });

  // 3. Glow viền + nghiêng 3D nhẹ cho các thẻ .glass-card
  document.querySelectorAll(".glass-card").forEach((card) => {
    if (card.closest("#project-modal")) return;

    card.addEventListener("pointermove", (e) => {
      if (document.documentElement.classList.contains("lamp-is-off")) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y / rect.height) - 0.5) * -5;
      const ry = ((x / rect.width) - 0.5) * 5;

      card.style.setProperty("--cx", `${x}px`);
      card.style.setProperty("--cy", `${y}px`);
      card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });

  // 4. Stagger reveal mượt hơn cho các thẻ kỹ năng / dự án
  document.querySelectorAll("#skills .glass-card, #projects-grid article").forEach((el, idx) => {
    el.style.transitionDelay = `${idx * 70}ms`;
  });
  // Liên kết email cá nhân
  const contactEmail = document.getElementById("contact-email")?.textContent?.trim();
  const gmailBtn = document.querySelector('#contact a.is-mail');
  if (contactEmail && gmailBtn) {
    gmailBtn.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}`;
  }
})();