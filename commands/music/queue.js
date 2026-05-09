const { Message, ActionRowBuilder, EmbedBuilder, ButtonBuilder, ContainerBuilder, SectionBuilder, TextDisplayBuilder, ThumbnailBuilder, SeparatorBuilder, MessageFlags } = require("discord.js");
const MusicBot = require("../../classes/MusicBot");
const { Track, GuildQueue } = require("discord-player");
const Util = require("../../classes/Util");
const { resolveColor } = require("discord.js");

module.exports = {
    name: "queue",
    description: "Show the list of songs in the queue.",
    aliases: ["q"],
    priority: 2,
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
            .setAuthor({
                name: `${message.guild.name} Queue - 0 Songs`,
                iconURL: message.guild.iconURL()
            })
            .setDescription("The queue is empty.\n> Add a song to the queue by using the `play` command.")
            .setFooter({ text: "0 Pages" });

        if (!queue?.currentTrack) return message.reply({ embeds: [embed] });
        
        const tracks = queue.tracks.toArray();

        let currentPage = 0;
        const embeds = generateQueueEmbeds(message, tracks, queue);

        const updateButtons = (page, totalPages) => 
            new ActionRowBuilder().addComponents(
                new ButtonBuilder()
                    .setCustomId('queue-previous')
                    .setEmoji({
                        name: 'arrowleft',
                        id: '1468300601367593225',
                        animated: false
                    })
                    .setStyle('Primary')
                    .setDisabled(page === 0),
                new ButtonBuilder()
                    .setCustomId('queue-stop')
                    .setEmoji({
                        name: 'stop',
                        id: '1468300692975386708',
                        animated: false
                    })
                    .setStyle('Secondary'),
                new ButtonBuilder()
                    .setCustomId('queue-next')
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
                if (interaction.customId === 'queue-previous') {
                    currentPage--;
                } else if (interaction.customId === 'queue-next') {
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
 * Generate an array of discord embeds for the queue.
 * @param {Message} message 
 * @param {Track[]} tracks 
 * @param {GuildQueue} queue
 * @returns {EmbedBuilder[]} embeds
 */
function generateQueueEmbeds(message, tracks, queue) {
    const embeds = [];
    let k = 5;
    let embedCount = 1;
    const playing = queue.currentTrack;

    const queueEmbed = new EmbedBuilder()
        .setColor(queue.isPlaying() ? message.client.config.color : "Red")
        .setAuthor({ name: `${message.guild.name} Queue - ${tracks.length + 1} Songs`, iconURL: message.guild.iconURL() })
        .setThumbnail(playing.thumbnail || null)
        .setDescription(`**Now Playing:**\n**[${playing.title}](${playing.url})** - ${playing.author}\n> Added by ${playing.requestedBy}\n> \`[${queue.node.getTimestamp().current.label}/${queue.node.getTimestamp().total.label}]\``);
    
    if (tracks.length > 0) {
        for (let i = 0; i < tracks.length; i += 5) {
            const current = tracks.slice(i, k);
            let j = i;
            k += 5;

            const queueString = current.map((track, i, arr) => {
                return `**${++j + 1}.** **[${track.title}](${track.url})** - ${track.author}\n> Added by ${track.requestedBy}\n> \`[${Util.formatTimestamp(track.durationMS)}]\``;
            });

            const embed = new EmbedBuilder(queueEmbed.data)
                .setDescription((embedCount === 1 ? queueEmbed.data.description + "\n\n**Up Next:**\n" : "") + queueString.join("\n"))
                .setFooter({ text: `Page ${embedCount} of ${Math.ceil(tracks.length / 5)}` });
            
            embeds.push(embed);
            embedCount++;
        }
    } else {
        embeds.push(queueEmbed);
    }

    return embeds;
}