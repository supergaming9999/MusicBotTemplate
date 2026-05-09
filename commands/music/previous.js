const { Message } = require("discord.js");
const MusicBot = require("../../classes/MusicBot");
const { useHistory } = require("discord-player");
const { EmbedBuilder } = require("discord.js");

module.exports = {
    name: "previous",
    description: "Play the previous song in the queue.",
    aliases: ["back", "prev"],
    priority: 1,
    /**
     * @param {MusicBot} client 
     * @param {Message} message 
     * @param {String[]} args 
     */
    async run(client, message, args) {
        if (message.member.voice.channelId !== message.guild.members.me.voice.channelId) {
            return message.reply("⚠️ You need to be in the same voice channel as me to play the previous track.");
        }
        const history = useHistory(message.guild.id);
        if (!history.previousTrack) {
            return message.reply("⚠️ There is no previous track in the history.");
        }
        await history.previous();
        return message.reply(`⏮️ Started playing previous track.`);
    }
}