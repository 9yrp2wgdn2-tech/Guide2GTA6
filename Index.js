const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`guide2GTA6 est connecté !`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  if (message.content.toLowerCase().includes('gta 6')) {
    message.reply("🎮 Je suis guide2GTA6 ! Pose-moi tes questions sur GTA 6.");
  }
});

client.login(process.env.DISCORD_TOKEN);
