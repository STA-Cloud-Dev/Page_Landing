import { SiteShell } from '@/components/shared/site-shell';
import { localizedPath, type Locale } from '@/lib/i18n/config';
import { sitePath } from '@/lib/site-path';
import { siteUrl } from '@/lib/site-seo';
import { docSlugs, type DocSlug } from './types';
import { docsContent, docsHref } from './metadata';
import { DocCode } from './code-block';

const reviewed = '2026-12-13';

function Downloads({ en }: { en: boolean }) {
  return <aside className="docs-callout" aria-label={en ? 'Downloads' : 'Tài liệu tải xuống'}>
    <h2 className="text-lg font-bold text-white">{en ? 'API reference & examples' : 'Tài liệu API & mã mẫu'}</h2>
    <p className="mt-2 text-sm leading-7">{en ? 'Download the reviewed API reference or the sample Python client. Examples use placeholders, never real tokens.' : 'Tải bản API đã đối chiếu hoặc Python client mẫu. Ví dụ chỉ dùng placeholder, không chứa token thật.'}</p>
    <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
      {[
        ['stacloud-mcp-api-v7.2.docx', 'API · DOCX'],
        ['stacloud-mcp-api-v7.2.md', 'API · Markdown'],
        ['stacloud-mcp-client.py', 'Python client'],
      ].map(([file, label]) => <li key={file}><a className="action-link" href={sitePath(`/downloads/${file}`)} download>{label} ↓</a></li>)}
    </ul>
  </aside>;
}

