const { ChatInputCommandInteraction } = require("discord.js");
const MusicBot = require("../../classes/MusicBot");


/**
 * Runs when a slash command interaction is received.
 * @param {MusicBot} client 
 * @param {ChatInputCommandInteraction} interaction 
 */
exports.run = async (client, interaction) => {
    if (!interaction.isCommand()) return;

    const command = client.commands.get(interaction.commandName);
    if (!command) return;

    interaction.label = interaction.commandName;
    interaction.prefix = "/";
    interaction.author = interaction.user;
    interaction.react = interaction.replied ? interaction.followUp : interaction.reply;

    const runCommand = "slash" in command ? command.slash : command.run;

    try {
        if (command.group === "music") {
            await client.player.context.provide({ guild: interaction.guild }, () => runCommand(client, interaction, []));
        } else {
            await runCommand(client, interaction, []);
        }
    } catch (error) {
        console.error(`Error executing slash command ${command.name}:`, error);
        await interaction.reply({ content: "There was an error executing this command.", ephemeral: true });
    }
}