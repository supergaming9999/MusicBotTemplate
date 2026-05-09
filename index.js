require('dotenv').config({ quiet: true, path: ".env" });
const MusicBot = require('./classes/MusicBot');

const client = new MusicBot();
client.start();