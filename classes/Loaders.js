const fs = require('fs');
const { Player } = require('discord-player');
const { DefaultExtractors } = require("@discord-player/extractor");
const { YoutubeExtractor } = require('discord-player-youtube');
const MusicBot = require('./MusicBot');
const { REST, Routes } = require('discord.js');

/**
 * Class responsible for loading events, commands, and the music player.
 */
module.exports = class Loaders {
    /**
     * @param {MusicBot} client 
     */
    constructor(client) {
        this.client = client;
    }

    loadEvents() {
        const eventFiles = fs.readdirSync('./events/discord').filter(file => file.endsWith('.js'));

        for (const file of eventFiles) {
            const event = require(`../events/discord/${file}`);
            const name = file.split('.')[0];
            this.client.on(name, (...args) => event.run(this.client, ...args));
        }
    }

    loadMusicEvents() {
        const musicEventFiles = fs.readdirSync('./events/music').filter(file => file.endsWith('.js'));

        for (const file of musicEventFiles) {
            const event = require(`../events/music/${file}`);
            const name = file.split('.')[0];
            this.client.player.events.on(name, (...args) => event.run(this.client, ...args));
        }
    }

    loadCommands() {
        const commandDirs = fs.readdirSync('./commands').filter(dir => fs.lstatSync(`./commands/${dir}`).isDirectory());

        for (const dir of commandDirs) {
            const commandFiles = fs.readdirSync(`./commands/${dir}`).filter(file => file.endsWith('.js'));
            for (const file of commandFiles) {
                const command = require(`../commands/${dir}/${file}`);
                command.group = dir;
                this.client.commands.set(command.name, command);
            }
        }
    }

    async loadSlashCommands() {
        const { config } = this.client;

        if (isNaN(config.clientId)) return ["Your .env file needs a valid CLIENT_ID to register slash commands."];

        const slashCommands = this.client.commands
            .filter(command => !command.devOnly)
            .map(command => ({
                type: 1,
                contexts: [0],
                ...command
            }));

        const rest = new REST().setToken(config.token);

        try {
            await rest.put(
                !isNaN(config.guildId) ?
                    Routes.applicationGuildCommands(config.clientId, config.guildId) :
                    Routes.applicationCommands(config.clientId),
                { body: slashCommands }
            );
        } catch (error) {
            return ["Error registering slash commands:", error];
        }
        return 1;
    }

    async loadMusic() {
        try {
            const cookies = process.env.YT_COOKIE == 'OPTIONAL' ? "" : process.env.YT_COOKIE;
            this.client.player = new Player(this.client, {
                skipFFmpeg: false,
                ytdlOptions: {
                    quality: 'highestaudio',
                    highWaterMark: 1 << 25,
                    requestOptions: {
                        headers: {
                            'Cookie': cookies
                        }
                    }
                }
            });
            await this.client.player.extractors.loadMulti(DefaultExtractors);
            await this.client.player.extractors.register(YoutubeExtractor, {
                cookie: cookies,
                disableYTJSLog: true,
                sabrPlaybackOptions: {
                    enabledTrackTypes: 1
                },
                requestOptions: {
                    headers: {
                        'Cookie': cookies
                    }
                }
            });
        } catch (err) {
            return ['Error loading music player:', err];
        }
        return 1;
    }
}