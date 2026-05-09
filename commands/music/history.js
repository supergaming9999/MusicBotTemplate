const { Message, ActionRowBuilder, EmbedBuilder, ButtonBuilder, Colors, MessageFlags, SectionBuilder, ThumbnailBuilder, ContainerBuilder, resolveColor, SeparatorBuilder, TextDisplayBuilder, ApplicationCommandOptionType, ChatInputCommandInteraction } = require("discord.js");
const MusicBot = require("../../classes/MusicBot");
const { Track, GuildQueue } = require("discord-player");
const Util = require("../../classes/Util");

module.exports = {
    name: "history",
    description: "Show the list of previously played songs.",
    aliases: ["hy", "hist"],
    usage: "[play/add] [song position]",
    exampleUses: [
        "history",
        "history play 5",
        "history add 3"
    ],
    priority: 2,
    options: [
        {
            name: "play",
            description: "Play a song from the history using its position in the history list.",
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
        const query = interaction.options.getInteger("play");
        await module.exports.run(client, interaction, query ? ["play", query] : []);
    },
    /**
     * @param {MusicBot} client 
     * @param {Message} message 
     * @param {String[]} args 
     */
    async run(client, message, args) {
        const player = client.player;
        const queue = player.nodes.get(message.guild);

        const embed = new EmbedBuilder()
            .setColor(client.config.color)
            .setTitle(`${message.guild.name} History - 0 Songs`)
            .setThumbnail(message.guild.iconURL({ size: 1024, dynamic: true }))
            .setDescription("The history is empty.")
            .setFooter({ text: "History - 0 Pages" });

        if (!queue || queue.history.isEmpty()) return message.reply({ embeds: [embed] });

        if (args.length > 0 && ['play', 'add'].includes(args[0].toLowerCase())) {
            const track = queue.history.tracks.at(parseInt(args[1]) - 1);
            if (!track) {
                return message.reply({ embeds: [
                    new EmbedBuilder()
                        .setColor(Colors.Red)
                        .setDescription("Invalid song position in history.")
                ] });
            }
            queue.addTrack(track);
            queue.metadata.shuffled = false;
            return message.reply({ embeds: [
                new EmbedBuilder()
                    .setColor(client.config.color)
                    .setDescription(`☑️ Added **[${track.title}](${track.url})** from history to queue.`)
            ] });
        }
        
        const tracks = queue.history.tracks.toArray();

        let currentPage = 0;
        const embeds = generateHistoryEmbeds(message, tracks, queue);

        const updateButtons = (page, totalPages) => 
            new ActionRowBuilder().addComponents(
                new ButtonBuilder()
                    .setCustomId('history-previous')
                    .setEmoji({
                        name: 'arrowleft',
                        id: '1468300601367593225',
                        animated: false
                    })
                    .setStyle('Primary')
                    .setDisabled(page === 0),
                new ButtonBuilder()
                    .setCustomId('history-stop')
                    .setEmoji({
                        name: 'stop',
                        id: '1468300692975386708',
                        animated: false
                    })
                    .setStyle('Secondary'),
                new ButtonBuilder()
                    .setCustomId('history-next')
                    .setEmoji({
                        name: 'arrowright',
                        id: '1468300674293960786',
                        animated: false
                    })
                    .setStyle('Primary')
                    .setDisabled(page === totalPages - 1)
            );

        let buttons = embeds.length > 1 ? updateButtons(currentPage, embeds.length) : null;

        const queueMessage = await message.reply({
            embeds: [embeds[0]],
            components: buttons ? [buttons] : []
        });

        if (embeds.length > 1) {
            const collector = queueMessage.createMessageComponentCollector({ time: 120_000 });

            collector.on('collect', async interaction => {
                if (interaction.user.id !== message.author.id) {
                    return interaction.reply({ content: "You cannot interact with this button.", ephemeral: true });
                }
                if (interaction.customId === 'history-previous') {
                    currentPage--;
                } else if (interaction.customId === 'history-next') {
                    currentPage++;
                } else {
                    return collector.stop();
                }
                currentPage = Math.max(0, Math.min(currentPage, embeds.length - 1));
                await interaction.update({
                    embeds: [embeds[currentPage]],
                    components: [updateButtons(currentPage, embeds.length)]
                });
            });

            collector.on('end', () => {
                queueMessage.edit({ embeds: [embeds[currentPage]], components: [] });
            });
        }
    }
}

/**
 * Generate an array of discord embeds for the history.
 * @param {Message} message 
 * @param {Track[]} tracks 
 * @param {GuildQueue} queue
 */
function generateHistoryEmbeds(message, tracks, queue) {
    const embeds = [];
    let k = 5;
    let embedCount = 1;

    for (let i = 0; i < tracks.length; i += 5) {
        const current = tracks.slice(i, k);
        let j = i;
        k += 5;

        const historyString = current.map((track, i, arr) => {
            return `**${++j}.** **[${track.title}](${track.url})** - ${track.author}\n> Added by ${track.requestedBy}\n> \`[${Util.formatTimestamp(track.durationMS)}]\``;
        });

        const embed = new EmbedBuilder()
            .setColor(message.client.config.color)
            .setAuthor({ name: `${message.guild.name} History - ${tracks.length} Songs`, iconURL: message.guild.iconURL() })
            .setDescription(historyString.join("\n"))
            .setFooter({ text: `Page ${embedCount} of ${Math.ceil(tracks.length / 5)}` });
        
        embeds.push(embed);
        embedCount++;
    }

    return embeds;
}