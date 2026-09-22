export function getPlayerHeldItem(player){
     const inventory= player.getComponent("minecraft:inventory")?.container;
     return inventory?.getItem(source.selectedSlotIndex);
}

export function getCaptured(items){
    return JSON.parse(items.getDynamicProperty("captured") || "[]");
}

export function getNameTag(entity){
    return entity.nameTag.trim() ?? null;
}

export function getMobName(entity){
    return entity.typeId.split(":")[1].replaceAll('_'," ").trim().toUpperCase();
}

export function saveCaptured(item,captured){
    return item.setDynamicProperty("captured",JSON.stringify(captured))
}

export function getInventory(player){
    return player.getComponent("minecraft:inventory").container;
}

export function getLocation(block,face){
    let {x,y,z}=block.location;

    switch(face){
        case"Up": y++; break;
        case"Down":y--;break;
        case"North":z--;break;
        case"South":z++;break;
        case"East":x++;break;
        case"West":x--;break;
    }
    return{x,y,z};
}

