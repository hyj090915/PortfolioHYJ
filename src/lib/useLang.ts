import { useSyncExternalStore } from 'react';
import { lang, type Lang } from './lang';

export function useLang(): Lang {
  return useSyncExternalStore(lang.subscribe, lang.get);
}
