import { SiteShell } from "@/components/shared/site-shell";
import { ContactLinks } from "@/components/shared/contact-links";
import type { LegalSection } from "./legal-content";
import { localizedPath, type Locale, dictionaries } from "@/lib/i18n/config";
function Provision({ text, locale }: { text: string; locale: Locale }) {
  const labels: Record<string, [string, string]> = {
    "free-inactivity": ["Activity của server FREE", "FREE inactivity"],
    "renewal-expiration": ["Gia hạn và hết hạn", "Renewal and expiry"],
    "policy-changes": ["Hiệu lực và thông báo thay đổi", "Changes and effective dates"],
    "sla-credit": ["Cách tính bồi hoàn SLA", "SLA compensation"],
    "backup-restore": ["Sao lưu và khôi phục", "Backup and recovery"],
    terms: ["Điều khoản", "Terms"], privacy: ["Quyền riêng tư", "Privacy"],
    security: ["Bảo mật và sao lưu", "Security and backups"], refund: ["Hoàn Credit", "Refunds"],
    sla: ["SLA", "SLA"], partner: ["Partner", "Partner"], cookies: ["Cookie", "Cookies"],
    "policies/changelog": ["Lịch sử thay đổi", "Change history"],
  };
  return <>{text.split(/(\/(?:en\/)?(?:terms|security|refund|privacy|sla|partner|cookies|policies\/changelog)\/?(?:#[a-z-]+)?)(?=[.,;\s)]|$)/g).map((part, index) => {
    if (index % 2 === 0) return part;
    const [path, anchor] = part.split("#");
    const page = path.replace(/^\/(?:en\/)?|\/$/g, "");
    return <a key={index} className="text-cyan-200 underline underline-offset-4" href={localizedPath(page, locale) + (anchor ? "#" + anchor : "")}>{(labels[anchor] ?? labels[page])[locale === "en" ? 1 : 0]}</a>;
  })}</>;
}

type Props = {
  eyebrow: string;
  title: string;
  intro: string;
  lastUpdated: string;
  sections: LegalSection[];
  locale?: Locale;
};
export function LegalPage({
  eyebrow,
  title,
  intro,
  lastUpdated,
  sections,
  locale = "vi",
}: Props) {
  const en = locale === "en";
  const t = dictionaries[locale];
  return (
    <SiteShell>
      <div className="page-container">
        <header className="page-heading">
          <a className="action-link mb-3" href={localizedPath("/policies/", locale)}>{en ? "← Policy center" : "← Trung tâm chính sách"}</a>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{intro}</p>
          <p className="text-xs">
            {en ? "Updated" : "Cập nhật"}: {lastUpdated}
          </p>
          <a className="action-link mt-3" href={localizedPath("policies/changelog", locale)}>{en ? "Policy change history →" : "Lịch sử thay đổi →"}</a>
          <ContactLinks />
        </header>
        <div className="legal-layout">
          <aside className="legal-toc">
            <details open>
              <summary className="flex min-h-12 cursor-pointer items-center font-semibold text-cyan-200">
                {en ? "On this page" : "Mục lục văn bản"}
              </summary>
              <nav className="flex flex-col">
                {sections.map((s, i) => (
                  <a
                    key={s.title}
                    href={`#${s.id || `muc-${i + 1}`}`}
                    className="flex min-h-11 items-center py-2 text-sm"
                  >
                    {s.title}
                  </a>
                ))}
              </nav>
            </details>
            <a
              className="action-link mt-3"
              href={localizedPath("/terms/", locale)}
            >
              {t.terms}
            </a>
          </aside>
          <div className="legal-content">
            {sections.map((s, i) => (
              <article
                className="legal-article"
                id={`muc-${i + 1}`}
                key={s.title}
              >
                {s.id && <span id={s.id} className="policy-anchor" aria-hidden="true" />}
                <h2>{s.title}</h2>
                {((s.paragraphs?.length ?? 0) + (s.bullets?.length ?? 0) > 0) && (
                  <ul role="list">
                    {[...(s.paragraphs ?? []), ...(s.bullets ?? [])].map((item, j) => (
                      <li key={j}><Provision text={item} locale={locale} /></li>
                    ))}
                  </ul>
                )}
                {s.subsections?.map((sub) => (
                  <section key={sub.title}>
                    <h3>{sub.title}</h3>
                    {((sub.paragraphs?.length ?? 0) + (sub.bullets?.length ?? 0) > 0) && (
                      <ul role="list">
                        {[...(sub.paragraphs ?? []), ...(sub.bullets ?? [])].map((item, j) => (
                          <li key={j}><Provision text={item} locale={locale} /></li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
                {s.examples && (
                  <table className="policy-examples">
                    <caption>{s.examples.caption}</caption>
                    <thead><tr>{s.examples.headers.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
                    <tbody>{s.examples.rows.map(([action, status]) => (
                      <tr key={action}><th scope="row">{action}</th><td>{status}</td></tr>
                    ))}</tbody>
                  </table>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
