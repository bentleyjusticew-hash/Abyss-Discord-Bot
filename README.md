# Abyss Discord Bot

Abyss Bot combines **Abyss AI** support with **Abyss Manager** release tools.

## Features

- /ask — Ask Abyss AI using the OpenAI API.
- /help — List commands.
- /download — Official Android and Windows downloads.
- /version — Check the latest GitHub release.
- /updates — Show the latest release notes.
- /faq — Quick installation and troubleshooting answers.
- /support — Explain how to report an issue safely.
- /announce — Administrator-only announcements.
- Optional welcome messages when a member joins.

## Requirements

- Node.js 20 or newer.
- A Discord application with a bot user.
- An OpenAI API key with API billing configured separately from ChatGPT.
- A host that can run a persistent Node.js process.

## Private environment variables

Set these in your hosting dashboard. Do not put real values in GitHub.

| Variable | Required | Purpose |
|---|---|---|
| DISCORD_TOKEN | Yes | Discord bot token |
| OPENAI_API_KEY | Yes | OpenAI API key for /ask |
| WELCOME_CHANNEL_ID | No | Channel for welcome messages |
| ANNOUNCEMENT_CHANNEL_ID | No | Default channel for /announce |

Never share tokens or API keys in chat, source code, screenshots, or public repositories. If a token is exposed, regenerate it.

## Discord setup

1. In the Discord Developer Portal, open your application and add a Bot user if needed.
2. Copy the bot token into your host's private DISCORD_TOKEN secret. Never paste it into this repository.
3. Under OAuth2 > URL Generator, select the bot and applications.commands scopes.
4. Grant View Channels, Send Messages, Embed Links, and Read Message History.
5. Open the generated invite URL and add the bot to your server.
6. In Bot settings, enable **Server Members Intent** because this version requests it for the optional welcome-message feature. Set WELCOME_CHANNEL_ID in the host to the welcome channel ID if you want welcome messages. The bot also needs access to that channel.

Slash commands register globally when the bot starts. Newly registered global commands may take a little time to appear.

## Deploy

1. Create a Node.js service in your host and connect this GitHub repository.
2. Set the start command to npm start.
3. Use Node.js 20 or newer.
4. Add DISCORD_TOKEN and OPENAI_API_KEY in the host's private environment/secrets settings.
5. Deploy and check logs for the message "Abyss Bot online".

GitHub stores the code; it does not run the bot. A separate host must run the process. Free hosting plans may have usage limits or change their terms.

## Local testing

Run npm install, then set the environment variables and run npm start. Keep any local .env file private and never commit it.

## Notes

- /ask uses the OpenAI API and may incur usage charges. ChatGPT subscriptions do not include API usage.
- Release details are fetched from the public GitHub Releases API for bentleyjusticew-hash/Abyss-launcher.
- Download links point to the configured Abyss Launcher release assets. Update them if the asset names change.
