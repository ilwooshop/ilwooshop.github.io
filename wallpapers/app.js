/* ============================================================
   AURA 월페이퍼 — app.js
   ▼▼▼ 결제 링크만 아래 한 줄 교체하면 구매 버튼이 바로 열립니다 ▼▼▼
   예) 스마트스토어: "https://smartstore.naver.com/..."
       Gumroad      : "https://xxxx.gumroad.com/l/aura-fengshui"
   비워 두면 "결제 오픈 준비 중" 안내창이 뜹니다.
   ============================================================ */
const PURCHASE_URL = "";

const CONTACT_HANDLE = "@ilwooshop";
const CONTACT_URL = "https://www.instagram.com/ilwooshop";

const WALLPAPERS = [
  {
    id: "golden-mountain-lake",
    name: "황금빛 산맥과 고요한 호수",
    meaning: "배산임수 · 재물이 쌓이고 머무는 기운",
    tag: "무료",
    free: true,
    img: "img/golden-mountain-lake.jpg",
    thumb: "img/golden-mountain-lake-thumb.jpg",
    downloadName: "AURA_01_황금빛산맥_고요한호수.jpg"
  },
  {
    id: "golden-sunflower",
    name: "모던 골드 해바라기",
    meaning: "현관·폰 배경 대표 재물운 상징",
    tag: "무료",
    free: true,
    img: "img/golden-sunflower.jpg",
    thumb: "img/golden-sunflower-thumb.jpg",
    downloadName: "AURA_02_모던골드해바라기.jpg"
  },
  {
    id: "midnight-koi-lotus",
    name: "달빛 아래 금잉어와 연꽃",
    meaning: "승진·재물·행운 · 유영하는 황금 잉어 2마리",
    tag: "풀팩 수록",
    free: false,
    img: "img/midnight-koi-lotus.jpg",
    thumb: "img/midnight-koi-lotus-thumb.jpg",
    downloadName: "AURA_03_달빛금잉어_연꽃.jpg"
  },
  {
    id: "titanium-gold-aura",
    name: "티타늄 골드 리퀴드 아우라",
    meaning: "다크 티타늄 + 샴페인 골드 실크 웨이브",
    tag: "풀팩 수록",
    free: false,
    img: "img/titanium-gold-aura.jpg",
    thumb: "img/titanium-gold-aura-thumb.jpg",
    downloadName: "AURA_04_티타늄골드아우라.jpg"
  }
];

/* ---------- DOM ---------- */
const $ = (s) => document.querySelector(s);
const freeGrid = $("#freeGrid");
const paidGrid = $("#paidGrid");
const previewModal = $("#previewModal");
const previewImg = $("#previewImg");
const previewName = $("#previewName");
const previewTag = $("#previewTag");
const previewAction = $("#previewAction");
const previewHint = $("#previewHint");
const lockUI = $("#lockUI");
const lockToggle = $("#lockToggle");
const noticeModal = $("#noticeModal");
const toastEl = $("#toast");

let current = null;
let toastTimer = null;

/* ---------- icons ---------- */
const ICON_EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>';
const ICON_DL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 11l5 5 5-5"/><path d="M4 21h16"/></svg>';
const ICON_LOCK = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>';

/* ---------- render cards ---------- */
function cardHTML(w) {
  return `
  <div class="wp-card-wrap">
    <article class="wp-card" data-id="${w.id}" role="button" tabindex="0" aria-label="${w.name} 잠금화면 미리보기">
      <div class="thumb-wrap">
        <img src="${w.thumb}" alt="${w.name}" loading="lazy" width="558" height="1210">
        <div class="thumb-shade"></div>
        <span class="wp-badge ${w.free ? "free" : "pack"}">${w.free ? "무료" : "풀팩"}</span>
        <span class="tap-hint" aria-hidden="true">${ICON_EYE}</span>
        <div class="wp-meta">
          <h3>${w.name}</h3>
          <span>${w.meaning}</span>
        </div>
      </div>
    </article>
    ${w.free
      ? `<a class="wp-dl" href="${w.img}" download="${w.downloadName}" data-dl="${w.id}">${ICON_DL} 무료 다운로드</a>`
      : `<button class="wp-dl" type="button" data-buy="${w.id}">${ICON_LOCK} 풀팩 전용 · 미리보기</button>`}
  </div>`;
}

