export const projects = [
  {
    id: 'mochi',
    name: 'Mochi',
    description: 'A self-hosted AI agent that runs across Telegram, WhatsApp and Discord owner DMs, with conversation history, stored facts, reminders and voice handling. Sandboxed egress guards restrict what it can reach.',
    stack: 'TypeScript · Go · Docker Compose',
    repository: 'https://git.yuk1n0w.dev/yuk1n0w/Mochi',
    channels: ['Telegram', 'WhatsApp', 'Discord'],
  },
  {
    id: 'ancord',
    name: 'Ancord',
    description: 'A Discord client for Android and macOS built on React Native. Direct messages, guild channels, forums, member lists and voice rooms, with credential-vault sign-in and a Jest suite covering roughly 180 files.',
    stack: 'React Native · TypeScript · Jest',
    repository: 'https://git.yuk1n0w.dev/yuk1n0w/Ancord',
    channels: ['Android', 'macOS'],
  },
  {
    id: 'gofivechat',
    name: 'GoFiveChat',
    description: 'An Android IRC client built with a collaborator, aimed at people who still think IRC got it right the first time.',
    stack: 'Android',
    channels: ['IRC', 'Android'],
  },
];
