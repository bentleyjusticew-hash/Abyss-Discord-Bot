# Abyss Discord Bot

Abyss Bot provides built-in help and Abyss Launcher community tools. It does **not** use OpenAI or require an OpenAI API key.

## Features

- /ask — Built-in keyword-based answers for common Abyss questions (no AI/API).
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
- A host that can run a persistent Node.js process.

## Private environment variables

Set these in your hosting dashboard. Do not put real values in GitHub.

| Variable | Required | Purpose |
|---|---|---|
| DISCORD_TOKEN | Yes | Discord bot token |
| WELCOME_CHANNEL_ID | No | Channel for welcome messages |
| ANNOUNCEMENT_CHANNEL_ID | No | Default channel for /announce |

**OPENAI_API_KEY is not used and does not need to be configured.** Remove any old OPENAI_API_KEY environment entry from your hosting panel.

Never share your Discord token in chat, source code, screenshots, or public repositories. If it is exposed, regenerate it.

## Discord setup

1. In the Discord Developer Portal, open your application and add a Bot user if needed.
2. Copy the bot token into your host's private DISCORD_TOKEN secret. Never paste it into this repository.
3. Under OAuth2 > URL Generator, select the bot and applications.commands scopes.
4. Grant View Channels, Send Messages, Embed Links, and Read Message History.
5. Open the generated invite URL and add the bot to your server.
6. In Bot settings, enable **Server Members Intent** for the optional welcome-message feature. Set WELCOME_CHANNEL_ID in the host if you want welcome messages. The bot also needs access to that channel.

Slash commands register globally when the bot starts. Newly registered global commands may take a little time to appear.

## Deploy

1. Connect this GitHub repository to your Node.js host.
2. Set the start command to npm start.
3. Use Node.js 20 or newer.
4. Add only DISCORD_TOKEN as a required secret. Optional channel IDs can be added if needed.
5. Deploy and check logs for the message "Abyss Bot online".

GitHub stores the code; it does not run the bot. A separate host must run the process. Free hosting plans may have usage limits or change their terms.

## Notes

- /ask uses local keyword matching and does not call an AI service.
- Release details are fetched from the public GitHub Releases API for bentleyjusticew-hash/Abyss-launcher.
- Download links point to the configured Abyss Launcher release assets. Update them if the asset names change.
