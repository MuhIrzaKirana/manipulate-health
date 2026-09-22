import { HudElement, HudVisibility, Player } from "@minecraft/server";
import { HEALTH_ICON } from "../lib/variable";

export const screenDisplay= new class ScreenDisplay{
    setVanillaHudVisible(player:Player,visible:boolean):void{
        player.onScreenDisplay.setHudVisibility(visible?HudVisibility.Reset:HudVisibility.Hide,[HudElement.Armor,HudElement.Health])
    }
    showHealth(player:Player,current:number,max:number):void{
        player.onScreenDisplay.setActionBar(`${HEALTH_ICON} ${Math.round((current/2)*2)/2}/${max/2}`)
    }
}