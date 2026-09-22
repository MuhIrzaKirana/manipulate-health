import { Player } from "@minecraft/server";
import { ModalFormData } from "@minecraft/server-ui";
import { HEALTH_LIMIT } from "../lib/variable";
import { playerWarn } from "../lib/player/warn";
import { playerConfig } from "../lib/player/config";
import { healthController } from "../function/healthController";
import { healthEngine } from "../lib/health/healthEngine";

export const settingsMenu = new class SettingsMenu{
    async open(player:Player):Promise<void>{
        const config=playerConfig.get(player)
        const form= new ModalFormData()
        .title("Manipulate Health")
        .toggle("Simple Health Bar Icon",{defaultValue:config.showIcon})
        .toggle("Heal Based On Maximum HP",{defaultValue:config.scalableHeal})
        .textField("Enter the amount of health you want","Ex: 100",{defaultValue:String(config.healthAmount)})
        try{
            const r= await form.show(player)
            if(r.canceled||r.formValues===undefined)return;
            const [showIcon,scalableHeal,healthValue]=r.formValues;
            if(typeof healthValue!=="string"||typeof scalableHeal !== "boolean"||typeof showIcon!=="boolean")return;
            const healthAmount=this.validateHealthAmount(healthValue);
            if(healthAmount===undefined){playerWarn.notify(player,"§4Enter a valid number between 1 and 1000.",{type:"action_bar",sounds:"random.break"});return};
            const healthChange= await healthController.applyHealth(player,healthAmount)
            if(!healthChange){
                playerWarn.notify(player,"failed to change health",{type:"action_bar",sounds:"random.break"});
                return;
            }
            playerConfig.set(player,{showIcon,scalableHeal,healthAmount});
            playerWarn.notify(player,"§2Sucessfully Change Health",{type:"action_bar",sounds:"random.orb"})
            healthController.refreshHud(player);
        }catch (e){
            console.error(e)
        }

        
    }
    private validateHealthAmount(value: string|number):number|undefined{
        const amount=typeof value==="string"?Number(value):value;
        if(!Number.isFinite(amount))return;
        const normalized=Math.floor(amount);
        if(normalized>HEALTH_LIMIT.max||normalized<HEALTH_LIMIT.min)return;
        return normalized
    }
}