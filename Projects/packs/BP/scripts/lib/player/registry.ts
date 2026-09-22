import { Player } from "@minecraft/server";
import { dataEntity } from "../interface/interface";
import { DP_MOB_REGISTRY } from "../variable";

export const apiRegistry = new (class ApiRegistry {
  get(player: Player) {
    const data = player.getDynamicProperty(DP_MOB_REGISTRY + player.id);
    const parsed = typeof data === "string" ? JSON.parse(data) : [];
    return parsed;
  }
  save(player: Player, registry: dataEntity) {
    const serialized = JSON.stringify(registry);

    if (serialized.length > 32000) return false;
    player.setDynamicProperty(DP_MOB_REGISTRY + player.id, serialized);
    return true;
  }
  add(player: Player, data: dataEntity) {
    const registry = this.get(player);
    registry.push(data);
    return registry;
  }
})();
