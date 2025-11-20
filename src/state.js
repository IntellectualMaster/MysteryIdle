// Game state + persistence
export const DEFAULT_STATE = {
  enemyName: "Training Dummy",
  maxHp: 10,
  hp: 10,
  coins: 0,
  clickDamage: 1,
};

export function loadState() {
  try {
    const raw = localStorage.getItem("pmi-state");
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return {
      enemyName: typeof parsed.enemyName === "string" ? parsed.enemyName : DEFAULT_STATE.enemyName,
      maxHp: isPositiveInt(parsed.maxHp) ? parsed.maxHp : DEFAULT_STATE.maxHp,
      hp: isNonNegativeInt(parsed.hp) ? parsed.hp : DEFAULT_STATE.hp,
      coins: isNonNegativeInt(parsed.coins) ? parsed.coins : DEFAULT_STATE.coins,
      clickDamage: isPositiveInt(parsed.clickDamage) ? parsed.clickDamage : DEFAULT_STATE.clickDamage,
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveState(state) {
  localStorage.setItem("pmi-state", JSON.stringify(state));
}

export function resetState() {
  return { ...DEFAULT_STATE };
}

function isPositiveInt(n) { return Number.isInteger(n) && n > 0; }
function isNonNegativeInt(n) { return Number.isInteger(n) && n >= 0; }