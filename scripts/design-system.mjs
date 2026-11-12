import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const root = new URL('../', import.meta.url);
export function readDesign() {
  const source = readFileSync(new URL('design.md', root), 'utf8');
  const block = (language, name) => {
    const value = source.match(new RegExp('```' + language + ' ' + name + '\\n([\\s\\S]*?)\\n```'))?.[1];
    if (!value) throw new Error(`Missing design block: ${name}`);
    return value;
  };
  return { site: block('css', 'site-tokens'), components: block('css', 'site-components'), quiz: block('css', 'quiz-styles'), theme: JSON.parse(block('json', 'tailwind-tokens')), buttons: JSON.parse(block('json', 'button-tokens')) };
}
export function syncDesign() {
  const design = readDesign();
  mkdirSync(new URL('src/styles/', root), { recursive: true });
  // Plain CSS also passes standalone CSS checks; site tokens do not need a Tailwind layer.
  const site = design.site.replace(/^@layer base \{\n/, '').replace(/\n\}\s*$/, '');
  const output = { 'src/index.css': `/* Generated from design.md. */\n@import "./styles/design-tokens.css";\n@tailwind base;\n@tailwind components;\n@tailwind utilities;\n\n${design.components}\n`, 'src/styles/design-tokens.css': `/* Generated from design.md. */\n${site}\n`, 'public/quiz-design.css': `/* Generated from design.md. */\n${design.quiz}\n`, 'src/styles/button-tokens.json': JSON.stringify(design.buttons, null, 2) + '\n' };
  for (const [path, content] of Object.entries(output)) {
    let previous; try { previous = readFileSync(new URL(path, root), 'utf8'); } catch {}
    if (content !== previous) writeFileSync(new URL(path, root), content);
  }
}
