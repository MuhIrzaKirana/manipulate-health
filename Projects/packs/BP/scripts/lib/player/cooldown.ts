import { Player, system } from "@minecraft/server";

const cooldownSet = new Set();

export const apiCooldown = new (class ApiCooldown {
  use(player: Player, tick = 20): boolean {
    if (cooldownSet.has(player.id)) return true;
    cooldownSet.add(player.id);
    system.runTimeout(() => {
      (cooldownSet.delete(player.id), 20);
    });
    return false;
  }
})();
