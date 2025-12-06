module.exports = {
    name: 'say',
    run: async (client, message, args) => {
        const text = args.join(" ");
        if (!texto) return message.reply("Escreva algo para eu dizer!");
        message.delete();
        message.channel.send(text);
    }
};