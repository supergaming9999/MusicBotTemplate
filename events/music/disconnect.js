const { GuildQueue } = require("discord-player");
const MusicBot = require("../../classes/MusicBot");

/**
 * Runs when the bot is disconnected from a voice channel.
 * @param {MusicBot} client 
 * @param {GuildQueue} queue 
 */
exports.run = async (client, queue) => {
    try {
        await queue.metadata.channel.send(":eject: Disconnected from the voice channel.");
    } catch (_) { }
}