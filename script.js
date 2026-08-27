/* ===========================================================
   SAWADA Portfolio - Interactions
   =========================================================== */

/* JS が有効なことを示すクラス（no-JS でも内容が見えるようにするため） */
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  /* ---- 現在の年 ---- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---- ヘッダーのスクロール変化 ---- */
  const header = document.getElementById("header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- モバイルメニュー ---- */
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");
  toggle.addEventListener("click", () => {
    toggle.classList.toggle("open");
    nav.classList.toggle("open");
  });
  nav.querySelectorAll(".nav-link").forEach((link) =>
    link.addEventListener("click", () => {
      toggle.classList.remove("open");
      nav.classList.remove("open");
    })
  );

  /* ---- タイピング効果 ---- */
  const typedEl = document.getElementById("typed");
  const words = [
    "Web Developer",
    "Frontend Engineer",
    "Problem Solver",
    "UI/UX Lover",
  ];
  let wIndex = 0, cIndex = 0, deleting = false;

  function typeLoop() {
    const current = words[wIndex];
    if (!deleting) {
      typedEl.textContent = current.slice(0, ++cIndex);
      if (cIndex === current.length) {
        deleting = true;
        return setTimeout(typeLoop, 1600);
      }
    } else {
      typedEl.textContent = current.slice(0, --cIndex);
      if (cIndex === 0) {
        deleting = false;
        wIndex = (wIndex + 1) % words.length;
      }
    }
    setTimeout(typeLoop, deleting ? 55 : 105);
  }
  typeLoop();

  /* ---- スクロールで要素をふわっと表示 ---- */
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
    revealObserver.observe(el);
  });

  /* ---- 数字カウントアップ ---- */
  const countObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = +el.dataset.count;
        let n = 0;
        const step = Math.max(1, Math.ceil(target / 40));
        const tick = () => {
          n = Math.min(target, n + step);
          el.textContent = n;
          if (n < target) requestAnimationFrame(tick);
          else el.textContent = target + (target >= 20 ? "+" : "");
        };
        tick();
        obs.unobserve(el);
      });
    },
    { threshold: 0.6 }
  );
  document.querySelectorAll(".stat-num").forEach((el) => countObserver.observe(el));

  /* ---- スキルバーのアニメーション ---- */
  const skillObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.style.setProperty("--w", el.dataset.level + "%");
        el.classList.add("animate");
        obs.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  document.querySelectorAll(".skill-bar").forEach((el) => skillObserver.observe(el));

  /* ---- 作品詳細モーダル ---- */
  const projects = [
    {
      title: "家計簿アプリ",
      tag: "Web App",
      thumb: "thumb-1",
      img: "./image/AccountBook.png",
      desc: "日々の支出入を簡単に登録し、内訳や推移をグラフで可視化した家計簿Webアプリ",
      features: [
        "カテゴリーごとに支出入の登録が可能",
        "ユーザーをいくつも登録可能",
        "カテゴリー登録することでカテゴリー単位での内訳を可視化",
        "月毎の推移をグラフにて可視化",
      ],
      tech: ["Java", "Spring Boot", "HTML / CSS", "GitHub"],
      repo: "https://github.com/jsawada-cyber/kakeiboApp.git",
    },
    {
      title: "BLOG Site",
      tag: "Web App",
      thumb: "thumb-2",
      img: "./image/Blog.png",
      desc: "複数のユーザー使用を想定し、画像をサムネイルとして使用できるブログサイト。",
      features: [
        "Spring Boot による画面・機能の実装",
        "レスポンシブ対応の HTML / CSS コーディング",
        "GitHub でのソース管理",
        "分かりやすい画面遷移の設計",
      ],
      tech: ["Java", "Spring Boot", "HTML / CSS", "GitHub"],
      repo: "https://github.com/jsawada-cyber/Blog.git",
    },
  ];

  const modal = document.getElementById("modal");
  const mThumb = document.getElementById("modalThumb");
  const mThumbImg = document.getElementById("modalThumbImg");
  const mTag = document.getElementById("modalTag");
  const mTitle = document.getElementById("modalTitle");
  const mDesc = document.getElementById("modalDesc");
  const mFeatures = document.getElementById("modalFeatures");
  const mTech = document.getElementById("modalTech");
  const mRepo = document.getElementById("modalRepo");

  function openModal(i) {
    const p = projects[i];
    if (!p) return;
    mThumb.className = "modal-thumb " + p.thumb;
    if (p.img) {
      mThumbImg.src = p.img;
      mThumbImg.alt = p.title + " の画面";
      mThumbImg.hidden = false;
    } else {
      mThumbImg.removeAttribute("src");
      mThumbImg.alt = "";
      mThumbImg.hidden = true;
    }
    mTag.textContent = p.tag;
    mTitle.textContent = p.title;
    mDesc.textContent = p.desc;
    mFeatures.innerHTML = p.features.map((f) => `<li>${f}</li>`).join("");
    mTech.innerHTML = p.tech.map((t) => `<span>${t}</span>`).join("");
    mRepo.href = p.repo;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".card-link[data-project]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(+btn.dataset.project));
  });
  document.getElementById("modalClose").addEventListener("click", closeModal);
  modal.querySelectorAll("[data-close]").forEach((el) =>
    el.addEventListener("click", closeModal)
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  /* ---- スクロール進捗バー ---- */
  const progress = document.getElementById("scrollProgress");
  const updateProgress = () => {
    const h = document.documentElement;
    const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
    progress.style.width = Math.min(100, scrolled * 100) + "%";
  };
  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });

  /* ---- マウス追従スポットライト ---- */
  const spotlight = document.getElementById("spotlight");
  const fine = window.matchMedia("(pointer: fine)").matches;
  if (fine) {
    window.addEventListener("pointermove", (e) => {
      spotlight.style.opacity = "1";
      spotlight.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    });
  }

  /* ---- カードの光沢（マウス位置に追従） ---- */
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
      card.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
    });
  });

  /* ---- ナビのアクティブ表示 ---- */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  const activeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((l) =>
            l.classList.toggle("active", l.getAttribute("href") === `#${id}`)
          );
        }
      });
    },
    { threshold: 0.5 }
  );
  sections.forEach((s) => activeObserver.observe(s));

  /* ---- Three.js 3Dオブジェクト（Hero） ---- */
  initThree();
});

