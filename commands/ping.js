module.exports = {
    name: 'ping',
    run: async (client, message) => {
        message.channel.send('Pong! Latência: ${client.ws.ping}ms');
    }
};