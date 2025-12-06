module.exports = (client) => {
client.on("guildMemberAdd", (member) => {
    const canal = member.guild.channels.cache.find(c => c.name === "welcome");
    if (!canal) return;

    canal.send(
      `👋 Bem-vindo, **${member.user.username}**!\nAproveite o servidor!`
    );
});
};
