const { GuildQueue, Track } = require("discord-player");
const MusicBot = require("../../classes/MusicBot");
const { parseEmoji, EmbedBuilder, ActionRowBuilder, ButtonBuilder } = require("discord.js");

/**
 * Runs when multiple tracks are added to the queue.
 * @param {MusicBot} client 
 * @param {GuildQueue} queue 
 * @param {Track[]} tracks 
 */
exports.run = async (client, queue, tracks) => {
    let currentPage = 0;
    const embeds = generateSongsEmbeds(queue, tracks);

    const updateFooter = (embeds, page) => 
        embeds[page].setFooter({ text: embeds[page].data.footer.text + ` - ${page + 1}/${embeds.length} Pages`, iconURL: embeds[page].data.footer.icon_url });

    const updateButtons = (page, totalPages) => 
        new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId('tracks-previous')
                .setEmoji(parseEmoji('⬅️'))
                .setStyle('Primary')
                .setDisabled(page === 0),
            new ButtonBuilder()
                .setCustomId('tracks-stop')
                .setEmoji(parseEmoji('⏏️'))
                .setStyle('Secondary'),
            new ButtonBuilder()
                .setCustomId('tracks-next')
                .setEmoji(parseEmoji('➡️'))
                .setStyle('Primary')
                .setDisabled(page === totalPages - 1)
        );

    try {
        var queueMessage = await queue.metadata.channel.send({
            embeds: [updateFooter(embeds, currentPage)],
            components: embeds.length > 1 ? [
                updateButtons(currentPage, embeds.length)
            ] : []
        });
    } catch (_) { return; }

    if (embeds.length > 1) {
        const collector = queueMessage.createMessageComponentCollector({ time: 120_000 });

        collector.on('collect', async interaction => {
            if (interaction.user.id !== tracks[0].requestedBy.id) {
                return interaction.reply({ content: "You cannot interact with this button.", ephemeral: true });
            }
            if (interaction.customId === 'tracks-previous') {
                currentPage--;
            } else if (interaction.customId === 'tracks-next') {
                currentPage++;
            } else {
                return collector.stop();
            }
            currentPage = Math.max(0, Math.min(currentPage, embeds.length - 1));
            await interaction.update({ 
                embeds: [updateFooter(embeds, currentPage)],
                components: [
                    updateButtons(currentPage, embeds.length)
                ]
            });
        });

        collector.on('end', () => {
            queueMessage.edit({ components: [] });
        });
    }
}

function generateSongsEmbeds(queue, tracks) {
    const embeds = [];
    for (let i = 0; i < tracks.length; i += 10) {
        const current = tracks.slice(i, i + 10);
        const embed = new EmbedBuilder()
            .setColor("#27e700")
            .setAuthor({ name: "🎶 Added to Queue" })
            .setThumbnail(tracks[0].thumbnail)
            .setDescription(current.map((t, j) => `${i + j + 1}. **[${t.title}](${t.url})** - ${t.author}`).join("\n"))
            .setFooter({ text: `Added by ${tracks[0].requestedBy.tag}`, iconURL: tracks[0].requestedBy.displayAvatarURL() });
        embeds.push(embed);
    }
    return embeds;
}