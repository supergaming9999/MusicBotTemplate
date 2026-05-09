const { Client, Message, GuildMember, EmbedBuilder, ChannelType, time } = require("discord.js");
const Util = require("../../classes/Util");
const { useQueue } = require("discord-player");

module.exports = {
  devOnly: true,
  name: "eval",
  description: "Code evaluation for my dev",
  /**
   * @param {Client} client 
   * @param {Message} message 
   * @param {String[]} args 
   * @param {{
   *  guildConfig: DB.SQLGuild,
   * }} data
   */
  run: async (client, message, args, data) => {
    try {
        var res = eval(args.join(' '));
        var txt = `${res}`;
        if (txt != "[object Promise]")
            message.reply(`\`\`\`js\n${txt == "[object Object]" ? txt + '\n' + JSON.stringify(res) : res}\n\`\`\``)
                .catch(e => message.reply(`\`${e}\``));
        else
            message.react("👍");
    } catch (error) {
        console.error("Eval error:", error);
        return message.reply(`\`${error}\``);
    }
  }
}