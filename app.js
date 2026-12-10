/* ===== EDIT ME: all personal details and project data live here ===== */
const CONFIG = {
  email: "your-email@example.com",
  linkedin: "https://www.linkedin.com/in/your-profile",
  github: "https://github.com/RUPESH1774",
  resumePath: "Assets/Rupeshsharma_Resume%20.pdf",
  formEndpoint: "" /* e.g. a Formspree URL. Leave empty until configured. */,
};
const SKILLS = {
  Frontend: [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React.js",
    "Next.js",
    "Tailwind CSS",
    "Bootstrap",
    "React Hooks",
    "React Router DOM",
  ],
  Backend: [
    "Node.js",
    "Express.js",
    "Python",
    "Django",
    "FastAPI",
    "REST APIs",
    "JWT auth",
  ],
  Databases: ["MongoDB", "MySQL", "SQL"],
  Tools: ["Git", "GitHub", "AWS S3", "Redis"],
};
/* status: "dev" | "live" | "tbd". Set live/github URLs when you have them. */
const PROJECTS = [
  {
    title: "Travel Booking Platform",
    status: "dev",
    desc: "Multi-role MERN platform. Customers explore and book trips, vendors publish and manage travel packages, and admins manage users and resolve issues. JWT auth with role-based access.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Multer"],
    github: "",
    live: "",
  },
  {
    title: "Bus Booking Platform",
    status: "dev",
    desc: "Multi-role MERN platform. Customers explore and book bus tickets, vendors publish and manage bus trips, and admins manage users and resolve issues. JWT auth with role-based access.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    github: "",
    live: "",
  },
  {
    title: "E-commerce Platform",
    status: "dev",
    desc: "Multi-role MERN platform. Customers explore and buy products, vendors publish and manage products, and admins manage users and resolve issues. JWT auth with role-based access.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    github: "",
    live: "https://shopping77.netlify.app/",
  },

  {
    title: "Voting Eligibility Checker",
    status: "tbd",
    desc: "Checking Your Voting Eligibility based on your age and citizenship.",
    tech: ["HTML/CSS", "JavaScript"],
    github: "",
    live: "https://rupesh1774.github.io/Voting/",
  },
  {
    title: "Todo List App",
    status: "live",
    desc: "A simple todo list application with add, edit, and delete functionality.",
    tech: ["React.js", "JavaScript"],
    github: "",
    live: "https://77-todo-list.netlify.app/",
  },
  {
    title: "School Management System",
    status: "dev",
    desc: "Role-based school administration app for Admin, Principal, Teacher, Parent and Student users.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "",
    live: "",
  },
  {
    title: "Math_solver",
    status: "live",
    desc: "A simple math solver app that can solve basic math problems.",
    tech: ["Html", "Css", "JavaScript"],
    github: "https://github.com/RUPESH1774/Math_solver",
    live: "https://rupesh1774.github.io/Math_solver/",
  }
];

