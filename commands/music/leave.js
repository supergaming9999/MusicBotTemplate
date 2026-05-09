const { Message, EmbedBuilder, ChatInputCommandInteraction } = require("discord.js");
const MusicBot = require("../../classes/MusicBot");

module.exports = {
    name: "leave",
    description: "Make the bot leave the voice channel.",
    aliases: ["disconnect", "dc", "stop"],
    priority: 1,
    /**
     * @param {MusicBot} client 
     * @param {Message} message 
     * @param {String[]} args 
     */
    async run(client, message, args) {
        const player = client.player;
        const queue = player.nodes.get(message.guild);
        if (!message.guild.members.me.voice.channel) return message.reply("⚠️ I am not in a voice channel.");
        if (args.includes("-f")) {
            var force = true;
        }
        if (!force && queue?.isPlaying()) return message.reply("⚠️ There is music playing. Use the stop command to stop the music before leaving.");
        if (message.member.voice.channelId !== message.guild.members.me.voice.channelId) {
            return message.reply("⚠️ You need to be in the same voice channel as me to make me leave.");
        }
        queue.connection.destroy();
        return message.react("👋");
    }
}