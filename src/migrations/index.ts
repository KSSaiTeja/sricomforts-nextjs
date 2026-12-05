import * as migration_20261128_082020_initial from './20261128_082020_initial';
import * as migration_20261128_094356_page_seo from './20261128_094356_page_seo';
import * as migration_20261128_161500_award_categories from './20261128_161500_award_categories';
import * as migration_20261128_170000_storage_object_key from './20261128_170000_storage_object_key';
import * as migration_20261128_235130_home_sections from './20261128_235130_home_sections';
import * as migration_20261205_143000_award_regions from './20261205_143000_award_regions';

export const migrations = [
  {
    up: migration_20261128_082020_initial.up,
    down: migration_20261128_082020_initial.down,
    name: '20261128_082020_initial',
  },
  {
    up: migration_20261128_094356_page_seo.up,
    down: migration_20261128_094356_page_seo.down,
    name: '20261128_094356_page_seo',
  },
  {
    up: migration_20261128_161500_award_categories.up,
    down: migration_20261128_161500_award_categories.down,
    name: '20261128_161500_award_categories',
  },
  {
    up: migration_20261128_170000_storage_object_key.up,
    down: migration_20261128_170000_storage_object_key.down,
    name: '20261128_170000_storage_object_key',
  },
  {
    up: migration_20261128_235130_home_sections.up,
    down: migration_20261128_235130_home_sections.down,
    name: '20261128_235130_home_sections',
  },
  {
    up: migration_20261205_143000_award_regions.up,
    down: migration_20261205_143000_award_regions.down,
    name: '20261205_143000_award_regions',
  },
];
