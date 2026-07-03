(() => {
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touchDevice = window.matchMedia("(pointer: coarse)").matches;
  const ease = 0.16;

  const setOpenStatus = () => {
    const status = document.getElementById("openStatus");
    if (!status) return;
    status.textContent = "Открыто сейчас";
    status.dataset.open = "true";
  };

  const reveal = () => {
    const items = document.querySelectorAll("[data-reveal], .reveal-mask, .portrait-wrap");
    if (!items.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });

    items.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index * 34, 260)}ms`;
      observer.observe(item);
    });
  };

  const rhythm = () => {
    const image = document.getElementById("rhythmImage");
    const time = document.getElementById("rhythmTime");
    const desc = document.getElementById("rhythmDesc");
    const items = document.querySelectorAll(".rhythm-item");
    if (!image || !time || !desc || !items.length) return;

    const activate = (item) => {
      if (item.classList.contains("is-active")) return;
      items.forEach((button) => {
        const active = button === item;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-selected", active ? "true" : "false");
      });
      image.classList.add("switching");
      window.setTimeout(() => {
        image.src = item.dataset.image;
        image.alt = item.querySelector("strong")?.textContent || "Сценарий Degirmen";
        time.textContent = item.dataset.time || "";
        desc.textContent = item.dataset.text || "";
        image.classList.remove("switching");
      }, 150);
    };

    items.forEach((item) => {
      item.addEventListener("click", () => activate(item));
      item.addEventListener("focus", () => activate(item));
      item.addEventListener("mouseenter", () => {
        if (finePointer && !reduceMotion) activate(item);
      });
    });
  };

  const whatsappForm = () => {
    const form = document.querySelector(".booking-form");
    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const parts = [
        "Здравствуйте! Хочу забронировать стол в Degirmen, Кокшетау.",
        `Имя: ${data.get("name") || "-"}`,
        `Телефон: ${data.get("phone") || "-"}`,
        `Дата: ${data.get("date") || "-"}`,
        `Время: ${data.get("time") || "-"}`,
        `Гостей: ${data.get("guests") || "-"}`,
        `Комментарий: ${data.get("comment") || "-"}`
      ];
      const text = encodeURIComponent(parts.join("\n"));
      window.open(`https://wa.me/77470738341?text=${text}`, "_blank", "noopener");
    });
  };

  const magneticButtons = () => {
    if (!finePointer || reduceMotion) return;
    document.querySelectorAll(".magnetic").forEach((item) => {
      item.addEventListener("mousemove", (event) => {
        const rect = item.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        item.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
      });
      item.addEventListener("mouseleave", () => {
        item.style.transform = "";
      });
    });
  };

  const customCursor = () => {
    if (!finePointer || touchDevice || reduceMotion) return;
    const cursor = document.querySelector(".cursor");
    const dot = document.querySelector(".cursor-dot");
    if (!cursor || !dot) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let cursorX = targetX;
    let cursorY = targetY;

    document.addEventListener("mousemove", (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      cursor.style.opacity = "1";
      dot.style.opacity = "1";
      dot.style.transform = `translate(${targetX - 3}px, ${targetY - 3}px)`;
    }, { passive: true });

    document.querySelectorAll("a, button, input, textarea").forEach((item) => {
      item.addEventListener("mouseenter", () => cursor.classList.add("is-active"));
      item.addEventListener("mouseleave", () => cursor.classList.remove("is-active"));
    });

    const render = () => {
      cursorX += (targetX - cursorX) * ease;
      cursorY += (targetY - cursorY) * ease;
      cursor.style.transform = `translate(${cursorX - cursor.offsetWidth / 2}px, ${cursorY - cursor.offsetHeight / 2}px)`;
      requestAnimationFrame(render);
    };
    render();
  };

  const menuPreview = () => {
    if (!finePointer || touchDevice || reduceMotion) return;
    const preview = document.querySelector(".preview-float");
    const previewImg = preview?.querySelector("img");
    const rows = document.querySelectorAll(".menu-row");
    if (!preview || !previewImg || !rows.length) return;

    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let active = false;

    rows.forEach((row) => {
      row.addEventListener("mouseenter", () => {
        previewImg.src = row.dataset.preview;
        preview.classList.add("is-visible");
        active = true;
      });
      row.addEventListener("mouseleave", () => {
        preview.classList.remove("is-visible");
        active = false;
      });
      row.addEventListener("mousemove", (event) => {
        tx = Math.min(event.clientX + 110, window.innerWidth - 130);
        ty = Math.max(event.clientY - 10, 150);
      }, { passive: true });
    });

    const move = () => {
      if (active) {
        x += (tx - x) * 0.14;
        y += (ty - y) * 0.14;
        preview.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(-2deg)`;
      }
      requestAnimationFrame(move);
    };
    move();
  };

  const parallax = () => {
    if (!finePointer || reduceMotion) return;
    const heroImage = document.querySelector(".hero-media img");
    if (!heroImage) return;
    let ticking = false;

    const update = () => {
      const offset = Math.min(window.scrollY * 0.055, 46);
      heroImage.style.transform = `scale(1.07) translateY(${offset}px)`;
      ticking = false;
    };

    window.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
  };

  const progress = () => {
    const bar = document.querySelector(".progress");
    if (!bar) return;
    let ticking = false;

    const update = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      bar.style.transform = `scaleX(${Math.min(window.scrollY / max, 1)})`;
      ticking = false;
    };

    window.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    update();
  };

  const resizeGuard = () => {
    let resizeFrame = 0;
    window.addEventListener("resize", () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--vw", `${window.innerWidth}px`);
      });
    }, { passive: true });
  };

  setOpenStatus();
  reveal();
  rhythm();
  whatsappForm();
  magneticButtons();
  customCursor();
  menuPreview();
  parallax();
  progress();
  resizeGuard();
})();
