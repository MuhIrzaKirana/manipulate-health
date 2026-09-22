import { world } from "@minecraft/server";
import { ITEM_SETTINGS_ID } from "../lib/variable";
import { settingsMenu } from "../ui/settingsMenu";

world.afterEvents.itemUse.subscribe(({itemStack:item,source:player})=>{
    if(item.typeId!==ITEM_SETTINGS_ID)return
    settingsMenu.open(player)
})