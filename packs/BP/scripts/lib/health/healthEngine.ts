import { EntityHealthComponent, Player, system } from "@minecraft/server";
import { COMPONENT_UPDATE_DELAY } from "../variable";

export const healthEngine= new class HealthEngine{
    component(player:Player):EntityHealthComponent|undefined{
        return player.getComponent("minecraft:health") as EntityHealthComponent
    }
    currentHealth(player:Player):number{
        return this.component(player)?.currentValue??0;
    }
    maximumHealth(player:Player):number{
        return this.component(player)?.effectiveMax??20;
    }
    waitForComponentUpdate(player:Player,oldRatio:number):Promise<void>{
        return new Promise((resolve)=>{
            system.runTimeout(()=>{
                const health= this.component(player);
                if(health){
                    health.setCurrentValue(Math.min(health.effectiveMax,health.effectiveMax * oldRatio))
                }
                resolve()
            },COMPONENT_UPDATE_DELAY)
        })
    }
    heal(player:Player,amount:number){
        if(amount<=0)return;
        const health=healthEngine.component(player);
        if(!health)return;
        health.setCurrentValue(Math.min(health.effectiveMax,health.currentValue+amount))
    }
}