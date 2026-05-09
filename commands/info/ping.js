module.exports = {
    name: "ping",
    description: "Check the bot's latency.",
    aliases: ["latency"],
    run: async (client, message, args) => {
        return message.reply(`:ping_pong: Pong! API Latency is ${Math.round(client.ws.ping)}ms`);
    }
}