import {ActionFormData} from "@minecraft/server-ui";
import { saveCaptured } from "../helper/helper";

export async function mobMenu(player,capturedMob,item,inventory,location){
    const form=new ActionFormData()  
    .title("Mob Menu");
    for(const mob of capturedMob){
        form.button(mob.nameTag||mob.mobName)
    }

    const result= await form.show(player);

    if (result.canceled) return;

    const mob= capturedMob[result.selection];

    try{
        player.runCommand(`structure load ${mob.structure} ${location.x} ${location.y} ${location.z}`);
        player.runCommand(`structure delete ${mob.structure}`);
    } catch(error){
        player.sendMessage("gagal error")
    }
        capturedMob.splice(result.selection, 1);
        inventory.setItem(player.selectedSlotIndex, item);
        saveCaptured(item, capturedMob);
        inventory.setItem(player.selectedSlotIndex, item);
}