const { Message, EmbedBuilder, ChatInputCommandInteraction } = require("discord.js");
const MusicBot = require("../../classes/MusicBot");

module.exports = {
    name: "loop",
    description: "Change the loop mode of the music player.",
    priority: 1,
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
            return message.reply("⚠️ You need to be in the same voice channel as me to change the loop mode.");
        }
        const currentMode = queue.repeatMode.valueOf();
        // Cycle through loop modes: NONE (0) -> TRACK (1) -> QUEUE (2) -> NONE
        const newMode = (currentMode + 1) % 3;
        queue.setRepeatMode(newMode);
        return message.reply((newMode ? `${newMode === 1 ? "🔂" : "🔁"} Loop is now enabled for ${newMode === 1 ? "the current track." : "the queue."}` : "Loop is now disabled.") + "\n-# Use command again to change loop mode.");
    }
}