const { DiscordRequest } = require('./utils');

async function deploy() {
  console.log(' Deploying Hangman Pro...');
  try {
    await DiscordRequest.registerCommands();
    console.log('✅ Deployment completed successfully!');
  } catch (err) {
    console.error(' Deployment failed:', err);
    process.exit(1);
  }
}

deploy();
