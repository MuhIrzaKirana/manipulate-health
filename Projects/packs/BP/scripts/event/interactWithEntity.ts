import { system, world } from "@minecraft/server";
import { CATCHER } from "../lib/variable";
import { apiCooldown } from "../lib/player/cooldown";
import { apiEntityName } from "../lib/entity/name";
import { capture } from "../function/capture";

world.beforeEvents.playerInteractWithEntity.subscribe(
  ({
    player: player,
    itemStack: item,
    target: entity,
    cancel: eventCancel,
  }) => {
    if (
      !entity ||
      entity.typeId === "minecraft:player" ||
      item?.typeId !== CATCHER
    )
      return;
    eventCancel = true;
    if (apiCooldown.use(player)) return;

    system.run(() => {
      const entityType = entity.typeId;
      const shortType = apiEntityName.Format(entityType);
      const name =
        entity.nameTag && entity.nameTag.trim() !== ""
          ? entity.nameTag.trim()
          : shortType;

      capture(player, entity, entityType, name);
    });
  },
);
