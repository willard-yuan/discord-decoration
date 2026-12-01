import fs from 'node:fs';
import { avatarsData } from '../src/data/avatars.js';
import { decorationsData } from '../src/data/decorations.js';

// Identity comes from the tool's catalog, not file extensions or repeated categories.
export const catalog = {
  avatars: [...new Set(avatarsData.map(item => '/avatars/' + item.f))].sort(),
  decorations: [...new Set(decorationsData.flatMap(group =>
    group.data.flatMap(category => category.i.map(item => '/decorations/' + item.f + '.png'))))].sort(),
};
for (const asset of Object.values(catalog).flat()) {
  if (!fs.existsSync(new URL('../public' + asset, import.meta.url))) {
    throw new Error('Catalog asset missing: ' + asset);
  }
}
export const catalogStats = Object.fromEntries(Object.entries(catalog).map(([kind, assets]) => [kind, assets.length]));
