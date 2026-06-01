const defaultApps = [
  {
    id: "kakao",
    label: "카카오톡",
    icon: "💬",
    href: "apps/kakaotalk/index.html",
    slot: 0
  },
  {
    id: "netflix",
    label: "넷플릭스",
    icon: "N",
    href: "apps/netflix/main.html",
    slot: 1
  }
];

const slotCount = 15;
const storageKey = "team-phone-os-app-slots";
const oldStorageKey = "team-phone-os-app-order";
const appGrid = document.querySelector("#appGrid");
const resetLayoutBtn = document.querySelector("#resetLayoutBtn");

let appSlots = loadAppSlots();
let draggedAppId = "";
let pointerDrag = null;
let suppressNextOpen = false;

function renderApps() {
  const slots = Array.from({length: slotCount}, (_, slotIndex) => {
    const app = defaultApps.find((item) => appSlots[item.id] === slotIndex);

    return `
      <div class="app-slot" data-slot-index="${slotIndex}">
        ${app ? renderApp(app) : ""}
      </div>
    `;
  });

  appGrid.innerHTML = slots.join("");
}

function renderApp(app) {
  return `
    <article
      class="app-card ${app.id}"
      draggable="true"
      data-app-id="${app.id}"
      tabindex="0"
      role="button"
      aria-label="${app.label} 앱 열기"
    >
      <div class="app-icon">${app.icon}</div>
      <h2 class="app-title">${app.label}</h2>
    </article>
  `;
}

function loadAppSlots() {
  const savedSlots = localStorage.getItem(storageKey);

  if (savedSlots) {
    try {
      return normalizeSlots(JSON.parse(savedSlots));
    } catch {
      return getDefaultSlots();
    }
  }

  return getDefaultSlots();
}

function normalizeSlots(savedSlots) {
  const usedSlots = new Set();
  const nextSlots = {};

  defaultApps.forEach((app) => {
    const savedSlot = Number(savedSlots?.[app.id]);
    const isValidSlot = Number.isInteger(savedSlot) && savedSlot >= 0
        && savedSlot < slotCount;

    if (isValidSlot && !usedSlots.has(savedSlot)) {
      nextSlots[app.id] = savedSlot;
      usedSlots.add(savedSlot);
      return;
    }

    const fallbackSlot = findNextOpenSlot(usedSlots, app.slot);
    nextSlots[app.id] = fallbackSlot;
    usedSlots.add(fallbackSlot);
  });

  return nextSlots;
}

function getDefaultSlots() {
  return defaultApps.reduce((slots, app) => {
    slots[app.id] = app.slot;
    return slots;
  }, {});
}

function findNextOpenSlot(usedSlots, preferredSlot = 0) {
  if (!usedSlots.has(preferredSlot)) {
    return preferredSlot;
  }

  for (let slotIndex = 0; slotIndex < slotCount; slotIndex += 1) {
    if (!usedSlots.has(slotIndex)) {
      return slotIndex;
    }
  }

  return 0;
}

function saveAppSlots() {
  localStorage.setItem(storageKey, JSON.stringify(appSlots));
  localStorage.removeItem(oldStorageKey);
}

function openApp(appId) {
  const app = defaultApps.find((item) => item.id === appId);
  if (app) {
    location.href = app.href;
  }
}

function moveAppToSlot(sourceAppId, targetSlotIndex) {
  const sourceSlotIndex = appSlots[sourceAppId];
  const normalizedTargetSlot = Number(targetSlotIndex);
  if (
      !sourceAppId
      || !Number.isInteger(normalizedTargetSlot)
      || normalizedTargetSlot < 0
      || normalizedTargetSlot >= slotCount
      || sourceSlotIndex === normalizedTargetSlot
  ) {
    return;
  }

  const targetApp = defaultApps.find(
      (app) => appSlots[app.id] === normalizedTargetSlot);

  appSlots[sourceAppId] = normalizedTargetSlot;
  if (targetApp) {
    appSlots[targetApp.id] = sourceSlotIndex;
  }

  saveAppSlots();
  renderApps();
}

