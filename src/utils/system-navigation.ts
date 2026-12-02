import { getCollection } from 'astro:content';
import { systemModules } from '../config/system-modules.mjs';
import { getDocHref, getEntityIconUrl, getModuleIconUrl } from './content';

const moduleSlugs = new Set(systemModules.map(({ slug }) => slug));
const collator = new Intl.Collator('pt-BR');

export const getSystemStories = () => getCollection('docs', ({ data }) =>
  data.docType === 'requirement' && !!data.module && moduleSlugs.has(data.module) && !data.sidebar.hidden
);

export async function getSystemNavigation() {
  const stories = await getSystemStories();
  return systemModules.map(({ slug, label }) => ({
    slug,
    label,
    href: getDocHref(slug),
    iconUrl: getModuleIconUrl(slug),
    stories: stories
      .filter(({ data }) => data.module === slug)
      .sort((a, b) => collator.compare(a.data.entity ?? '', b.data.entity ?? ''))
      .map(({ id, data }) => ({
        id,
        label: data.title,
        href: getDocHref(id),
        iconUrl: getEntityIconUrl(data.entity, data.icon),
      })),
  }));
}
