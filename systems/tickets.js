const { PermissionOverwrites } = require("discord.js")

module.exports = (client) => {
    client.on("messageCreate", async (message) => {
        if (message.content === "fx!ticket") {
            const canal = await message.guild.channels.create({
                name: `ticket-${message.author.username}`,
                type: 0,
                PermissionOverwrites: [
                    {id: message.guild.id, deny: ["ViewChannel"]},
                    {id: message.author.id, allow: ["ViewChannel"]}
                ]
            });

            canal.send(`🎟️ Olá ${message.author}, sua solicitação de suporte foi criada! Nossa equipe irá atendê-lo em breve.`);
        }

        if (message.content.startsWith("fx!close")) {
            if (!message.channel.name.startsWith("ticket-")) return;
            message.channel.delete();
            }
    });
};