const { ActivityType } = require("discord.js");
const MusicBot = require("../../classes/MusicBot");

/**
 * Runs after the bot logs in.
 * @param {MusicBot} client 
 */
exports.run = async (client) => {
    console.log(`Logged in as ${client.user.tag}!`);
    client.user.setActivity(`${client.config.prefix}play`, { type: ActivityType.Listening });
}