import type { Project } from '@/types/project';
import type { Lang } from '@/lib/lang';
import { useLang } from '@/lib/useLang';
import { PROJECTS } from '@/data/projects';
import { PROJECTS_EN } from '@/data/en/projects';
import { PROFILES } from '@/data/profile';
import { UI } from './ui';

export const PROJECTS_BY_LANG: Record<Lang, Project[]> = { ko: PROJECTS, en: PROJECTS_EN };

export const useT = () => UI[useLang()];
export const useProfile = () => PROFILES[useLang()];
export const useProjects = () => PROJECTS_BY_LANG[useLang()];