const CLIENT_PROJECTS = [
  {
    title: "The Donut Company",
    status: "live",
    desc: "A simple e-commerce website for a donut company, built with React and Tailwind CSS.",
    tech: ["React.js", "Tailwind CSS"],
    github: "",
    live: "https://thedonutcompany.in/"
  },
  {
    title: "Kolthe Patil Real-Estate",
    status: "live",
    desc: "A real estate website for Kolthe Patil Real-Estate, built with React and Tailwind CSS.",
    tech: ["React.js", "Tailwind CSS"],
    github: "",
    live: "https://kpliferepublic.com/"
  },
  {
    title: "STARplify Casting & Influencer Platform",
    status: "tbd",
    desc: "Full stack casting and influencer platform with REST APIs, authentication and media handling.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "AWS S3",
      "JWT",
      "Redis",
    ],
    github: "",
    live: "",
  },
  {
    title: "Portfolio Website for a Client",
    status: "live",
    desc: "A portfolio website for a client, built with HTML/CSS and JavaScript.",
    tech: ["HTML/CSS", "JavaScript"],
    github: "",
    live: "https://kashish-patil.netlify.app//"
  },
];
const CERTIFICATES = [
  {
    title: "Full Stack Development /<br/> Web Development Training",
    issuer: "IT Education Center, Pune",
    date: "Sep 2024 – Mar 2025",
    status: "Completed",
    desc: "Completed intensive full stack training covering frontend interfaces, REST API architecture, JWT authentication, and database operations.",
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "JWT"],
    file: "./Assets/Rupesh Sharma.jpg" /* Add certificate PDF or image path here, e.g. "Assets/FullStack_Certificate.pdf" */,
  },

];
/* ===================================================================== */
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
$("#yr").textContent = new Date().getFullYear();
$$("[data-gh]").forEach((a) => (a.href = CONFIG.github));
$$("[data-li]").forEach((a) => (a.href = CONFIG.linkedin));
$$("[data-resume]").forEach((a) => (a.href = CONFIG.resumePath));
$$("[data-resume-view], [data-resume-external]").forEach((a) => (a.href = CONFIG.resumePath));
$$("[data-resume-frame]").forEach((frame) => {
  frame.src = `${CONFIG.resumePath}#page=1&view=Fit&toolbar=0&navpanes=0&scrollbar=0`;
});
$$("[data-mail]").forEach((a) => {
  a.href = "mailto:" + CONFIG.email;
  a.textContent = CONFIG.email;
});
$("#skillGrid").innerHTML = Object.entries(SKILLS)
  .map(
    ([k, v]) =>
      `<div class="card"><h3>${k}</h3><div class="chips">${v.map((x) => `<span class="chip">${x}</span>`).join("")}</div></div>`,
  )
  .join("");
const LBL = {
  dev: "In development",
  live: "Deployed",
  tbd: "Status to be added",
};
const renderProjects = (projects, animateOnSwap = false) => {
  const grid = $("#projGrid");
  grid.innerHTML = projects.map(
    (p) => `<article class="card proj"><div class="art">${p.tech[0]} / ${p.tech[1] || "Web"}
    </div>
<span class="st ${p.status}">${LBL[p.status]}</span>
<h3>${p.title}</h3>
<p>${p.desc}</p>
<div class="chips" style="margin:0">
${p.tech.map((t) => `<span class="chip">${t}</span>`).join("")}
</div>
<div class="row">
<a class="btn sm" ${p.github ? `href="${p.github}" rel="noopener"` : `aria-disabled="true" tabindex="-1"`}>GitHub</a>
<a class="btn sm" ${p.live ? `href="${p.live}" rel="noopener"` : `aria-disabled="true" tabindex="-1"`}>${p.live ? "Live Demo" : "Demo not available"}</a>
</div>
</article>`,
  ).join("");

  if (animateOnSwap) {
    animateGridChildren(grid, { y: 32, scale: 0.96, stagger: 0.08, duration: 0.55 });
  }
};
renderProjects(PROJECTS);

$$("[data-project-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    const isClient = button.dataset.projectFilter === "client";
    $$("[data-project-filter]").forEach((filter) => {
      const isActive = filter === button;
      filter.classList.toggle("pri", isActive);
      filter.setAttribute("aria-pressed", isActive);
    });
    renderProjects(isClient ? CLIENT_PROJECTS : PROJECTS, true);
  });
});

const certGrid = $("#certGrid");
if (certGrid) {
  certGrid.innerHTML = CERTIFICATES.map(
    (c) => `<article class="card cert-card">
      <div class="cert-top">
        <div class="cert-badge" aria-hidden="true"><i data-lucide="award"></i></div>
        <span class="st live">${c.status}</span>
      </div>
      <div>
        <h3>${c.title}</h3>
        <div class="cert-meta">
          <span><i data-lucide="building-2"></i>${c.issuer}</span>
          <span><i data-lucide="calendar"></i>${c.date}</span>
        </div>
      </div>
      <p>${c.desc}</p>
      <div class="chips" style="margin:0">${c.skills.map((s) => `<span class="chip">${s}</span>`).join("")}</div>
      ${
        c.file
          ? `<div class="cert-actions"><a class="btn sm pri" href="${c.file}" target="_blank" rel="noopener noreferrer"><i data-lucide="external-link"></i><span>View Certificate</span></a></div>`
          : ""
      }
    </article>`,
  ).join("");
}

/* mobile nav */
const mb = $("#menu"),
  ls = $("#links");
