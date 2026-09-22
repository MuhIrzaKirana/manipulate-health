import {world,system} from "@minecraft/server";
import { getCaptured, getInventory, getMobName, getNameTag, saveCaptured , getLocation} from "../helper/helper";
import { BLACKLIST_BLOCK, CATCHER } from "../const/const";
import { mobMenu } from "../ui/ui_catcher";

world.beforeEvents.playerInteractWithBlock.subscribe((event)=>{
    const players= event.player;
    const item=event.itemStack;
    const result=players.getBlockFromViewDirection();
    const block=result.block;

    if (!result) return;
    if(!block) return;
    if (!item||item.typeId!==CATCHER)return;
    
    if ((players.cooldown ?? 0) > system.currentTick) return;
    players["cooldown"] = system.currentTick + 10;

    if (BLACKLIST_BLOCK.includes(block.typeId)) return; 

    
    system.run(()=>{
        const location = getLocation(block,result.face)

        const captured=getCaptured(item)
        if (captured.length===0){
           return}
        const invento=getInventory(players);
        if(players.isSneaking){
            mobMenu(players,captured,item,invento,location)
        }
        else{

        const mob= captured.shift();
     
        try{
            players.runCommand(`structure load ${mob.structure} ${location.x} ${location.y} ${location.z}`);
            players.runCommand(`structure delete ${mob.structure}`);
        } catch(error){
            players.sendMessage("gagal error")
        }
        saveCaptured(item, captured);
        invento.setItem(players.selectedSlotIndex, item);
    }})
})

