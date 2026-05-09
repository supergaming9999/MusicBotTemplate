const { GatewayIntentBits, Client, Collection } = require("discord.js");
const Loaders = require("./Loaders");
const { Player } = require("discord-player");

/**
 * Main bot class, extends the discord.js Client.
 * @extends Client
 */
module.exports = class MusicBot extends Client {
    constructor(options) {
        super({
            intents: [
                GatewayIntentBits.Guilds,
                GatewayIntentBits.GuildVoiceStates,
                GatewayIntentBits.GuildMessages,
                GatewayIntentBits.MessageContent,
                GatewayIntentBits.GuildMembers
            ],
            ...options
        });

        this.config = {
            token: process.env.TOKEN,
            clientId: process.env.CLIENT_ID,
            guildId: process.env.GUILD_ID,
            prefix: process.env.PREFIX,
            dev: process.env.DEV_ID == "YOUR_DISCORD_ID_HERE" ? null : process.env.DEV_ID,
            color: process.env.COLOR,
            nodeOptions: {
                pauseOnEmpty: true, // Pause if the voice channel is empty
                leaveOnStop: true, // Leave when manually stopped
                leaveOnStopCooldown: 60_000 * 5, // Time in milliseconds to wait before leaving when the queue is manually stopped (if leaveOnStop is true)
                leaveOnEnd: true, // Leave when the queue ends
                leaveOnEndCooldown: 60_000 * 5,
                leaveOnEmpty: false, // Leave if the voice channel is empty
                leaveOnEmptyCooldown: 60_000 * 10 // Ignored if leaveOnEmpty is false
            }
        };
        if (!this.config.token) {
            console.error('No token provided. Please set the TOKEN environment variable in the .env file.');
            process.exit(1);
        }

        this.commands = new Collection();
        this.player = new Player(this);
    }

    async start() {
        const loaders = new Loaders(this);
        loaders.loadEvents();
        console.log("Loaded events!");
        loaders.loadCommands();
        console.log("Loaded commands!");
        const slashLoadResult = await loaders.loadSlashCommands();
        if (slashLoadResult !== 1) {
            console.error(...slashLoadResult);
        } else {
            console.log("Loaded slash commands!");
        }
        const musicLoadResult = await loaders.loadMusic();
        if (musicLoadResult !== 1) {
            console.error(...musicLoadResult);
        } else {
            console.log("Loaded music player!");
            loaders.loadMusicEvents();
            console.log("Loaded music events!");
        }
        this.login(this.config.token);
    }
}