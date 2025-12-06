const ms = require('ms');

module.exports = {
    name: 'mute',
    run: async (client, message, args) => {
        const user = message.mentions.members.first();
        const time = args[1];

        if (!user) return message.reply("Mencione alguém.");
        if (!time) return message.reply("Defina o tempo. Ex:10m");

        let role = message.guild.roles.cache.find(r => r.name === "Muted");
        if (!role) {
            role = await message.guild.roles.create({
                name: "Muted",
                permissions: []
            });

            message.guild.channels.cache.forEach(async (channel) => {
                channel.permissionsOverwrites.edit(role, { SendMessages: false});
            });
        }

        await user.roles.add(role);
        message.reply(`Usuário ${user.user.tag} foi mutado por ${time}.`);
        
        setTimeout(async () => {
            user.roles.remove(role);
        }, ms(time));
    }
};