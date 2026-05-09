const { InteractionContextType, Message } = require("discord.js");
const MusicBot = require("../../classes/MusicBot");

module.exports = {
    name: "ping",
    description: "Check the bot's latency.",
    aliases: ["latency"],
    contexts: [
        InteractionContextType.Guild,
        InteractionContextType.BotDM
    ],
    /**
     * @param {MusicBot} client 
     * @param {Message} message 
     * @param {String[]} args 
     */
    run: async (client, message, args) => {
        return message.reply(`:ping_pong: Pong!\n:wireless: API Latency is ${Math.round(client.ws.ping)}ms`);
    }
}