mb.onclick = () => {
  const o = ls.classList.toggle("open");
  mb.setAttribute("aria-expanded", o);
};
$$("#links a").forEach((a) =>
  a.addEventListener("click", () => {
    ls.classList.remove("open");
    mb.setAttribute("aria-expanded", false);
  }),
);
/* active section indicator */
const nl = $$("a.nl"),
  io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          nl.forEach((a) =>
            a.classList.toggle(
              "on",
              a.getAttribute("href") === "#" + e.target.id,
            ),
          );
        }
      }),
    { rootMargin: "-45% 0px -50% 0px" },
  );
$$("main section").forEach((s) => io.observe(s));
/* hero terminal */
const lines = [
  ["c", "// developer.config"],
  ["", "const <b class='k'>dev</b> = {"],
  ["", "  name: <b class='s'>\"Rupesh Sharma\"</b>,"],
  ["", "  role: <b class='s'>\"Full Stack Developer\"</b>,"],
  ["", "  location: <b class='s'>\"Pune, India\"</b>,"],
  [
    "",
    "  stack: [<b class='s'>\"React\"</b>, <b class='s'>\"Node.js\"</b>, <b class='s'>\"Express\"</b>, <b class='s'>\"MongoDB\"</b>],",
  ],
  ["", "  education: <b class='s'>\"B.E. Computer Engineering\"</b>,"],
  ["", "  openToWork: <b class='k'>true</b>"],
  ["", "};"],
];
const t = $("#term"),
  html = (l) =>
    l.map(([c, x]) => (c ? `<span class="c">${x}</span>` : x)).join("\n");
if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
  t.innerHTML = html(lines);
} else {
  let i = 0,
    j = 0,
    done = [];
  const tick = () => {
    const [c, x] = lines[i],
      plain = x.replace(/<[^>]+>/g, "");
    /* reveal whole tagged line in steps to avoid breaking markup */
    j += 3;
    const frac = Math.min(1, j / plain.length);
    const cur = frac >= 1 ? x : plain.slice(0, j);
    t.innerHTML =
      html([...done, [c, frac >= 1 ? x : cur.replace(/</g, "&lt;")]]) +
      '<span class="caret"></span>';
    if (frac >= 1) {
      done.push([c, x]);
      i++;
      j = 0;
      if (i >= lines.length) {
        t.innerHTML = html(done) + '\n<span class="caret"></span>';
        return;
      }
    }
    setTimeout(tick, frac >= 1 ? 140 : 22);
  };
  tick();
}
/* contact form */
const f = $("#cf"),
  st = $("#status");
f.addEventListener("submit", async (e) => {
  e.preventDefault();
  st.className = "";
  let ok = true;
  const msgs = {
    name: "Enter your name.",
    email: "Enter a valid email address.",
    subject: "Enter a subject.",
    message: "Write a message of at least 10 characters.",
  };
  $$("input,textarea", f).forEach((el) => {
    const v = el.value.trim();
    let bad =
      !v ||
      (el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) ||
      (el.name === "message" && v.length < 10);
    el.setAttribute("aria-invalid", bad);
    el.nextElementSibling.textContent = bad ? msgs[el.name] : "";
    if (bad) ok = false;
  });
  if (!ok) {
    st.className = "bad";
    st.textContent = "Fix the highlighted fields and send again.";
    return;
  }
  if (!CONFIG.formEndpoint) {
    st.className = "bad";
    st.textContent =
      "Your message was not sent. The form isn't connected to an email service yet. Email me directly at " +
      CONFIG.email +
      ".";
    return;
  }
  try {
    const r = await fetch(CONFIG.formEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(Object.fromEntries(new FormData(f))),
    });
    if (!r.ok) throw 0;
    st.className = "ok";
    st.textContent = "Message sent. I'll reply soon.";
    f.reset();
  } catch {
    st.className = "bad";
    st.textContent =
      "Message not sent. Check your connection and try again, or email " +
      CONFIG.email +
      ".";
  }
});

/* ===== Scroll progress bar, header state & reveal animations ===== */
const prefersReducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const progressEl = $("#scrollProgress");
const headerEl = $("header");

let scrollTicking = false;
const updateScrollUI = () => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (progressEl && docHeight > 0) {
    const progress = Math.min(1, Math.max(0, scrollTop / docHeight));
    progressEl.style.transform = `scaleX(${progress})`;
  }
  if (headerEl) {
    headerEl.classList.toggle("scrolled", scrollTop > 24);
  }
  scrollTicking = false;
};

