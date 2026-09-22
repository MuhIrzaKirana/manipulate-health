import { GameMode, Player } from "@minecraft/server";
import { playerConfig } from "../lib/player/config";
import { screenDisplay } from "../ui/screenDisplay";
import { healthEngine } from "../lib/health/healthEngine";
import { HEALTH_LIMIT } from "../lib/variable";
import { healthUpdateState } from "../lib/health/healthUpdateState";

export const healthController= new class HealthController{
    async applyHealth(player:Player,amount:number):Promise<boolean>{
        if(
            !Number.isFinite(amount)||amount<HEALTH_LIMIT.min||amount>HEALTH_LIMIT.max
        ) return false;
        const health = healthEngine.component(player);
        if(!health) return false;
        const healthRatio = health.currentValue / health.effectiveMax;
        const eventId= `health:set_${amount}_health`;
        healthUpdateState.begin(player.id)
        try{
            player.triggerEvent(eventId)
            await healthEngine.waitForComponentUpdate(player,healthRatio);
            return true
        }finally{
            healthUpdateState.end(player.id)
        }
    }

    refreshHud(player:Player):void{
        const showIcon= playerConfig.get(player).showIcon;
        const playerGameMode= player.getGameMode()
        if(showIcon&&playerGameMode!== GameMode.Creative){
            screenDisplay.setVanillaHudVisible(player,false);
            screenDisplay.showHealth(player,healthEngine.currentHealth(player),healthEngine.maximumHealth(player));
            return
        }
        screenDisplay.setVanillaHudVisible(player,true)
    }
    scaleNaturalRegenaration(player:Player):void{
        if(healthUpdateState.has(player.id))return;
        const max=healthEngine.maximumHealth(player);
        if(max<10)return;
        healthEngine.heal(player,max/20-1)
    }
}