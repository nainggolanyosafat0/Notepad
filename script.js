const STORAGE_KEY = "buka_catatan_state_v1";

let state = {
  folders: [],
  notes: [],
  activeFolderId: null,
  period: "today",
};

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    state = JSON.parse(raw);
    return;
  }

  const now = new Date();
  const base = Date.now();

  state.folders = [
    { id: base, name: "Catatan 1", code: "C1", createdAt: now, updatedAt: now },
    { id: base + 1, name: "Catatan 2", code: "C2", createdAt: now, updatedAt: now },
    { id: base + 2, name: "Catatan 3", code: "C3", createdAt: now, updatedAt: now },
    { id: base + 3, name: "Catatan 4", code: "C4", createdAt: now, updatedAt: now },
    { id: base + 4, name: "Catatan 5", code: "C5", createdAt: now, updatedAt: now },
    { id: base + 5, name: "Catatan 6", code: "C6", createdAt: now, updatedAt: now },
    { id: base + 6, name: "Catatan 7", code: "C7", createdAt: now, updatedAt: now },
  ];

  state.activeFolderId = base;

  state.notes = [
    {
      id: base + 100,
      title: "Catatan 8",
      lines: ["Contoh catatan pertama"],
      folderId: base,
      createdAt: now,
      updatedAt: now,
    },
  ];
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

document.addEventListener("DOMContentLoaded", () => {
  loadState();
  saveState();
});
