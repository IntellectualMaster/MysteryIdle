// DOM + rendering helpers
const el = {
  enemyName: document.getElementById("enemyName"),
  hp: document.getElementById("hp"),
  maxHp: document.getElementById("maxHp"),
  coins: document.getElementById("coins"),
  clickDamage: document.getElementById("clickDamage"),
  attackBtn: document.getElementById("attackBtn"),
  resetBtn: document.getElementById("resetBtn"),
  log: document.getElementById("log"),
};

export function bindUI({ onAttack, onReset }) {
  el.attackBtn.addEventListener("click", onAttack);
  el.resetBtn.addEventListener("click", onReset);
}

export function render(state) {
  el.enemyName.textContent = state.enemyName;
  el.hp.textContent = state.hp;
  el.maxHp.textContent = state.maxHp;
  el.coins.textContent = state.coins;
  el.clickDamage.textContent = state.clickDamage;
}

export function logMessage(text) {
  el.log.textContent = text;
}