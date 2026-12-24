const { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder } = require('discord.js');

const TOKEN = 'MTU4NTY5NjI5ODgxNDkzNTA3Mg.GfvsFR.pItKhMeQDdlbjdGQCzp36t8iFA9fUhSnkpmLn4';
const ROLE_NAME = 'Download';

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once('ready', async () => {
  console.log('Logged in as ' + client.user.tag);
  const command = new SlashCommandBuilder()
    .setName('verify')
    .setDescription('Verify yourself to see the download channel');
  const rest = new REST({ version: '10' }).setToken(TOKEN);
  for (const guild of client.guilds.cache.values()) {
    await rest.put(
      Routes.applicationGuildCommands(client.user.id, guild.id),
      { body: [command.toJSON()] }
    );
  }
  console.log('Slash command registered');
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName !== 'verify') return;

  const role = interaction.guild.roles.cache.find(r => r.name === ROLE_NAME);
  if (!role) {
    return interaction.reply({ content: 'Role not found.', ephemeral: true });
  }
  if (interaction.member.roles.cache.has(role.id)) {
    return interaction.reply({ content: 'You are already verified.', ephemeral: true });
  }
  try {
    await interaction.member.roles.add(role);
    await interaction.reply({ content: 'Verified! You can now see the download channel.', ephemeral: true });
  } catch (e) {
    console.error(e);
    await interaction.reply({ content: 'Error. Check that the bot role is above Verified.', ephemeral: true });
  }
});

client.login(TOKEN);
