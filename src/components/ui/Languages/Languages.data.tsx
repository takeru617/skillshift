import type { Language } from './Languages.component';

import { EnIcon } from '../../../assets/icons/languages/EnIcon';
import { RuIcon } from '../../../assets/icons/languages/RuIcon';
import { KzIcon } from '../../../assets/icons/languages/KzIcon';

export const languages: Language[] = [
  { id: 1, locale: 'ru', label: 'Русский', icon: <RuIcon /> },
  { id: 2, locale: 'en', label: 'English', icon: <EnIcon /> },
  { id: 3, locale: 'kz', label: 'Қазақша', icon: <KzIcon /> },
];
