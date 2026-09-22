import { EntityHealCause, Player, world } from "@minecraft/server";
import { healthController } from "../function/healthController";
import { playerConfig } from "../lib/player/config";

world.afterEvents.entityHeal.subscribe(({healedEntity:entity, healSource})=>{
    if(!(entity instanceof Player))return;
    if(healSource.cause !== EntityHealCause.SelfHeal) return;
    const config=playerConfig.get(entity);
    if(!config.scalableHeal)return;
    healthController.scaleNaturalRegenaration(entity);

})