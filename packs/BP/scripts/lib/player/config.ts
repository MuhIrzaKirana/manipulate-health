    import { Player } from "@minecraft/server";
    import { HealthSettings } from "../interface";
    import { HealthProperty } from "../variable";


    export const playerConfig= new class PlayerConfig{
        get(player:Player):HealthSettings{
        const showIcon=player.getDynamicProperty(HealthProperty.showIcon);
        const scalableHeal=player.getDynamicProperty(HealthProperty.scalableHeal);
        const healthAmount=player.getDynamicProperty(HealthProperty.healthAmount);
        return{
            showIcon: typeof showIcon === "boolean"?showIcon:false,
            scalableHeal: typeof scalableHeal==="boolean"?scalableHeal:false,
            healthAmount: typeof healthAmount==="number"?healthAmount:10
        }
        }
        set(player:Player,config:HealthSettings):void{
            player.setDynamicProperty(HealthProperty.showIcon,config.showIcon);
            player.setDynamicProperty(HealthProperty.scalableHeal,config.scalableHeal)
            player.setDynamicProperty(HealthProperty.healthAmount,config.healthAmount)
        }
    }