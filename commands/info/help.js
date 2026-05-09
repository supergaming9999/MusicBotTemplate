const { Message, EmbedBuilder, ApplicationCommandOptionType, ChatInputCommandInteraction, InteractionContextType } = require("discord.js");
const MusicBot = require("../../classes/MusicBot");

module.exports = {
    name: "help",
    description: "Display a list of commands or detailed info about a specific command.",
    usage: "[command name]",
    aliases: ["h", "commands"],
    exampleUses: [
        "help",
        "help play"
    ],
    contexts: [
        InteractionContextType.Guild,
        InteractionContextType.BotDM
    ],
    options: [
        {
            name: "command",
            description: "See more information on a specific command.",
            type: ApplicationCommandOptionType.String,
            required: false
        }
    ],
    /**
     * Get arguments for slash command and call run function.
     * @param {MusicBot} client 
     * @param {ChatInputCommandInteraction} interaction 
     */
    async slash(client, interaction) {
        const command = interaction.options.getString("command");
        await module.exports.run(client, interaction, command ? [command] : []);
    },
    /**
     * @param {MusicBot} client 
     * @param {Message} message 
     * @param {String[]} args 
     */
    async run(client, message, args) {
        const prefix = client.config.prefix;
        const commandName = args[0] ? args[0].toLowerCase().replace(/[<>\[\]]/g, "") : args[0];
        const command = client.commands.get(commandName) || client.commands.find(cmd => cmd.aliases && cmd.aliases.includes(commandName));

        if (command) {
            return message.reply({ embeds: [
                new EmbedBuilder()
                    .setColor(client.config.color)
                    .setAuthor({
                        name: client.user.username,
                        iconURL: client.user.displayAvatarURL()
                    })
                    .setTitle(`${prefix}${command.name}`)
                    .setDescription(`**Description:** ${command.description}${command.aliases ? `\n**Aliases:** ${command.aliases.join(", ")}` : ""}${command.usage ? `\n**Usage:** \`${prefix}${command.name} ${command.usage}\`` : ""}${command.exampleUses ? `\n**Example Uses:**\n${command.exampleUses.map(use => `\`${prefix}${use}\``).join("\n")}` : ""}`)
            ] });
        }

        const commands = client.commands.filter(cmd => !cmd.devOnly).sort((a, b) => (b.priority || 0) - (a.priority || 0));

        var helpEmbed = new EmbedBuilder()
            .setTitle(`${client.user.username} Help`)
            .setThumbnail(client.user.displayAvatarURL())
            .setColor(client.config.color)
            .setFooter({
                text: `Use ${prefix}help <command> for more info`,
                iconURL: message.author.displayAvatarURL()
            });

        let txt = ``;
        let index = 0;
        let mainIndex = 0;

        commands.forEach((cmd) => {
            index += 1;
            txt += `${prefix}**${cmd.name}**\n`;
            if (index % 10 == 0 || index === commands.size) {
                mainIndex += 1;
                helpEmbed.addFields({ name: mainIndex == 1 ? `${commands.size} Commands` : "\u200B", value: txt, inline: true });
                txt = ``;
            }
        });

        return message.reply({ embeds: [helpEmbed] });
    }
}