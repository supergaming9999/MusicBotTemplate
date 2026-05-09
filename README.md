# MusicBotTemplate
Discord music bot template using discord-player

# Instructions

Make a copy of the ".env.example" file and name it ".env"

Go to the ".env" file and change the TOKEN to your discord bot's token which you can get at https://discord.com/developers/applications

If you want to register slash commands you need to enter the bot's ID as well in CLIENT_ID

If you want to test the slash commands in a specific server first you can enter the server's id in GUILD_ID

You can also change the prefix, color, and dev id to whatever you want

# Important
For this bot to work properly with YouTube you must give it [YouTube Cookies](https://www.reddit.com/r/youtubedl/wiki/cookies/)

If you have valid cookies you should enter them in the ".env" file in YT_COOKIE

# Setting Up:

1. Once you have downloaded and edited the files, make sure you have [Node.js](https://nodejs.org/en) installed, then in your console redirect to the folder with the bot, eg: `cd MusicBotTemplate`

2. Once you are there, to install dependencies, in your console execute: `npm install`

3. Then to start it once its done, in your console execute: `node index.js`