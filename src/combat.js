import { saveState } from "./state.js";
import { render, logMessage } from "./ui.js";

export function attack(state) {
  const dmg = state.clickDamage;
  state.hp = Math.max(0, state.hp - dmg);

  if (state.hp === 0) {
    state.coins += 1;
    state.clickDamage += 1;
    logMessage(`Defeated ${state.enemyName}! +1 coin, Click Damage +1.`);
    state.hp = state.maxHp; // respawn same HP
  } else {
    logMessage(`Hit for ${dmg}. Enemy HP: ${state.hp}/${state.maxHp}`);
  }

  saveState(state);
  render(state);
}