function initThree() {
  const mount = document.getElementById("threeHero");
  if (!mount || typeof THREE === "undefined") return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let w = mount.clientWidth || 1;
  let h = mount.clientHeight || 1;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 100);
  camera.position.z = 4.2;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(w, h);
  mount.appendChild(renderer.domElement);

  const group = new THREE.Group();
  scene.add(group);

  // メインの多面体（ワイヤーフレーム）
  const geo = new THREE.IcosahedronGeometry(1.6, 1);
  const wire = new THREE.LineSegments(
    new THREE.WireframeGeometry(geo),
    new THREE.LineBasicMaterial({ color: 0xc3c7ce, transparent: true, opacity: 0.6 })
  );
  group.add(wire);

  // 内側のソリッド（うっすら）
  const solid = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.15, 0),
    new THREE.MeshBasicMaterial({ color: 0xaeb2ba, transparent: true, opacity: 0.05 })
  );
  group.add(solid);

  // 頂点に光る点
  const pts = new THREE.Points(
    geo,
    new THREE.PointsMaterial({ color: 0xffffff, size: 0.07 })
  );
  group.add(pts);

  // 周囲を漂うパーティクル
  const N = 260;
  const pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const r = 2.4 + Math.random() * 2.6;
    const t = Math.random() * Math.PI * 2;
    const p = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(p) * Math.cos(t);
    pos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
    pos[i * 3 + 2] = r * Math.cos(p);
  }
  const field = new THREE.BufferGeometry();
  field.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const stars = new THREE.Points(
    field,
    new THREE.PointsMaterial({ color: 0xa7abb4, size: 0.035, transparent: true, opacity: 0.7 })
  );
  scene.add(stars);

  // マウスで少し傾く
  let tx = 0, ty = 0;
  if (window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 0.8;
      ty = (e.clientY / window.innerHeight - 0.5) * 0.8;
    });
  }

  function resize() {
    w = mount.clientWidth || 1;
    h = mount.clientHeight || 1;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  window.addEventListener("resize", resize);

  let t = 0;
  function animate() {
    requestAnimationFrame(animate);
    t += 0.005;
    const speed = reduce ? 0 : 1;
    group.rotation.y += 0.0035 * speed;
    group.rotation.x += 0.0015 * speed;
    stars.rotation.y -= 0.0008 * speed;
    // マウスへ滑らかに追従
    group.rotation.y += (tx - group.rotation.y * 0.0) * 0;
    group.position.x += (tx * 0.6 - group.position.x) * 0.05;
    group.position.y += (-ty * 0.6 - group.position.y) * 0.05;
    solid.scale.setScalar(1 + Math.sin(t) * 0.04);
    renderer.render(scene, camera);
  }
  animate();
}