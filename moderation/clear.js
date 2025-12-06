module.exports = {
    name:"clear",
    run: async (client, message, args) => {
        const amounst = parseInt(args[0]);
        if (isNaN(amount)) return message.reply("Por favor, insira um número válido de mensagens para apagar!");
        if (!message.member.permissions.has("ManageMessages"))
            return message.reply("Você não tem permissão para usar este comando!");
        
        await message.channel.bulkDelete(amount);
        message.channel.send(` Apaguei ${amount} mensagens`).then(msg => {
            setTimeout(() => msg.delete(), 3000);
        });
    }
};