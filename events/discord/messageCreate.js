const { Message } = require("discord.js");
const MusicBot = require("../../classes/MusicBot");

/**
 * Runs when a message is sent.
 * @param {MusicBot} client 
 * @param {Message} message 
 */
exports.run = async (client, message) => {
    if (message.author.bot || !message.guild) return;

    const prefix = client.config.prefix;

    if (message.content === `<@${client.user.id}>`) {
        return message.channel.send(`My prefix is \`${prefix}\``);
    }

    if (!message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();

    message.label = commandName;
    message.prefix = prefix;

    const command = client.commands.get(commandName) ||
        client.commands.find(cmd => cmd.aliases && cmd.aliases.includes(commandName));

    if (!command) return;

    if (command.permissions) {
        const authorPerms = message.member.permissions;
        if (!authorPerms || !authorPerms.has(command.permissions, true)) return;
    }

    if (command.devOnly && client.config.dev != message.author.id) return;

    try {
        if (command.group === "music") {
            await client.player.context.provide({ guild: message.guild }, () => command.run(client, message, args));
        } else {
            await command.run(client, message, args);
        }
    } catch (error) {
        console.error(`Error executing command ${commandName}:`, error);
        message.reply("There was an error executing that command.").catch(console.error);
    }
}