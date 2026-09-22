import { Entity } from "@minecraft/server";

export const apiStructure = new (class ApiStructure {
  private createId() {
    const random = Math.random().toString(36).slice(2);
    return `${Date.now()}_${random}`;
  }
  save(entity: Entity) {
    const structureId = this.createId();

    const blockX = entity.location.x;
    const blockY = entity.location.y;
    const blockZ = entity.location.z;

    entity.dimension.runCommand(
      `structure save "${structureId}" ${blockX} ${blockY} ${blockZ} ${blockX} ${blockY} ${blockZ} true disk false`,
    );

    return structureId;
  }
})();