function clearDragTargets() {
  document.querySelectorAll(".app-slot.drag-target").forEach(
      (item) => item.classList.remove("drag-target"));
}

function markDragTarget(slot) {
  clearDragTargets();
  if (slot && appGrid.contains(slot)) {
    slot.classList.add("drag-target");
  }
}

appGrid.addEventListener("dragstart", (event) => {
  const card = event.target.closest(".app-card");
  if (!card) {
    return;
  }

  draggedAppId = card.dataset.appId;
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", draggedAppId);
  card.classList.add("dragging");
});

appGrid.addEventListener("dragend", (event) => {
  const card = event.target.closest(".app-card");
  if (card) {
    card.classList.remove("dragging");
  }
  draggedAppId = "";
  clearDragTargets();
});

appGrid.addEventListener("dragover", (event) => {
  const slot = event.target.closest(".app-slot");
  if (!slot) {
    return;
  }

  event.preventDefault();
  markDragTarget(slot);
});

appGrid.addEventListener("dragleave", (event) => {
  const slot = event.target.closest(".app-slot");
  if (slot && !slot.contains(event.relatedTarget)) {
    slot.classList.remove("drag-target");
  }
});

appGrid.addEventListener("drop", (event) => {
  const slot = event.target.closest(".app-slot");
  if (!slot) {
    return;
  }

  event.preventDefault();
  suppressNextOpen = true;
  const sourceAppId = event.dataTransfer.getData("text/plain") || draggedAppId;
  moveAppToSlot(sourceAppId, Number(slot.dataset.slotIndex));
  clearDragTargets();
});

appGrid.addEventListener("pointerdown", (event) => {
  const card = event.target.closest(".app-card");
  if (!card) {
    return;
  }

  pointerDrag = {
    id: card.dataset.appId,
    startX: event.clientX,
    startY: event.clientY,
    moved: false
  };
  appGrid.setPointerCapture?.(event.pointerId);
  card.classList.add("dragging");
});

appGrid.addEventListener("pointermove", (event) => {
  if (!pointerDrag) {
    return;
  }

  const distance = Math.abs(event.clientX - pointerDrag.startX)
      + Math.abs(event.clientY - pointerDrag.startY);
  if (distance < 8) {
    return;
  }

  pointerDrag.moved = true;
  const slot = document.elementFromPoint(event.clientX, event.clientY)?.closest(
      ".app-slot");
  markDragTarget(slot);
});

appGrid.addEventListener("pointerup", (event) => {
  if (!pointerDrag) {
    return;
  }

  const sourceAppId = pointerDrag.id;
  const moved = pointerDrag.moved;
  pointerDrag = null;
  appGrid.releasePointerCapture?.(event.pointerId);
  document.querySelectorAll(".app-card.dragging").forEach(
      (item) => item.classList.remove("dragging"));

  if (!moved) {
    clearDragTargets();
    suppressNextOpen = true;
    openApp(sourceAppId);
    return;
  }

  const slot = document.elementFromPoint(event.clientX, event.clientY)?.closest(
      ".app-slot");
  if (slot && appGrid.contains(slot)) {
    suppressNextOpen = true;
    moveAppToSlot(sourceAppId, Number(slot.dataset.slotIndex));
  }
  clearDragTargets();
});

appGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".app-card");
  if (!card) {
    return;
  }

  if (suppressNextOpen) {
    suppressNextOpen = false;
    return;
  }

  openApp(card.dataset.appId);
});

appGrid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") {
    return;
  }

  const card = event.target.closest(".app-card");
  if (!card) {
    return;
  }

  event.preventDefault();
  openApp(card.dataset.appId);
});

resetLayoutBtn.addEventListener("click", () => {
  appSlots = getDefaultSlots();
  localStorage.removeItem(storageKey);
  localStorage.removeItem(oldStorageKey);
  renderApps();
});

renderApps();
