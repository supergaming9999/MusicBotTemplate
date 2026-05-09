const { Message, EmbedBuilder, ApplicationCommandOptionType, ChatInputCommandInteraction } = require("discord.js");
const MusicBot = require("../../classes/MusicBot");

module.exports = {
    name: "volume",
    description: "Change the playback volume.",
    aliases: ["v", "vol"],
    usage: "<0-200>",
    exampleUses: [
        "volume 75",
        "volume 150"
    ],
    priority: 1,
    options: [
        {
            name: "volume",
            description: "The new volume level for the music playback.",
            type: ApplicationCommandOptionType.Integer,
            required: false
        }
    ],
    /**
     * Get arguments for slash command and call run function.
     * @param {MusicBot} client 
     * @param {ChatInputCommandInteraction} interaction 
     */
    async slash(client, interaction) {
        const volume = interaction.options.getInteger("volume");
        await module.exports.run(client, interaction, volume ? [volume] : []);
    },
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
            return message.reply("⚠️ You need to be in the same voice channel as me to change the volume.");
        }
        const volume = parseInt(args[0]);
        if (isNaN(volume) || volume < 0 || volume > 200) {
            return message.reply("⚠️ Please provide a valid volume between 0 and 200. (The current volume is " + queue.node.volume + "%)");
        }
        queue.node.setVolume(volume);
        return message.reply(`🔊 Volume set to ${volume}%`);
    }
}