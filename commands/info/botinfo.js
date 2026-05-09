const MusicBot = require("../../classes/MusicBot");
const Util = require("../../classes/Util");
const { version } = require("../../package.json");
const { EmbedBuilder, Message, InteractionContextType } = require("discord.js");

module.exports = {
    name: "botinfo",
    description: "Display information about the bot.",
    contexts: [
        InteractionContextType.Guild,
        InteractionContextType.BotDM
    ],
    /**
     * @param {MusicBot} client 
     * @param {Message} message 
     * @param {String[]} args 
     */
    async run(client, message, args) {

        const developer = await client.users.fetch(client.config.dev || "708107242888626186");

        const botInfoEmbed = new EmbedBuilder()
            .setTitle(`${client.user.username} Information`)
            .setThumbnail(client.user.displayAvatarURL())
            .setColor(client.config.color)
            .addFields(
                { name: "Bot Version", value: `v${version}`, inline: true },
                { name: "Node.js Version", value: process.version, inline: true },
                { name: "Discord.js Version", value: `v${require("discord.js").version}`, inline: true },
                { name: "Uptime", value: `${Util.toReadableDuration(client.uptime)}`, inline: false },
                { name: "Servers", value: `${client.guilds.cache.size}`, inline: true },
                { name: "Commands", value: `${client.commands.filter(c => !c.devOnly).size}`, inline: true }
            )
            .setFooter({
                text: `Made by ${developer.tag}`,
                iconURL: developer.displayAvatarURL()
            });

        return message.reply({ embeds: [botInfoEmbed] });
    }
}