export function DocsPage({ locale = 'vi', slug }: { locale?: Locale; slug?: DocSlug }) {
  const en = locale === 'en';
  const article = slug ? docsContent[locale][slug] : undefined;
  const title = article?.title ?? (en ? 'Build, connect and deploy.' : 'Kết nối AI. Triển khai dự án.');
  const description = article?.description ?? (en ? 'Start with your server, connect an AI client through MCP, then upload and run your project with the right Egg settings.' : 'Bắt đầu từ máy chủ của bạn, kết nối AI qua MCP, rồi upload và chạy dự án với cấu hình Egg phù hợp.');
  const canonical = `${siteUrl}${en ? '/en' : ''}/docs/${slug ? `${slug}/` : ''}`;
  const graph = [
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: en ? 'Home' : 'Trang chủ', item: `${siteUrl}${en ? '/en/' : '/'}` },
      { '@type': 'ListItem', position: 2, name: 'Docs', item: `${siteUrl}${en ? '/en' : ''}/docs/` },
      ...(article ? [{ '@type': 'ListItem', position: 3, name: title, item: canonical }] : []),
    ] },
    article ? { '@type': 'TechArticle', headline: title, description, url: canonical, inLanguage: locale, dateModified: reviewed, author: { '@type': 'Organization', name: 'STA Cloud', url: siteUrl } }
      : { '@type': 'CollectionPage', name: title, description, url: canonical, inLanguage: locale, dateModified: reviewed, mainEntity: { '@type': 'ItemList', numberOfItems: docSlugs.length, itemListElement: docSlugs.map((key, index) => ({ '@type': 'ListItem', position: index + 1, name: docsContent[locale][key].title, url: `${siteUrl}${en ? '/en' : ''}/docs/${key}/` })) } },
  ];
  return <SiteShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') }} />
    <div className="page-container docs-container">
      <nav className="docs-breadcrumb" aria-label={en ? 'Breadcrumb' : 'Đường dẫn'}>
        <a href={localizedPath('/', locale)}>{en ? 'Home' : 'Trang chủ'}</a><span aria-hidden="true">/</span>
        {article ? <><a href={docsHref(locale)}>Docs</a><span aria-hidden="true">/</span><span aria-current="page">{article.category}</span></> : <span aria-current="page">Docs</span>}
      </nav>
      <header className="page-heading docs-heading">
        <p className="eyebrow">STA CLOUD DOCS · {article?.category || (en ? 'Practical guides' : 'Hướng dẫn thực hành')}</p>
        <h1>{title}</h1><p>{description}</p>
        <p className="docs-reviewed">{en ? 'Reviewed 13 December 2026 · Panel v7.2.0' : 'Đối chiếu ngày 13/12/2026 · Panel v7.2.0'}</p>
      </header>
      {!article ? <>
        <div className="docs-callout mb-8">
          <h2 className="text-lg font-bold text-white">{en ? 'Your first deployment' : 'Lần đầu sử dụng'}</h2>
          <ol className="docs-list list-decimal">
            <li>{en ? 'Create or choose a server in the Portal, then confirm the assigned Egg and resources.' : 'Tạo hoặc chọn server trong Portal, kiểm tra Egg và tài nguyên được cấp.'}</li>
            <li>{en ? 'Follow the MCP guide if you want an AI client to read or edit project files.' : 'Theo hướng dẫn MCP nếu muốn AI Client đọc hoặc sửa file dự án.'}</li>
            <li>{en ? 'Use the Python or Node.js guide to upload code, configure Startup and verify Console.' : 'Chọn bài Python hoặc Node.js để upload code, cấu hình Startup và kiểm tra Console.'}</li>
          </ol>
        </div>
        <div className="docs-grid">
          {docSlugs.map((key, i) => <article className="docs-card" key={key}>
            <p className="eyebrow">0{i + 1} / {docsContent[locale][key].category}</p>
            <h2><a href={docsHref(locale, key)}>{docsContent[locale][key].title} <span aria-hidden="true">↗</span></a></h2>
            <p>{docsContent[locale][key].description}</p>
            <a className="action-link mt-auto" href={docsHref(locale, key)}>{en ? 'Read guide →' : 'Xem hướng dẫn →'}</a>
          </article>)}
        </div>
        <div className="mt-8"><Downloads en={en} /></div>
      </> : <div className="docs-layout">
        <aside className="docs-sidebar">
          <details className="docs-toc-mobile">
            <summary>{en ? 'Guide contents' : 'Mục lục hướng dẫn'}</summary>
            <nav aria-label={en ? 'On this page' : 'Trong bài này'}>{article.sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}</nav>
            <details className="docs-other">
              <summary>{en ? 'Explore Docs' : 'Khám phá Docs'}</summary>
              <nav aria-label={en ? 'Other guides' : 'Hướng dẫn khác'}>
                {docSlugs.map(key => <a key={key} href={docsHref(locale, key)} aria-current={key === slug ? 'page' : undefined}>{docsContent[locale][key].title}</a>)}
              </nav>
            </details>
          </details>
          <div className="docs-toc-desktop">
            <p className="mb-3 font-bold text-cyan-200">{en ? 'Guide contents' : 'Mục lục hướng dẫn'}</p>
            <nav aria-label={en ? 'On this page' : 'Trong bài này'}>{article.sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}</nav>
            <details className="docs-other">
              <summary>{en ? 'Explore Docs' : 'Khám phá Docs'}</summary>
              <nav aria-label={en ? 'Other guides' : 'Hướng dẫn khác'}>
                {docSlugs.map(key => <a key={key} href={docsHref(locale, key)} aria-current={key === slug ? 'page' : undefined}>{docsContent[locale][key].title}</a>)}
              </nav>
            </details>
          </div>
        </aside>
        <div className="docs-body">
          {article.sections.map(section => <section className="docs-section" id={section.id} key={section.id}>
            <h2><a href={`#${section.id}`}>{section.title}<span className="sr-only"> {en ? 'section link' : 'liên kết mục'}</span></a></h2>
            {section.paragraphs?.map((text, i) => <p key={i}>{text}</p>)}
            {section.steps && <ol className="docs-list list-decimal">{section.steps.map((text, i) => <li key={i}>{text}</li>)}</ol>}
            {section.bullets && <ul className="docs-list list-disc">{section.bullets.map((text, i) => <li key={i}>{text}</li>)}</ul>}
            {section.table && <div className="docs-table-scroll" tabIndex={0} role="region" aria-label={section.title}>
              <table><thead><tr>{section.table.headers.map(cell => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
                <tbody>{section.table.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j}>{cell}</td>)}</tr>)}</tbody>
              </table>
            </div>}
            {section.code?.map((code, i) => <DocCode key={i} {...code} en={en} />)}
            {section.links && <ul className="docs-links">{section.links.map(link => <li key={link.href}><a className="action-link" href={link.href.startsWith('/') ? sitePath(link.href) : link.href}>{link.label} →</a></li>)}</ul>}
          </section>)}
          {slug === 'mcp-api' && <Downloads en={en} />}
          <div className="docs-callout mt-8">
            <h2 className="text-lg font-bold text-white">{en ? 'Need help with this server?' : 'Cần hỗ trợ cho server của bạn?'}</h2>
            <p className="mt-2 text-sm leading-7">{en ? 'Open an official support ticket with the Egg, error message and time. Remove tokens, passwords and private file contents before sharing.' : 'Tạo ticket hỗ trợ chính thức, nêu Egg, lỗi và thời gian gặp sự cố. Che token, mật khẩu và nội dung riêng tư trước khi gửi.'}</p>
            <a className="action-link mt-3" href="https://portal.stacloud.eu.cc/">{en ? 'Open Portal ↗' : 'Mở Portal ↗'}</a>
          </div>
        </div>
      </div>}
    </div>
  </SiteShell>;
}
