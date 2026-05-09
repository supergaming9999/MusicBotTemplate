const { Message, EmbedBuilder } = require("discord.js");
const MusicBot = require("../../classes/MusicBot");
const { useQueue } = require("discord-player");

module.exports = {
    name: "shuffle",
    description: "Shuffle all songs in the queue.",
    aliases: ["shuf"],
    priority: 1,
    /**
     * @param {MusicBot} client 
     * @param {Message} message 
     * @param {String[]} args 
     */
    async run(client, message, args) {
        if (message.member.voice.channelId !== message.guild.members.me.voice.channelId) {
            return message.reply("⚠️ You need to be in the same voice channel as me to shuffle the queue.");
        }
        const queue = useQueue(message.guild.id);
        if (!queue?.tracks?.size) {
            return message.reply("⚠️ There are no songs in the queue to shuffle.");
        }
        queue.tracks.shuffle();
        return message.reply("🔀 Shuffled the queue.");
    }
}