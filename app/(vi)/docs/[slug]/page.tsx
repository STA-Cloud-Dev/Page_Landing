import { notFound } from 'next/navigation';
import { DocsPage } from '@/components/docs/page';
import { docsMetadata } from '@/components/docs/metadata';
import { docSlugs, type DocSlug } from '@/components/docs/types';
export const dynamicParams = false;
export function generateStaticParams() { return docSlugs.map(slug => ({ slug })); }
async function slugFor(params: Promise<{ slug: string }>): Promise<DocSlug> {
  const { slug } = await params;
  if (!docSlugs.includes(slug as DocSlug)) notFound();
  return slug as DocSlug;
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { return docsMetadata('vi', await slugFor(params)); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { return <DocsPage locale="vi" slug={await slugFor(params)} />; }
