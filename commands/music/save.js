const { Message, EmbedBuilder } = require("discord.js");
const MusicBot = require("../../classes/MusicBot");
const { useQueue } = require("discord-player");

module.exports = {
    name: "save",
    description: "Send the currently playing song to your dms.",
    aliases: ["dm"],
    priority: 1,
    /**
     * @param {MusicBot} client 
     * @param {Message} message 
     * @param {String[]} args 
     */
    async run(client, message, args) {
        const queue = useQueue(message.guild.id);
        if (!queue?.currentTrack) {
            return message.reply("⚠️ There are no songs currently playing to save.");
        }
        const track = queue.currentTrack;
        const embed = new EmbedBuilder()
            .setColor(client.config.color)
            .setAuthor({
                name: track.title,
                url: track.url
            })
            .setThumbnail(track.thumbnail || null)
            .setDescription(`Artist: ${track.author}${track.playlist ? `\nPlaylist: [${track.playlist.title}](${track.playlist.url})` : ""}${track.bridgedTrack ? `\nBridged: [${track.bridgedTrack.title}](${track.bridgedTrack.url}) - ${track.bridgedTrack.author}` : ""}\nLength: ${track.duration}`)
            .setFooter({ text: `Added from ${message.guild.name}`, iconURL: message.guild.iconURL() });
        await message.author.send({ embeds: [embed] });
        return message.react("👍");
    }
}