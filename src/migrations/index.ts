import * as migration_20250929_111647 from './20250929_111647';
import * as migration_20260710_140718_cms_collections from './20260710_140718_cms_collections';

export const migrations = [
  {
    up: migration_20250929_111647.up,
    down: migration_20250929_111647.down,
    name: '20250929_111647',
  },
  {
    up: migration_20260710_140718_cms_collections.up,
    down: migration_20260710_140718_cms_collections.down,
    name: '20260710_140718_cms_collections'
  },
];
