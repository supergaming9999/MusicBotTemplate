const { GuildQueue } = require("discord-player");
const MusicBot = require("../../classes/MusicBot");

/**
 * Runs when the queue becomes empty.
 * @param {MusicBot} client 
 * @param {GuildQueue} queue 
 */
exports.run = async (client, queue) => {
    if (!queue.options.leaveOnEnd) return;
    try {
        await queue.metadata.channel.send("ℹ️ The queue is empty now. Disconnecting if still empty in 5 minutes.");
    } catch (_) { }
}