const { Message, EmbedBuilder, ApplicationCommandOptionType, ChatInputCommandInteraction } = require("discord.js");
const MusicBot = require("../../classes/MusicBot");
const { useQueue } = require("discord-player");

module.exports = {
    name: "move",
    description: "Move a song to a different position in the queue.",
    usage: "<current position> <new position>",
    exampleUses: [
        "move 3 1",
        "move 5 2"
    ],
    priority: 1,
    options: [
        {
            name: "current",
            description: "The current position of the song in the queue.",
            type: ApplicationCommandOptionType.Integer,
            required: true
        },
        {
            name: "new",
            description: "The new position for the song in the queue.",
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
        const currentInput = interaction.options.getInteger("current", true);
        const newInput = interaction.options.getInteger("new", true);
        await module.exports.run(client, interaction, [currentInput, newInput]);
    },
    /**
     * @param {MusicBot} client 
     * @param {Message} message 
     * @param {String[]} args 
     */
    async run(client, message, args) {
        if (message.member.voice.channelId !== message.guild.members.me.voice.channelId) {
            return message.reply("⚠️ You need to be in the same voice channel as me to move a song in the queue.");
        }

        const queue = useQueue(message.guild.id);
        if (!queue?.tracks?.size) {
            return message.reply("⚠️ There are no songs in the queue to move.");
        }

        if (args.length < 2 || isNaN(args[0]) || isNaN(args[1])) {
            return message.reply(`⚠️ Usage: \`${message.prefix}move <current position> <new position>\``);
        }

        const currentPosition = parseInt(args[0]) - 2;
        const newPosition = parseInt(args[1]) - 2;
        if ([currentPosition, newPosition].includes(-1)) {
            return message.reply("⚠️ You cannot move the currently playing song.");
        }
        if (currentPosition < 0 || currentPosition >= queue.tracks.size) {
            return message.reply("⚠️ The first specified position is out of range of the queue.");
        }
        if (newPosition < 0 || newPosition >= queue.tracks.size) {
            return message.reply("⚠️ The second specified position is out of range of the queue.");
        }
        const track = queue.tracks.at(currentPosition);
        queue.moveTrack(track, newPosition);
        return message.reply(`✅ Moved **[${track.title}](${track.url})** to position ${newPosition + 2} in the queue.`);
    }
}