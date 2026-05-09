const { Message, EmbedBuilder } = require("discord.js");
const MusicBot = require("../../classes/MusicBot");
const { useQueue } = require("discord-player");

module.exports = {
    name: "skip",
    description: "Skip the currently playing song.",
    aliases: ["s"],
    priority: 2,
    /**
     * @param {MusicBot} client 
     * @param {Message} message 
     * @param {String[]} args 
     */
    async run(client, message, args) {
        if (message.member.voice.channelId !== message.guild.members.me.voice.channelId) {
            return message.reply("⚠️ You need to be in the same voice channel as me to skip the song.");
        }
        const queue = useQueue(message.guild.id);
        if (!queue?.currentTrack) {
            return message.reply("⚠️ There is no song currently playing.");
        }
        queue.node.skip();
        return message.reply("⏭️ Skipped the current song.");
    }
}