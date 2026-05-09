const { Message, EmbedBuilder, ApplicationCommandOptionType, ChatInputCommandInteraction } = require("discord.js");
const MusicBot = require("../../classes/MusicBot");
const { useQueue } = require("discord-player");

module.exports = {
    name: "remove",
    description: "Remove a song from the queue.",
    usage: "<song position>",
    exampleUses: [
        "remove 3",
        "remove 5"
    ],
    priority: 1,
    options: [
        {
            name: "position",
            description: "The position of the song to remove from the queue.",
            type: ApplicationCommandOptionType.Integer,
            required: true
        }
    ],
    /**
     * Get arguments for slash command and call run function.
     * @param {MusicBot} client 
     * @param {ChatInputCommandInteraction} interaction 
     */
    async slash(client, interaction) {
        const position = interaction.options.getInteger("position", true);
        await module.exports.run(client, interaction, [position]);
    },
    /**
     * @param {MusicBot} client 
     * @param {Message} message 
     * @param {String[]} args 
     */
    async run(client, message, args) {
        if (message.member.voice.channelId !== message.guild.members.me.voice.channelId) {
            return message.reply("⚠️ You need to be in the same voice channel as me to remove a song from the queue.");
        }

        const queue = useQueue(message.guild.id);
        if (!queue?.tracks?.size) {
            return message.reply("⚠️ There are no songs in the queue to remove.");
        }

        if (args.length === 0 || isNaN(args[0])) {
            return message.reply(`⚠️ Usage: \`${message.prefix}remove <song position>\``);
        }

        const position = parseInt(args[0]) - 2;
        if (position === -1) {
            return message.reply("⚠️ You cannot remove the currently playing song. Use the skip command to skip it.");
        }
        if (position < 0 || position >= queue.tracks.size) {
            return message.reply("⚠️ The specified position is out of range of the queue.");
        }
        const track = queue.tracks.at(position);
        queue.removeTrack(track);
        return message.reply(`❌ Removed **${track.title}** from the queue.`);
    }
}