const {
  Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder,
  PermissionFlagsBits, EmbedBuilder
} = require("discord.js");

if (!process.env.DISCORD_TOKEN) {
  console.error("Missing required environment variable: DISCORD_TOKEN");
  process.exit(1);
}

const GITHUB_REPO = "bentleyjusticew-hash/Abyss-launcher";
const APK_URL = "https://github.com/bentleyjusticew-hash/Abyss-launcher/releases/download/v1.0.4-android-build.2/app-debug.apk";
const ANDROID_RELEASE_URL = "https://github.com/bentleyjusticew-hash/Abyss-launcher/releases/tag/v1.0.4-android-build.2";
const WINDOWS_URL = "https://github.com/bentleyjusticew-hash/Abyss-launcher/releases/latest/download/Abyss-Client-Setup.exe";
const RED = 0xB51F2B;
const GUILD_ID = "1578983116750590062";

const commands = [
  new SlashCommandBuilder().setName("ask").setDescription("Ask the built-in Abyss help assistant.")
    .addStringOption(o => o.setName("question").setDescription("What do you need help with?")
      .setRequired(true).setMaxLength(1500)),
  new SlashCommandBuilder().setName("help").setDescription("Show Abyss Bot commands and features."),
  new SlashCommandBuilder().setName("download").setDescription("Get official Abyss Launcher downloads.")
    .addStringOption(o => o.setName("platform").setDescription("Choose your platform.").setRequired(true)
      .addChoices({name:"Android APK",value:"android"},{name:"Windows installer",value:"windows"},{name:"All downloads",value:"all"})),
  new SlashCommandBuilder().setName("version").setDescription("Check the latest Abyss Launcher release."),
  new SlashCommandBuilder().setName("updates").setDescription("Read the latest Abyss Launcher release notes."),
  new SlashCommandBuilder().setName("faq").setDescription("Get quick answers to common Abyss questions.")
    .addStringOption(o => o.setName("topic").setDescription("Choose a help topic.").setRequired(true)
      .addChoices({name:"Install Android app",value:"android"},{name:"Install Windows app",value:"windows"},
        {name:"Minecraft client not loading",value:"client"},{name:"Report a bug",value:"bug"})),
  new SlashCommandBuilder().setName("support").setDescription("Get help with Abyss Launcher or the bot."),
  new SlashCommandBuilder().setName("announce").setDescription("Post an official announcement (admin only).")
    .addStringOption(o => o.setName("message").setDescription("Announcement text.").setRequired(true).setMaxLength(1800))
    .addChannelOption(o => o.setName("channel").setDescription("Channel to post in.").setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
].map(c => c.toJSON());

// Keep the bot on non-privileged intents so it can start without portal intent approval.
const client = new Client({ intents: [GatewayIntentBits.Guilds] });

function embed(title, description) {
  return new EmbedBuilder().setColor(RED).setTitle(title).setDescription(description)
    .setFooter({text:"Abyss Bot"}).setTimestamp();
}

async function latestRelease() {
  const response = await fetch("https://api.github.com/repos/" + GITHUB_REPO + "/releases/latest", {
    headers: {"Accept":"application/vnd.github+json","User-Agent":"Abyss-Discord-Bot"}
  });
  if (!response.ok) throw new Error("GitHub API status " + response.status);
  return response.json();
}

function builtInAnswer(question) {
  const q = question.toLowerCase();
  if (/download|install|apk|android/.test(q)) {
    return "For Android, use /download and choose **Android APK**. Install only builds from the official Abyss GitHub releases.";
  }
  if (/windows|pc|computer|installer/.test(q)) {
    return "For Windows, use /download and choose **Windows installer**. Run the installer from the official Abyss GitHub release.";
  }
  if (/version|latest|update|release/.test(q)) {
    return "Use /version to check the latest release or /updates to read its release notes.";
  }
  if (/lag|freeze|slow|performance/.test(q)) {
    return "Try closing extra browser tabs and apps, refreshing the launcher, and checking that your browser is up to date. If it continues, use /support and include your device and browser.";
  }
  if (/client|minecraft|eagler|load|black screen/.test(q)) {
    return "Try refreshing the page, checking your connection, and selecting another supported client version. If it still fails, use /support and include the client version and exact error.";
  }
  if (/bug|crash|error|broken/.test(q)) {
    return "Use /support to report it. Include what you expected, what happened, your device/browser, and the exact error. Never include passwords or tokens.";
  }
  return "I can answer common Abyss questions without an AI service. Try /help, /download, /version, /updates, /faq, or /support.";
}

client.once("ready", async () => {
  console.log("Abyss Bot online as " + client.user.tag);
  try {
    const rest = new REST({version:"10"}).setToken(process.env.DISCORD_TOKEN);
    const guildId = GUILD_ID;
    const commandRoute = guildId
      ? Routes.applicationGuildCommands(client.user.id, guildId)
      : Routes.applicationCommands(client.user.id);
    const registered = await rest.put(commandRoute, {body:commands});
    console.log(
      (guildId ? "Guild" : "Global") + " slash commands registered: " +
      (Array.isArray(registered) ? registered.length : commands.length)
    );
    if (!guildId) {
      console.log("Tip: set GUILD_ID to your Discord server ID for near-instant command updates.");
    }
  } catch (error) {
    console.error("Slash command registration failed:", error.message);
  }
});

client.on("guildMemberAdd", async member => {
  const id = process.env.WELCOME_CHANNEL_ID;
  if (!id) return;
  const channel = await member.guild.channels.fetch(id).catch(() => null);
  if (!channel || !channel.isTextBased()) return;
  channel.send({embeds:[embed("Welcome to Abyss!", "Welcome " + member.toString() + " to the community! Use /help to see what Abyss Bot can do.")]})
    .catch(error => console.error("Welcome message failed:", error.message));
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  // Acknowledge immediately so Discord's 3-second interaction deadline is met.
  try {
    await interaction.deferReply({ephemeral: interaction.commandName !== "ask" && interaction.commandName !== "announce"});
  } catch (error) {
    console.error("Could not acknowledge interaction:", error.message);
    return;
  }

  try {
    if (interaction.commandName === "ask") {
      const question = interaction.options.getString("question", true).trim();
      return interaction.editReply({embeds:[embed("Abyss Help", question ? builtInAnswer(question) : "Please enter a question.")]});
    }

    if (interaction.commandName === "help") {
      return interaction.editReply({embeds:[embed("Abyss Bot — Help",
        "**Built-in help**\n/ask — Ask common Abyss questions\n/faq — Quick troubleshooting\n/support — Get support details\n\n**Abyss Manager**\n/download — Official downloads\n/version — Latest release\n/updates — Release notes\n/announce — Admin announcement")]});
    }

    if (interaction.commandName === "download") {
      const platform = interaction.options.getString("platform",true);
      const lines = [];
      if (platform === "android" || platform === "all") lines.push("**Android APK:** [Download APK](" + APK_URL + ") · [Release page](" + ANDROID_RELEASE_URL + ")");
      if (platform === "windows" || platform === "all") lines.push("**Windows:** [Download installer](" + WINDOWS_URL + ")");
      lines.push("\nOnly install builds from official Abyss GitHub releases.");
      return interaction.editReply({embeds:[embed("Abyss Launcher Downloads",lines.join("\n"))]});
    }

    if (interaction.commandName === "version" || interaction.commandName === "updates") {
      try {
        const release = await latestRelease();
        const tag = release.tag_name || release.name || "Latest";
        if (interaction.commandName === "version") {
          const date = release.published_at ? new Date(release.published_at).toLocaleDateString("en-CA") : "Not listed";
          return interaction.editReply({embeds:[embed("Latest Abyss version: " + tag,
            "[Open release on GitHub](" + release.html_url + ")\nPublished: " + date)]});
        }
        const notes = (release.body || "No release notes were provided.").trim().slice(0,3300);
        return interaction.editReply({embeds:[embed("Release notes — " + tag,
          notes + "\n\n[View release on GitHub](" + release.html_url + ")")]});
      } catch (error) {
        console.error("GitHub release lookup failed:", error.message);
        return interaction.editReply("I couldn't check GitHub releases right now. Please try again.");
      }
    }

    if (interaction.commandName === "faq") {
      const topic = interaction.options.getString("topic",true);
      const answers = {
        android:"Use /download to get the official APK, open it on your Android device, and follow Android's install prompts.",
        windows:"Use /download and choose Windows. Run the installer from the official Abyss GitHub release.",
        client:"Refresh the page, check your connection, and try another supported client version. If it continues, report the client version, browser, and error in the support channel.",
        bug:"In the support channel, explain what you expected, what happened, your device/browser, and any error message. Do not include passwords or tokens."
      };
      return interaction.editReply({embeds:[embed("Abyss FAQ",answers[topic] || "Choose a valid FAQ topic.")]});
    }

    if (interaction.commandName === "support") {
      return interaction.editReply({embeds:[embed("Abyss Support",
        "Describe the issue in the server's support channel. Include your device, browser or Minecraft version, what you tried, and the exact error if available.\n\n**Security:** Never post passwords, API keys, or bot tokens.")]});
    }

    if (interaction.commandName === "announce") {
      if (!interaction.memberPermissions || !interaction.memberPermissions.has(PermissionFlagsBits.Administrator)) {
        return interaction.editReply("Only server administrators can use this command.");
      }
      const message = interaction.options.getString("message",true);
      const chosen = interaction.options.getChannel("channel");
      const channelId = chosen ? chosen.id : process.env.ANNOUNCEMENT_CHANNEL_ID;
      if (!channelId) return interaction.editReply("Select a channel with /announce or configure ANNOUNCEMENT_CHANNEL_ID.");
      if (!interaction.guild) return interaction.editReply("This command can only be used in a server.");
      const channel = await interaction.guild.channels.fetch(channelId).catch(() => null);
      const permissions = channel && channel.isTextBased() ? channel.permissionsFor(client.user) : null;
      if (!channel || !channel.isTextBased() || !permissions || !permissions.has(PermissionFlagsBits.SendMessages)) {
        return interaction.editReply("I can't send messages in that channel. Check the channel and bot permissions.");
      }
      await channel.send({embeds:[embed("Abyss Announcement",message)]});
      return interaction.editReply("Announcement posted in " + channel.toString() + ".");
    }

    return interaction.editReply("I don't recognize that command. Use /help.");
  } catch (error) {
    console.error("Command failed (" + interaction.commandName + "):", error);
    await interaction.editReply("Something went wrong while running that command. Please try again.").catch(() => {});
  }
});

client.login(process.env.DISCORD_TOKEN).catch(error => {
  console.error("Discord login failed. Check DISCORD_TOKEN and bot configuration:", error.message);
  process.exit(1);
});
