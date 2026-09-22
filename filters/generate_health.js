const fs = require("node:fs");

const MAX_HEARTS = 1000;
const FILE = "./BP/entities/player.json";

const json = JSON.parse(fs.readFileSync(FILE, "utf8"));
const entity = json["minecraft:entity"];

if (!entity) {
    throw new Error("minecraft:entity tidak ditemukan.");
}

entity.component_groups ??= {};
entity.events ??= {};

// Hapus hasil generate sebelumnya
for (const id of Object.keys(entity.component_groups)) {
    if (id.startsWith("health:")) {
        delete entity.component_groups[id];
    }
}

for (const id of Object.keys(entity.events)) {
    if (id.startsWith("health:set_")) {
        delete entity.events[id];
    }
}

// Generate health component + event
for (let hearts = 1; hearts <= MAX_HEARTS; hearts++) {
    const health = hearts * 2;

    entity.component_groups[`health:${hearts}`] = {
        "minecraft:health": {
            value: health,
            max: health
        }
    };

    entity.events[`health:set_${hearts}_health`] = {
        add: {
            component_groups: [
                `health:${hearts}`
            ]
        }
    };
}

fs.writeFileSync(
    FILE,
    JSON.stringify(json, null, 2)
);

console.log(`Generated health 1-${MAX_HEARTS} hearts.`);