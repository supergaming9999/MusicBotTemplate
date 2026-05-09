const { Message, EmbedBuilder, ApplicationCommandOptionType, ChatInputCommandInteraction } = require("discord.js");
const MusicBot = require("../../classes/MusicBot");

module.exports = {
    name: "play",
    description: "Play a song in the voice channel.",
    usage: "[song name or URL]",
    aliases: ["p"],
    exampleUses: [
        "play",
        "play Never Gonna Give You Up",
        "play https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    ],
    priority: 3,
    options: [
        {
            name: "query",
            description: "The song name or URL to play.",
            type: ApplicationCommandOptionType.String,
            required: true
        }
    ],
    /**
     * Get arguments for slash command and call run function.
     * @param {MusicBot} client 
     * @param {ChatInputCommandInteraction} interaction 
     */
    async slash(client, interaction) {
        const query = interaction.options.getString("query", true);
        await module.exports.run(client, interaction, [query]);
    },
    /**
     * @param {MusicBot} client 
     * @param {Message} message 
     * @param {String[]} args 
     */
    async run(client, message, args) {
        const player = client.player;

        const voiceChannel = message.member.voice.channel;
        if (!voiceChannel) return message.reply("⚠️ You need to be in a voice channel to play music!");

        const query = args.join(" ");
        if (!query) return message.reply("⚠️ Please provide a song name or URL to play in your command.");

        try {
            const progressMessage = await message.reply("Searching...");

            const playerOptions = {
                requestedBy: message.author,
                nodeOptions: {
                    metadata: message,
                    ...client.config.nodeOptions
                },
                connectionOptions: {
                    deaf: true
                }
            };

            let searchResult = await player.search(query, playerOptions);

            if (searchResult.isEmpty()) {
                return progressMessage.edit("⚠️ I couldn't find any results for your request!");
            }
            
            await player.play(voiceChannel, searchResult, playerOptions);

            const result = searchResult.hasPlaylist() ? searchResult.playlist : searchResult.tracks[0];
            
            await progressMessage.edit(searchResult.playlist ? `☑️ Added playlist to queue: **${result.title || result.author?.name || result.author}**` : `☑️ Added track to queue: **${searchResult.tracks[0]}**`);
        } catch (error) {
            console.error("Error playing track:", error);
            return message.reply("⚠️ An error occurred with your request! Maybe Try again!").catch(() => {});
        }
    }
}