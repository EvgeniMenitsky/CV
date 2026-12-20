const rawVersion = process.versions.node;
const [major = 0, minor = 0] = rawVersion.split('.').map(Number);

const isSupported = major > 22 || (major === 22 && minor >= 12);

if (!isSupported) {
  console.error(
    `\nNode.js ${rawVersion} is too old for this project.\n` +
      'This project requires Node.js 22.12 or newer (24 LTS recommended).\n' +
      'Install a newer Node.js version, open a new terminal, then run: npm install\n',
  );
  process.exit(1);
}
