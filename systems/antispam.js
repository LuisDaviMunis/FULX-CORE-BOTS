const usersMap = new Map();
const LIMIT = 5;
const TIME = 7000; // 7 seconds

module.exports = (client) => {
    client.on("messageCreate", (message) => {
        if (message.author.bot) return;

        const userId = message.author.id;

        if (usersMap.has(userId)) {
            usersMap.set(userId, {msgs: 1, timer:null});
            setTimeout(() => usersMap.delete(userId), TIME);
        } else {
            let data = usersMap.get(userId);
            data.msgs++;

            if (data.msgs === LIMIT) {
                message.channel.send(`${message.author}, por favor, pare de enviar mensagens tão rapidamente!`);
                data.msgs = 0;
            }


            usersMap.set(userId, data);
        }
    });
};

