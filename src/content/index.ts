import { en } from './en';
import { ru } from './ru';
import type { Language, SiteContent } from './types';

export const contentByLanguage: Record<Language, SiteContent> = { en, ru };

export type { Language, SiteContent } from './types';
