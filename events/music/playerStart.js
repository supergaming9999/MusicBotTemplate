const { MessageFlags } = require("discord.js");
const MusicBot = require("../../classes/MusicBot");
const { GuildQueue, Track } = require("discord-player");

/**
 * Runs when a track starts playing.
 * @param {MusicBot} client 
 * @param {GuildQueue} queue 
 * @param {Track} track 
 */
exports.run = async (client, queue, track) => {
    try {
        await queue.metadata.channel.send({
            content: `🎶 Now playing: **[${track.title}](<${track.url}>)** - ${track.author}`,
            flags: MessageFlags.SuppressNotifications
        });
    } catch (_) { }
}