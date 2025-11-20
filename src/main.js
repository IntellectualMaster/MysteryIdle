import { loadState, resetState, saveState } from "./state.js";
import { bindUI, render, logMessage } from "./ui.js";
import { attack } from "./combat.js";

let state = loadState();

function onAttack() {
  attack(state);
}

function onReset() {
  if (!confirm("Reset your save? This cannot be undone.")) return;
  state = resetState();
  saveState(state);
  render(state);
  logMessage("Save reset.");
}

// Bootstrap
bindUI({ onAttack, onReset });
render(state);