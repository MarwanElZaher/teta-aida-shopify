import {readdirSync, readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {describe, expect, it} from 'vitest';

// Guide 22 §06: public titles must not carry framework names.
const routesDir = fileURLToPath(new URL('../routes', import.meta.url));

describe('public page titles', () => {
  const files = readdirSync(routesDir).filter((f) => f.endsWith('.tsx'));

  it.each(files)('%s has no framework name in its title', (file) => {
    const src = readFileSync(`${routesDir}/${file}`, 'utf8');
    expect(src).not.toMatch(/title:\s*`Hydrogen/);
  });
});
