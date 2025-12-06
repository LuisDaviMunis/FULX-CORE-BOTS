module.exports = {
    name: "kick",
    run: async (client, message, args) => {
        const user = message.mentions.members.first();
        if (!user) return message.reply("Mencione alguém.");
        if (!message.member.permissions.has("KickMembers"))
            return message.reply("Você não tem permissão para usar este comando!");

        await user.kick();
        message.reply(`Usuário ${user.user.tag} foi expulso com sucesso.`);
    }
};