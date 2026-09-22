import { Entity, Player } from "@minecraft/server";
import { apiStructure } from "../lib/structure/structure";
import { apiRegistry } from "../lib/player/registry";

export function capture(
  player: Player,
  target: Entity,
  entityType: string,
  name: string,
) {
  try {
    const structureId = apiStructure.save(target);

    const registry = apiRegistry.add(player, {
      type: entityType,
      name: name,
      structureId: structureId,
    });
    apiRegistry.save(player, registry);

    target.remove();
  } catch (e) {
    console.warn(e);
  }
}