function render() {
  freeGrid.innerHTML = WALLPAPERS.filter(w => w.free).map(cardHTML).join("");
  paidGrid.innerHTML =
    WALLPAPERS.filter(w => !w.free).map(cardHTML).join("") +
    `<div class="wp-locked wide">
       <span class="lock-ico">${ICON_LOCK}</span>
       <div>
         <em>FULL PACK · +8</em>
         <b>풀팩 전용 디자인 8종 추가</b>
         <span>재물운·행운 테마의 프리미엄 배경화면이<br>풀팩 구매 시 모두 공개됩니다.</span>
       </div>
     </div>`;

  document.querySelectorAll(".wp-card").forEach(el => {
    const open = () => openPreview(el.dataset.id);
    el.addEventListener("click", open);
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });
  document.querySelectorAll("[data-dl]").forEach(a => {
    a.addEventListener("click", () => {
      const w = WALLPAPERS.find(x => x.id === a.dataset.dl);
      toast("다운로드 시작 · " + w.name);
    });
  });
  document.querySelectorAll("[data-buy]").forEach(b => {
    b.addEventListener("click", (e) => { e.stopPropagation(); openPreview(b.dataset.buy); });
  });
}

/* ---------- preview modal ---------- */
function openPreview(id) {
  const w = WALLPAPERS.find(x => x.id === id);
  if (!w) return;
  current = w;
  previewImg.src = w.img;
  previewImg.alt = w.name + " 배경화면";
  previewName.textContent = w.name;
  previewTag.textContent = w.free ? "무료 배경화면 · 잠금화면 미리보기" : "풀팩 수록 디자인 · 잠금화면 미리보기";

  lockToggle.checked = true;
  lockUI.classList.remove("hidden");

  if (w.free) {
    previewAction.textContent = "무료 다운로드 · 고화질 저장";
    previewAction.classList.remove("is-buy");
    previewHint.textContent = "이미지를 누르면 잠금화면 시계가 켜지고 꺼집니다 · 길게 눌러 ‘사진에 저장’도 가능";
  } else {
    previewAction.textContent = "풀팩 3,900원으로 받기 (총 12종)";
    previewAction.classList.add("is-buy");
    previewHint.textContent = "이 디자인은 재물운 풀팩(총 12종)에 포함되어 있습니다";
  }

  previewModal.classList.add("open");
  previewModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closePreview() {
  previewModal.classList.remove("open");
  previewModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  current = null;
}

$("#previewClose").addEventListener("click", closePreview);

lockToggle.addEventListener("change", () => {
  lockUI.classList.toggle("hidden", !lockToggle.checked);
});

$("#phone").addEventListener("click", () => {
  lockToggle.checked = !lockToggle.checked;
  lockUI.classList.toggle("hidden", !lockToggle.checked);
});

/* ---------- download ---------- */
function downloadWallpaper(w) {
  const a = document.createElement("a");
  a.href = w.img;
  a.download = w.downloadName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  toast("고화질 저장 시작 · 사진 앱/파일에서 확인하세요");
}

previewAction.addEventListener("click", () => {
  if (!current) return;
  if (current.free) downloadWallpaper(current);
  else startPurchase();
});

/* ---------- purchase ---------- */
function openNotice(title, body) {
  $("#noticeTitle").textContent = title;
  $("#noticeBody").textContent = body;
  $("#noticeContact").href = CONTACT_URL;
  $("#noticeContact").textContent = "문의하기 · " + CONTACT_HANDLE;
  noticeModal.classList.add("open");
  noticeModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeNotice() {
  noticeModal.classList.remove("open");
  noticeModal.setAttribute("aria-hidden", "true");
  if (!previewModal.classList.contains("open")) document.body.style.overflow = "";
}

function startPurchase() {
  if (PURCHASE_URL) {
    window.open(PURCHASE_URL, "_blank", "noopener");
    return;
  }
  openNotice(
    "재물운 풀팩 · 결제 오픈 준비 중",
    "무료 2종을 포함한 총 12종 고화질 풀팩(3,900원)의\n결제 페이지를 준비하고 있습니다.\n\n곧 이 버튼으로 바로 구매하고 다운로드하실 수 있어요.\n빠른 안내가 필요하시면 " + CONTACT_HANDLE + " 로 문의해 주세요."
  );
}

$("#buyBtn").addEventListener("click", startPurchase);
$("#noticeClose").addEventListener("click", closeNotice);
noticeModal.addEventListener("click", (e) => { if (e.target === noticeModal) closeNotice(); });

/* close modals on Escape */
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (noticeModal.classList.contains("open")) closeNotice();
  else if (previewModal.classList.contains("open")) closePreview();
});

/* ---------- toast ---------- */
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

/* ---------- PWA ---------- */
let deferredPrompt = null;
const installBtn = $("#installBtn");
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.hidden = false;
});
installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.hidden = true;
});
window.addEventListener("appinstalled", () => { installBtn.hidden = true; });

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js", { scope: "./" }).catch(() => {});
  });
}

render();
