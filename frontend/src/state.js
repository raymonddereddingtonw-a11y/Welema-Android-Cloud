export const miningState = {
  mode:"stopped",
  elapsed:0,
  demoCycles:0,
  startedAt:null
};

export function startMining() {
  if (miningState.mode === "running") return;
  miningState.mode = "running";
  miningState.startedAt = Date.now();
}

export function freezeMining() {
  if (miningState.mode === "running") miningState.mode = "frozen";
  else if (miningState.mode === "frozen") miningState.mode = "running";
}

export function stopMining() {
  miningState.mode = "stopped";
  miningState.elapsed = 0;
  miningState.demoCycles = 0;
  miningState.startedAt = null;
}

export function tickMining() {
  if (miningState.mode !== "running") return;
  miningState.elapsed += 1;
  miningState.demoCycles += 1;
}

export function formatDuration(total) {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return [h,m,s].map(v=>String(v).padStart(2,"0")).join(":");
}
