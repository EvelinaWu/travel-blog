// 共用邏輯：產生導覽列、地點卡片與地點內頁
const TAGS = { city: "城市探索", healing: "療癒身心", food: "美食體驗" };

function renderHeader() {
  document.getElementById("header").innerHTML = `
    <a class="logo" href="index.html">🧭 Enn on the way</a>
    <nav>
      <a href="index.html">首頁</a>
      <a href="city.html">城市探索</a>
      <a href="healing.html">療癒身心</a>
      <a href="food.html">美食體驗</a>
      <a href="domestic.html">國內</a>
      <a href="overseas.html">國外</a>
    </nav>`;
  document.getElementById("footer").innerHTML = "© Enn on the way — 記錄旅行軌跡";
}

function toImagePath(fileName) {
  return `images/${encodeURIComponent(fileName)}`;
}

function cardHTML(id) {
  const p = PLACES[id];
  const tags = (p.cats || []).map(c => `<span class="tag">${TAGS[c]}</span>`).join("") +
    `<span class="tag">${p.region === "domestic" ? "國內" : "國外"}</span>`;
  const hasImage = Array.isArray(p.images) && p.images.length > 0;
  const coverHTML = hasImage
    ? `<img src="${toImagePath(p.images[0])}" alt="${p.name} 旅遊照片" loading="lazy">`
    : `<div class="cover-fallback" style="background:linear-gradient(135deg,${p.color[0]},${p.color[1]})">${p.emoji}</div>`;
  return `<a class="card" href="place.html?id=${id}">
    <div class="cover">${coverHTML}</div>
    <div class="body"><h3>${p.name}</h3><p>${p.tagline}</p>${tags}</div></a>`;
}

// 分類頁 / 國內外頁
function renderList(info) {
  document.getElementById("main").innerHTML = `
    <div class="page-head"><h1>${info.emoji} ${info.title}</h1><p>${info.desc}</p></div>
    <section><a class="back" href="index.html">← 回首頁</a>
    <div class="grid">${info.places.map(cardHTML).join("")}</div></section>`;
}

// 地點內頁
function renderPlace() {
  const id = new URLSearchParams(location.search).get("id");
  const p = PLACES[id];
  const main = document.getElementById("main");
  if (!p) { main.innerHTML = `<section><a class="back" href="index.html">← 回首頁</a><h2>找不到這個地點</h2></section>`; return; }
  document.title = `${p.name} | Enn on the way`;
  const back = p.region === "domestic" ? ["domestic.html", "國內"] : ["overseas.html", "國外"];
  main.innerHTML = `
    <div class="page-head" style="background:linear-gradient(135deg,${p.color[0]},${p.color[1]})">
      <h1>${p.emoji} ${p.name}</h1><p>${p.tagline}</p></div>
    <section><a class="back" href="${back[0]}">← 回${back[1]}旅行</a>
      <article>
        <p>${p.intro}</p>
        ${renderGallery(p)}
        <h3>旅行亮點</h3><ul>${p.highlights.map(h => `<li>${h}</li>`).join("")}</ul>
        <h3>我的旅行心得</h3><p>${p.story}</p>
      </article></section>`;
}

function renderGallery(place) {
  if (!Array.isArray(place.images) || place.images.length === 0) return "";
  return `<div class="photo-grid">${place.images.map((img, idx) =>
    `<figure><img src="${toImagePath(img)}" alt="${place.name} 旅遊照片 ${idx + 1}" loading="lazy"></figure>`).join("")}</div>`;
}

function initHomeCarousel() {
  const track = document.getElementById("carouselTrack");
  const dotsWrap = document.getElementById("carouselDots");
  const prevBtn = document.getElementById("carouselPrev");
  const nextBtn = document.getElementById("carouselNext");
  if (!track || !dotsWrap || !prevBtn || !nextBtn || !Array.isArray(HOME_CAROUSEL) || HOME_CAROUSEL.length === 0) return;

  let current = 0;
  let timer = null;

  track.innerHTML = HOME_CAROUSEL.map(item => {
    const place = PLACES[item.place];
    const title = place ? place.name : "旅行地點";
    return `<a class="carousel-slide" href="place.html?id=${item.place}">
      <img src="${toImagePath(item.image)}" alt="${item.caption}" loading="lazy">
      <div class="caption"><strong>${title}</strong><span>${item.caption}</span></div>
    </a>`;
  }).join("");

  dotsWrap.innerHTML = HOME_CAROUSEL.map((_, i) =>
    `<button class="dot ${i === 0 ? "active" : ""}" data-index="${i}" aria-label="切換到第 ${i + 1} 張"></button>`).join("");

  const slides = Array.from(track.querySelectorAll(".carousel-slide"));
  const dots = Array.from(dotsWrap.querySelectorAll(".dot"));

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
  }

  function start() {
    stop();
    timer = setInterval(() => goTo(current + 1), 4500);
  }

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  prevBtn.addEventListener("click", () => {
    goTo(current - 1);
    start();
  });

  nextBtn.addEventListener("click", () => {
    goTo(current + 1);
    start();
  });

  dotsWrap.addEventListener("click", (e) => {
    const target = e.target.closest("button[data-index]");
    if (!target) return;
    goTo(Number(target.dataset.index));
    start();
  });

  track.addEventListener("mouseenter", stop);
  track.addEventListener("mouseleave", start);

  goTo(0);
  start();
}

function initTripPicker() {
  const root = document.getElementById("tripPicker");
  if (!root) return;

  const result = document.getElementById("tripResult");
  const titleEl = result ? result.querySelector(".result-title") : null;
  const copyEl = result ? result.querySelector(".result-copy") : null;
  const linkEl = document.getElementById("tripResultLink");
  const options = Array.from(root.querySelectorAll(".trip-option"));

  if (!result || !titleEl || !copyEl || !linkEl || options.length === 0) return;

  const config = {
    city: {
      href: "city.html",
      title: "城市探索模式啟動",
      cta: "前往城市探索",
      lines: [
        "今天的你適合迷路在街角，拍下每個轉彎的小驚喜。",
        "把地圖收起來，讓城市用咖啡香和巷弄故事帶路。",
        "白天逛街景，晚上看夜色，這趟是靈感補給站。"
      ]
    },
    healing: {
      href: "healing.html",
      title: "療癒身心模式啟動",
      cta: "前往療癒身心",
      lines: [
        "今天的關鍵字是慢，先把心情放進山海之間。",
        "給自己一段不趕路的時光，讓風景先說話。",
        "適合深呼吸、看雲、看海，然後重新充電。"
      ]
    },
    food: {
      href: "food.html",
      title: "美食體驗模式啟動",
      cta: "前往美食體驗",
      lines: [
        "今天就用味蕾排行程，從第一口就開始幸福。",
        "先找在地名店，再找巷弄小吃，這趟注定很滿足。",
        "把熱量交給旅行，專心收藏每一道招牌料理。"
      ]
    }
  };

  function pickLine(lines) {
    return lines[Math.floor(Math.random() * lines.length)];
  }

  function activate(type) {
    const meta = config[type];
    if (!meta) return;

    options.forEach(btn => btn.classList.toggle("active", btn.dataset.type === type));
    root.setAttribute("data-active", type);

    titleEl.textContent = meta.title;
    copyEl.textContent = pickLine(meta.lines);
    linkEl.href = meta.href;
    linkEl.textContent = meta.cta;

    result.classList.remove("pop");
    requestAnimationFrame(() => result.classList.add("pop"));
  }

  options.forEach(btn => {
    btn.addEventListener("click", () => activate(btn.dataset.type));
  });
}
