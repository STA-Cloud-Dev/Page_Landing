import policy from '@/lib/i18n/dictionaries/server-expiry.json';
import { localizedPath, type Locale } from '@/lib/i18n/config';
export function ServerExpiryNotice({ locale }: { locale: Locale }) {
  const content = policy[locale];
  return <aside className="my-6 rounded-xl border border-amber-200/30 bg-amber-200/5 p-4 text-sm leading-7" aria-label={content.title}>
    <h2 className="font-bold text-white">{content.title}</h2>
    <p className="mt-2">{content.text}</p>
    <p className="mt-2">{content.activity}</p>
    <p className="mt-2">{content.backup}</p>
    <nav className="mt-3 flex flex-wrap gap-x-5 gap-y-2" aria-label={content.title}>
      <a className="action-link" href={localizedPath("terms", locale) + "#renewal-expiration"}>{locale === "en" ? "Expiry rules" : "Gia hạn và xóa server"} →</a>
      <a className="action-link" href={localizedPath("refund", locale) + "#free-refunds"}>{locale === "en" ? "FREE refunds" : "Hoàn Credit nhóm FREE"} →</a>
      <a className="action-link" href={localizedPath("security", locale) + "#backup-restore"}>{locale === "en" ? "Backup retention" : "Thời gian lưu backup"} →</a>
    </nav>
  </aside>;
}
