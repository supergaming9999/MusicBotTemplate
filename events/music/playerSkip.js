const { GuildQueue, Track, TrackSkipReason } = require("discord-player");
const MusicBot = require("../../classes/MusicBot");
const { EmbedBuilder } = require("@discordjs/builders");
const { Colors } = require("discord.js");

/**
 * Runs when a track is skipped for a specific reason or error.
 * @param {MusicBot} client 
 * @param {GuildQueue} queue 
 * @param {Track} track 
 * @param {TrackSkipReason} reason
 * @param {String} description
 */
exports.run = async (client, queue, track, reason, description) => {
    if (![
        TrackSkipReason.NoStream,
        TrackSkipReason.SEEK_OVER_THRESHOLD
    ].includes(reason)) return;

    try {
        await queue.metadata.channel.send(`⏭️ Skipped: **[${track.title}](${track.url})**\n⚠️ Reason: ${description}`);
    } catch (_) { }
}