const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');

function copy(relativePath) {
  const source = path.join(root, relativePath);
  const destination = path.join(output, relativePath);
  if (!fs.existsSync(source)) {
    throw new Error(`Required site content is missing: ${relativePath}`);
  }
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.cpSync(source, destination, { recursive: true });
}

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

// Publish the app at the site root and only the project documents its links use.
fs.cpSync(path.join(root, 'website'), output, { recursive: true });
[
  'course-content-map.md',
  'notes/agent-system-mental-model.md',
  'tracks/02-agent-loop-and-harness/README.md',
  'tracks/02-agent-loop-and-harness/agent-loop.md',
  'tracks/05-evals-traces-observability/README.md',
  'tracks/06-durable-execution-and-state/README.md',
  'recaps/README.md',
].forEach(copy);

console.log(`Built static site in ${path.relative(root, output)}`);
