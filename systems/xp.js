const fs = require("fs");
let db = require("../database/data.json");

module.exports = (client) => {
    client.on("messageCreate", (message) => {
        if (message.author.bot) return;

        const id = message.guild.id;

        if (!db[id]) db[id] = { xp: 0, level:1 };
        db[id].xp += 5;

        if (db[id].xp >= db[id].level * 100) {
            db[id].xp = 0;
            db[id].level++;
            message.reply(`Voce subiu para o nível ${db[id].level}! 🎉`);
        }

        fs.writeFileSync("./database/data.json", JSON.stringify(db));
    });
};