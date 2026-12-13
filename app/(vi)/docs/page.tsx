import { DocsPage } from '@/components/docs/page';
import { docsMetadata } from '@/components/docs/metadata';
export const metadata = docsMetadata('vi');
export default function Page() { return <DocsPage locale="vi" />; }
