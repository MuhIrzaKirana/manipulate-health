import {world,system} from "@minecraft/server";
import { CATCHER, MAX_CAPACITY } from "../const/const";
import { getPlayerHeldItem,getCaptured, getMobName, getNameTag, saveCaptured, getInventory } from "../helper/helper";

world.beforeEvents.playerInteractWithEntity.subscribe((event)=>{
  const players=event.player;
  const target=event.target;
  const item= event.itemStack;

  if ((players.cooldown ?? 0) > system.currentTick) return;
  players["cooldown"] = system.currentTick + 10;
  
  system.run(()=>{
  if (!target) return;
  
  if (target?.typeId==="minecraft:player") return;

  if (!item||item.typeId!==CATCHER)return;

  const capturedMob=getCaptured(item);
  if(capturedMob.length>MAX_CAPACITY){
    players.sendMessage("Capacity is §4FULL"); 
    players.sendMessage("Remove one mob to make room for a new one."); return;
  }
  
  const structure=`${players.name}_${Date.now()}`;
  try{
  players.runCommand(
        `structure save ${structure} ${target.location.x} ${target.location.y} ${target.location.z} ${target.location.x} ${target.location.y} ${target.location.z} true disk false`
    );}
  catch{
    players.sendMessage(" §4ERROR")
  }
  const nameTag= getNameTag(target);
  const mobName= getMobName(target);
  capturedMob.push({
    structure,
    mobTypeid: target.typeId,
    mobName,
    nameTag
  });
  saveCaptured(item,capturedMob);
  const invento=getInventory(players)
  invento.setItem(players.selectedSlotIndex, item);
  target.remove();

  
})

})
