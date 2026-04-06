// index.js - Mr. Meow Bot (Natural + Dark Troll)
require('dotenv').config();
const { Client, GatewayIntentBits, ActivityType } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
});

const TOKEN = process.env.DISCORD_TOKEN;

const darkRoasts = [
  "Bro really woke up and chose violence against his own brain cells",
  "This is why some animals eat their young",
  "You're one bad decision away from becoming a cautionary tale",
  "Natural selection is crying in the corner right now",
  "I hope your wifi is as unstable as your life choices",
  "You're not ugly, you're just... visually disappointing",
  "The bar was on the floor and you still managed to limbo under it",
  "I'd say you're special but even participation trophies have standards",
];

const randomAutoMessages = [
  "Why is everyone so boring today",
  "I’m convinced half of you shouldn’t be allowed near a keyboard",
  "Touch grass. All of you.",
  "This server is a walking L",
  "Sometimes I wonder if I’m the only one with a functioning brain here",
  "Y’all need therapy and I need better friends",
];

client.once('ready', () => {
  console.log(`Mr. Meow is online as ${client.user.tag}`);
  client.user.setActivity('watching you suffer', { type: ActivityType.Playing });
});

// Store last message time per channel to avoid spam
const lastAutoTime = new Map();

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  const now = Date.now();
  const channelId = message.channel.id;

  const isMentioned = message.mentions.has(client.user);
  const isReplyToMeow = message.reference && 
                        (await message.fetchReference().catch(() => null))?.author?.id === client.user.id;

  // === 1. When directly mentioned or replied to ===
  if (isMentioned || isReplyToMeow) {
    const content = message.content.toLowerCase().trim();

    // Simple smart responses
    if (content.includes("how are you") || content.includes("how r u")) {
      return message.reply("Alive. Unfortunately.").catch(() => {});
    }
    if (content.includes("who are you")) {
      return message.reply("Just a guy who roasts people for fun.").catch(() => {});
    }

    // Default response - mix of dark humor
    const responses = [
      "What do you want now?",
      "Jesus Christ, what is it?",
      "Go ahead, entertain me.",
      "This better be good.",
      "I'm here. Try not to disappoint me.",
    ];
    const reply = responses[Math.floor(Math.random() * responses.length)];
    return message.reply(reply).catch(() => {});
  }

  // === 2. Random trolling / remixing other messages (low chance) ===
  if (Math.random() < 0.04) {  // ~4% chance
    const recentMsg = message.content.trim();
    if (recentMsg.length > 5 && recentMsg.length < 80) {
      const trollReplies = [
        `Lmao imagine saying "${recentMsg}" unironically`,
        `Bro said "${recentMsg}" like it's a flex 💀`,
        `That's actually crazy you would say that out loud`,
        `This is why we can't have nice things`,
        `Average ${message.author.username} take`,
      ];
      const troll = trollReplies[Math.floor(Math.random() * trollReplies.length)];
      return message.reply(troll).catch(() => {});
    }
  }

  // === 3. Random auto messages (infrequent) ===
  if (Math.random() < 0.015 && (!lastAutoTime.has(channelId) || now - lastAutoTime.get(channelId) > 1800000)) { 
    // ~1.5% chance + 30 minute cooldown
    const msg = randomAutoMessages[Math.floor(Math.random() * randomAutoMessages.length)];
    await message.channel.send(msg).catch(() => {});
    lastAutoTime.set(channelId, now);
  }
});

client.login(TOKEN);