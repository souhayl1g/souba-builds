// The souba theme. `astryx experimental theme editor` wrote this file once and never changes it again.
// The checked settings live in souba.settings.json and the generated souba.settings.ts;
// change them with `astryx experimental theme editor set souba ...`. Add your own changes below: they win over the settings.
import {defineTheme} from '@astryxdesign/core/theme';
import {soubaSettings} from './souba.settings';

export const soubaTheme = defineTheme({
  extends: soubaSettings,
  name: 'souba',
});
