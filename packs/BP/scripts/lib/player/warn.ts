import { Player, system } from "@minecraft/server";
import { Message, NotifyOptions } from "../interface";

export const playerWarn= new class PlayerWarn{
    private readonly notifyType={
        chat: (player:Player,message:Message)=>
            player.sendMessage(message),
        action_bar: (player:Player,message:Message)=>
            player.onScreenDisplay.setActionBar(message)
    }
    notify(player:Player,message:Message,options?:NotifyOptions){
        const type= options?.type??"chat";
        const execute=this.notifyType[type];
        if(execute&&message) execute(player,message);
        if(options?.sounds){
            const sound= options.sounds
            system.runTimeout(()=>{
                player.playSound(sound)
        })}
    }
}