window.addEventListener(
  "scroll",
  () => {
    if (!scrollTicking) {
      requestAnimationFrame(updateScrollUI);
      scrollTicking = true;
    }
  },
  { passive: true },
);
updateScrollUI();

function animateGridChildren(container, opts = {}) {
  if (!container || prefersReducedMotion) return;
  const { y = 28, scale = 0.96, stagger = 0.08, duration = 0.55 } = opts;
  const items = [...container.children];
  items.forEach((el, idx) => {
    el.setAttribute("data-reveal", "");
    el.style.setProperty("--reveal-x", "0px");
    el.style.setProperty("--reveal-y", `${y}px`);
    el.style.setProperty("--reveal-scale", String(scale));
    el.style.setProperty("--reveal-dur", `${duration}s`);
    el.style.setProperty("--reveal-delay", `${idx * stagger}s`);
    el.classList.remove("is-visible");
  });
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      items.forEach((el) => el.classList.add("is-visible"));
    });
  });
}

if (!prefersReducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
  );

  const registerReveal = (selector, opts = {}) => {
    const {
      x = 0,
      y = 28,
      scale = 1,
      duration = 0.65,
      delay = 0,
      stagger = 0,
    } = opts;

    $$(selector).forEach((el, idx) => {
      el.setAttribute("data-reveal", "");
      el.style.setProperty("--reveal-x", `${x}px`);
      el.style.setProperty("--reveal-y", `${y}px`);
      el.style.setProperty("--reveal-scale", String(scale));
      el.style.setProperty("--reveal-dur", `${duration}s`);
      el.style.setProperty("--reveal-delay", `${delay + idx * stagger}s`);
      revealObserver.observe(el);
    });
  };

  registerReveal("main section h2", { y: 24, duration: 0.6 });
  registerReveal("#animatedPara", { x: -28, y: 0, duration: 0.7 });
  registerReveal("#animatedParas", { x: 28, y: 0, duration: 0.7, delay: 0.08 });
  registerReveal("#about .fact", { y: 24, scale: 0.96, stagger: 0.08, duration: 0.55 });
  registerReveal("#skillGrid .card", { y: 30, scale: 0.96, stagger: 0.09, duration: 0.55 });
  registerReveal("#experience .tl", { x: -28, y: 0, stagger: 0.1, duration: 0.65 });
  registerReveal("#projGrid .proj", { y: 34, scale: 0.96, stagger: 0.09, duration: 0.6 });
  registerReveal("#certGrid .cert-card", { y: 30, scale: 0.96, stagger: 0.1, duration: 0.6 });
  registerReveal("#resume .card", { y: 28, stagger: 0.1, duration: 0.6 });
  registerReveal("#contact .contact-info", { x: -28, y: 0, duration: 0.65 });
  registerReveal("#contact form", { x: 28, y: 0, duration: 0.65, delay: 0.08 });
  registerReveal("footer .wrap", { y: 18, duration: 0.5 });
}

/* ===== Resume modal preview ===== */
const resumeModal = $("#resumeModal");
const resumeModalFrame = $("[data-resume-modal-frame]");
const viewResumeBtn = $("#viewResumeBtn");
const closeResumeBtn = $("#closeResumeBtn");

if (resumeModal && viewResumeBtn) {
  const openResumeModal = (e) => {
    e.preventDefault();
    if (resumeModalFrame && !resumeModalFrame.getAttribute("src")) {
      resumeModalFrame.src = CONFIG.resumePath;
    }
    resumeModal.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => resumeModal.classList.add("open"));
    closeResumeBtn?.focus();
  };

  const closeResumeModal = () => {
    resumeModal.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(() => {
      if (!resumeModal.classList.contains("open")) {
        resumeModal.hidden = true;
      }
    }, 250);
    viewResumeBtn.focus();
  };

  viewResumeBtn.addEventListener("click", openResumeModal);
  $("#resumePreviewTrigger")?.addEventListener("click", openResumeModal);
  closeResumeBtn?.addEventListener("click", closeResumeModal);
  $$("[data-close-resume]").forEach((el) =>
    el.addEventListener("click", closeResumeModal),
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !resumeModal.hidden) {
      closeResumeModal();
    }
  });
}
