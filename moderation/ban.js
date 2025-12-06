module.exports = {
    name: "ban",
    run: async (client, message, args) => {
        const user = message.mentions.members.first();
        if (!user) return message.reply("Mencione alguém.");
        if (!message.member.permissions.has("BanMembers"))
            return message.reply("Você não tem permissão para usar este comando!");

        await user.ban();
        message.reply(`Usuário ${user.user.tag} foi banido com sucesso.`);
    }
};