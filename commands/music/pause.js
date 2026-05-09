const { Message, EmbedBuilder, ActionRow, ButtonBuilder, parseEmoji, ButtonComponent } = require("discord.js");
const MusicBot = require("../../classes/MusicBot");
const { useQueue } = require("discord-player");

module.exports = {
    name: "pause",
    description: "Pause/unpause the currently playing song.",
    aliases: ["resume"],
    exampleUses: [
        "pause",
        "resume"
    ],
    priority: 2,
    /**
     * @param {MusicBot} client 
     * @param {Message} message 
     * @param {String[]} args 
     */
    async run(client, message, args) {
        if (message.member?.voice.channelId !== message.guild.members.me.voice.channelId) {
            return message.reply("⚠️ You need to be in the same voice channel as me to pause the song.");
        }
        const queue = useQueue(message.guild.id); // Can also use client.player.nodes.get(message.guild.id)
        if (!queue?.currentTrack) {
            return message.reply("⚠️ There are no songs currently playing to pause.");
        }
        queue.node.setPaused(!queue.node.isPaused());
        return message.reply(queue.node.isPaused() ? `:pause_button: ${message.author} paused the current song.` : `:arrow_forward: ${message.author} resumed the current song.`);
    }
}