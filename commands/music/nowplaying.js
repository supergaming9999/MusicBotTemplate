const { Message, ChatInputCommandInteraction } = require("discord.js");
const MusicBot = require("../../classes/MusicBot");
const { EmbedBuilder } = require("discord.js");

module.exports = {
    name: "nowplaying",
    description: "Show the currently playing song.",
    aliases: ["np", "playing"],
    priority: 2,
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
            return message.reply("⚠️ You need to be in the same voice channel as me to see the currently playing song.");
        }
        const track = queue.currentTrack;
        const embed = new EmbedBuilder()
            .setColor(client.config.color)
            .setAuthor({ name: `🎶 Currently ${queue.node.isPaused() ? "Paused" : "Playing"}` })
            .setThumbnail(track.thumbnail)
            .setDescription(`### **[${track.title}](${track.url})** - ${track.author}${track.playlist ? `\nPlaylist: [${track.playlist.title}](${track.playlist.url})` : ""}${track.bridgedTrack ? `Bridged: [${track.bridgedTrack.title}](${track.bridgedTrack.url}) - ${track.bridgedTrack.author}` : ""}\n${queue.node.createProgressBar({ timecodes: true, queue: false })}`)
            .setFooter({ text: `Requested by ${track.requestedBy.username}`, iconURL: track.requestedBy.displayAvatarURL() });
        return message.reply({ embeds: [embed] });
    }
}