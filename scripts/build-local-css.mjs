import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { compile, optimize } from '@tailwindcss/node';
import { Scanner } from '@tailwindcss/oxide';

const root = new URL('../', import.meta.url);
const page = await readFile(new URL('index.html', root), 'utf8');
const candidates = new Scanner({ sources: [] }).scanFiles([{ content: page, extension: 'html' }]);
const compiler = await compile(
  `@import "tailwindcss" source(none);
  @theme {
    --font-sans: Inter, "Segoe UI", system-ui, sans-serif;
    --font-mono: "JetBrains Mono", ui-monospace, monospace;
  }`,
  { base: fileURLToPath(root), onDependency() {} },
);

const { code } = optimize(compiler.build(candidates), { minify: true });
await writeFile(new URL('assets/portfolio-utilities.css', root), `${code}\n`);
