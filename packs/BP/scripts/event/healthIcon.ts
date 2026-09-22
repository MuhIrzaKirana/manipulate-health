import { system, world } from "@minecraft/server";
import { healthController } from "../function/healthController";

system.runInterval(()=>{
    for(const player of world.getAllPlayers()){
        healthController.refreshHud(player)
    }
})