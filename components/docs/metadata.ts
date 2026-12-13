import type { Metadata } from 'next';
import content from './content.json';
import type { DocArticle, DocSlug } from './types';
import { localizedPath, type Locale } from '@/lib/i18n/config';
import { localizedAlternates, siteImage, siteUrl } from '@/lib/site-seo';

export const docsContent = content as Record<Locale, Record<DocSlug, DocArticle>>;

export function docsMetadata(locale: Locale, slug?: DocSlug): Metadata {
  const en = locale === 'en';
  const article = slug ? docsContent[locale][slug] : undefined;
  const title = article?.title ?? (en ? 'STA Cloud Docs — MCP & Egg deployment' : 'STA Cloud Docs — MCP & triển khai Egg');
  const description = article?.description ?? (en
    ? 'Practical STA Cloud guides for MCP connections, API tools and Python, Node.js and other Egg deployments.'
    : 'Hướng dẫn STA Cloud: kết nối MCP, công cụ API và triển khai Python, Node.js cùng các môi trường Egg.');
  const path = `/docs/${slug ? `${slug}/` : ''}`;
  const canonical = `${siteUrl}${en ? '/en' : ''}${path}`;
  return {
    title, description,
    alternates: { ...localizedAlternates(path), canonical },
    openGraph: { title, description, url: canonical, type: 'article', locale: en ? 'en_US' : 'vi_VN', alternateLocale: [en ? 'vi_VN' : 'en_US'], siteName: 'STACloud', images: [siteImage] },
    twitter: { card: 'summary', title, description, images: [siteImage.url] },
  };
}

export function docsHref(locale: Locale, slug?: DocSlug) {
  return localizedPath(`/docs/${slug ? `${slug}/` : ''}`, locale);
}
