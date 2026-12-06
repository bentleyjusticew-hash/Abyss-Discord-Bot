# Abyss Discord Bot

Abyss Bot provides built-in help and Abyss Launcher community tools. It runs without any external AI service.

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
| GUILD_ID | No | Your Discord server ID; enables near-instant server-specific slash commands |
| ENABLE_WELCOME_MESSAGES | No | Set to true only if Server Members Intent is enabled in the Developer Portal |
| WELCOME_CHANNEL_ID | No | Channel for welcome messages (requires ENABLE_WELCOME_MESSAGES=true) |
| ANNOUNCEMENT_CHANNEL_ID | No | Default channel for /announce |

Only the Discord bot token is required. Remove any obsolete AI-related environment entries from your hosting panel.

Never share your Discord token in chat, source code, screenshots, or public repositories. If it is exposed, regenerate it.

## Discord setup

1. In the Discord Developer Portal, open your application and add a Bot user if needed.
2. Copy the bot token into your host's private DISCORD_TOKEN secret. Never paste it into this repository.
3. Under OAuth2 > URL Generator, select the bot and applications.commands scopes.
4. Grant View Channels, Send Messages, Embed Links, and Read Message History.
5. Open the generated invite URL and add the bot to your server.
6. Re-invite the bot if necessary using BOTH OAuth2 scopes: **bot** and **applications.commands**. This scope is required for slash commands to appear.
7. To make commands appear quickly in one server, enable Developer Mode in Discord, copy your server ID, and set GUILD_ID in the host. The bot will register commands directly to that server. If GUILD_ID is omitted, commands register globally and may take longer to appear.
8. Welcome messages are off by default. To enable them, turn on **Server Members Intent** in the Developer Portal, set ENABLE_WELCOME_MESSAGES=true and set WELCOME_CHANNEL_ID.

## Deploy

1. Connect this GitHub repository to your Node.js host.
2. Set the start command to npm start.
3. Use Node.js 20 or newer.
4. Add DISCORD_TOKEN as the only required secret. Set GUILD_ID to your server ID for fast slash-command registration.
5. Deploy and check logs for the message "Abyss Bot online".

GitHub stores the code; it does not run the bot. A separate host must run the process. Free hosting plans may have usage limits or change their terms.

## Notes

- /ask uses local keyword matching and does not call an AI service.
- Release details are fetched from the public GitHub Releases API for bentleyjusticew-hash/Abyss-launcher.
- Download links point to the configured Abyss Launcher release assets. Update them if the asset names change.
