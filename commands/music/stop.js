const { Message, EmbedBuilder } = require("discord.js");
const MusicBot = require("../../classes/MusicBot");

module.exports = {
    name: "stop",
    description: "Stop the music and clear the queue.",
    priority: 2,
    /**
     * @param {MusicBot} client 
     * @param {Message} message 
     * @param {String[]} args 
     */
    async run(client, message, args) {
        const player = client.player;
        const queue = player.nodes.get(message.guild);
        if (!queue?.currentTrack) return message.reply("⚠️ There is no music playing.");
        if (message.member.voice.channelId !== message.guild.members.me.voice.channelId) {
            return message.reply("⚠️ You need to be in the same voice channel as me to stop the music.");
        }
        queue.clear();
        queue.node.skip({
            description: "The music has been stopped."
        });
        return message.reply("⏹️ Stopped the music and cleared the queue.");
    }
}