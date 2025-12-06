require("dotenv").config();
const fs = require("fs");
const { Client, Collection, GatewayIntentBits } = require("discord.js");

const client = new Client({
    instents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.MessageContent
    ]
});

client.commands = new Collection();
client.prefix = process.env.PREFIX;

//carregar comandos comuns
const commandFiles = fs.readdirSync("./commands").filter(file => file.endsWith(".js"));
for (const file of commandFiles) {
    const cmd = require(`./commands/${file}`);
    client.commands.set(cmd.name, cmd);
}

// carregar comanddos de moderação
const modFiles = fs.readdirSync("./moderation").filter(file => file.endsWith(".js"));
for (const file of modFiles) {
    const cmd = require(`./moderation/${file}`);
    client.commands.set(cmd.name, cmd);
}

//Sistemas automaticos
require("./systems/welcome")(client);
require("./systems/xp")(client);
require("./systems/antispam")(client);
require("./systems/tickets")(client);

// Quando estiver online
client.once("ready", () => {
    console.log(`${client.user.tag} está online!`);
});

// Ler Comandos com prefixo
client.on("messageCreate", (message) => {
    if (!message.content.startsWith(client.prefix) || message.author.bot) return;

    const args = message.content.slice(client.prefix.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();

    if (client.commands.has(command)) {
        client.commands.get(command).run(client, message, args);
    }
    });

    client.login(process.env.TOKEN);