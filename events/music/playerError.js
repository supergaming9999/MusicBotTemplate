const { GuildQueue } = require("discord-player");
const MusicBot = require("../../classes/MusicBot");

/**
 * Runs when an error occurs in the audio player.
 * @param {MusicBot} client 
 * @param {GuildQueue} queue 
 * @param {Error} error 
 */
exports.run = async (client, queue, error) => {
    console.error(`⚠️ An error occurred in the audio player:`, error);
}