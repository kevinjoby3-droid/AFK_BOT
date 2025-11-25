const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'zoxy123456.aternos.me',
  port: 37020,
  username: 'AFK_BOT'
});

bot.on('spawn', () => {
  console.log('Bot spawned');
  // Add any additional logic here
});

bot.on('error', err => console.log('Error: ', err));
