import { SiteShell } from "@/components/shared/site-shell";
import { ContactLinks } from "@/components/shared/contact-links";
import { localizedPath, type Locale } from "@/lib/i18n/config";
import { siteUrl } from "@/lib/site-seo";
const summary = [
  ["refund", "paid-refunds", "Hoàn Credit", "Refunds", "Mua nhầm hoặc chọn gói trả phí không phù hợp ngoài nhóm FREE được hoàn 100% Credit thực trả nếu gửi yêu cầu hợp lệ trong 3 giờ đầu.", "For mistaken or unsuitable paid purchases outside FREE, submit a valid request within 3 hours for a full refund of Credit paid."],
  ["security", "backup-restore", "Sao lưu", "Backups", "Bản dự phòng thường được giữ 2 tuần đến 1 tháng. Gói mua tải miễn phí qua ticket. FREE chỉ lấy được nếu còn bản sao, phí 5.000 Credit cho mỗi GB bắt đầu.", "Infrastructure backups are normally kept for 2 weeks to 1 month. Paid plans include free downloads via ticket. FREE retrieval costs $0.20 per started GB if a copy exists."],
  ["terms", "renewal-expiration", "Hết hạn", "Expiry", "Server có thể dừng ngay khi hết hạn. Nếu không gia hạn trong 3 ngày, server và dữ liệu trên đó sẽ bị xóa.", "Service may stop at expiry. Without renewal within 3 days, the server and its data will be deleted."],
  ["terms", "free-inactivity", "Xóa server FREE", "FREE deletion", "Server FREE mới tạo có thể bị xóa nếu sau 1 giờ Activity chưa ghi nhận khởi chạy hoặc sử dụng. Không bảo đảm khôi phục dữ liệu.", "A new FREE server may be deleted if Activity shows no startup or usage after 1 hour. Data recovery is not guaranteed."],
  ["sla", "sla-credit", "Cam kết SLA", "SLA", "Mục tiêu uptime tháng là 99% với dịch vụ đủ điều kiện. Gửi yêu cầu trong 7 ngày sau khi sự cố kết thúc.", "Eligible services target 99% monthly uptime. Submit a claim within 7 days after the incident ends."],
  ["terms", "tunnel-access", "Hành vi cấm", "Prohibited use", "Cấm tấn công mạng, đào tiền ảo, spam và tự mở tunnel, proxy, VPN hoặc remote khi chưa được phép.", "Network attacks, mining, spam and unauthorized tunnels, proxies, VPNs or remote access are prohibited."],
] as const;

const documents = [
  {
    path: "terms",
    vi: "Điều khoản dịch vụ",
    en: "Terms of service",
    viDescription:
      "Quyền và trách nhiệm khi sử dụng hosting; giới hạn tài nguyên, mạng, lạm dụng và xử lý vi phạm.",
    enDescription:
      "Service responsibilities, resource and network limits, abuse response and review of restrictions.",
    topics: [
      ["reinstallation", "Đổi Egg và cài đặt lại server", "Egg changes and server reinstallation"],
      ["free-slots", "Đăng ký và sử dụng slot FREE", "FREE slot registration and use"],
      ["fair-use", "Fair Use · CPU / RAM / I/O / Network"],
      ["abuse", "Abuse Policy"],
      ["suspension-appeal", "Suspension & Appeal"],
      ["network-policy", "IP, cổng và băng thông", "IP addresses, ports and bandwidth"],
      ["tunnel-access", "Tunnel, Proxy, VPN và Remote Access", "Tunnels, proxies, VPNs and remote access"],
      ["renewal-expiration", "Renewal & Expiration"],
      ["free-registration", "Lịch mở slot FREE", "FREE registration schedule"],
      ["ai-mcp-terms", "Sử dụng AI / MCP", "AI / MCP use"],
    ],
  },
  {
    path: "privacy",
    vi: "Quyền riêng tư",
    en: "Privacy policy",
    viDescription:
      "Thu thập và sử dụng thông tin; quyền yêu cầu truy cập, chỉnh sửa, xóa và thời hạn lưu dữ liệu.",
    enDescription:
      "Collection and use of information, access/correction/deletion requests and retention of personal and operational records.",
    topics: [["mcp-logs", "Nhật ký MCP", "MCP activity records"], ["data-retention", "Data Retention Policy"], ["ai-mcp-data", "Dữ liệu AI / MCP", "AI / MCP data"]],
  },
  {
    path: "sla",
    vi: "Cam kết SLA",
    en: "Service level agreement",
    viDescription:
      "Mục tiêu uptime 99% cho dịch vụ trả phí đủ điều kiện, bồi hoàn và phạm vi hỗ trợ.",
    enDescription:
      "99% monthly uptime target for eligible paid services, service credits and support scope.",
    topics: [
      ["server-migration", "Chuyển server giữa các Node", "Server migration between nodes"],
      ["sla-credit", "Cách tính bồi hoàn", "Service credits"], ["support", "Support Policy"]],
  },
  {
    path: "refund",
    vi: "Hoàn Credit",
    en: "Credit refunds",
    viDescription:
      "Thanh toán, quy đổi Credit và hoàn gói mua trong 3 giờ đầu; nhóm FREE áp dụng điều kiện xóa/hoàn riêng.",
    enDescription:
      "Payments, Credit conversion and 3-hour paid-plan refunds; FREE servers have separate deletion/refund conditions.",
    topics: [
      ["plan-changes", "Nâng cấp và hạ gói", "Upgrades and downgrades"],
      ["credit-promotions", "Credit khuyến mãi và mã giảm giá", "Promotional Credit and vouchers"],
      ["billing", "Billing Policy"]],
  },
  {
    path: "security",
    vi: "Bảo mật máy chủ",
    en: "Server security",
    viDescription:
      "Cách ly, truy cập hỗ trợ, trách nhiệm bảo mật và điều kiện nhận backup hoặc khôi phục.",
    enDescription:
      "Isolation, support access, customer security and conditions for obtaining backups or restoration.",
    topics: [
      ["account-sharing", "Chia sẻ quyền quản trị và Subuser", "Account sharing and subusers"],
      ["backup-restore", "Backup & Restore Policy"], ["ai-mcp-security", "Bảo mật AI / MCP", "AI / MCP security"]],
  },
  {
    path: "cookies",
    vi: "Chính sách Cookie",
    en: "Cookie policy",
    viDescription:
      "Cookie phiên đăng nhập, xác minh an ninh, bộ nhớ giao diện và cách kiểm soát dữ liệu trình duyệt.",
    enDescription:
      "Session cookies, security verification, interface preferences and browser storage controls.",
    topics: [
      ["browser-storage", "Bộ nhớ trình duyệt", "Browser storage"],
      ["muc-2", "Cookie thiết yếu và an ninh", "Essential & security cookies"],
      ["muc-3", "Tùy chọn giao diện và phân tích", "Preferences & analytics"],
      ["muc-4", "Kiểm soát và xóa dữ liệu trình duyệt", "Browser data controls"],
    ],
  },
  {
    path: "partner",
    vi: "Chính sách Partner",
    en: "Partner Program",
    viDescription:
      "Cộng đồng đăng ký mới cần trên 200 thành viên thực. Giảm 10% khi mua mới hoặc gia hạn hosting đủ điều kiện.",
    enDescription:
      "New community applicants need over 200 real members. Get 10% off eligible hosting purchases and renewals.",
    topics: [
      ["muc-2", "Tư cách Partner", "Partner status"],
      ["muc-3", "Ưu đãi Partner", "Partner benefits"],
      ["partner-voucher", "Tài khoản và voucher 10%", "Account and 10% voucher"],
      ["muc-13", "Dữ liệu và backup", "Data & backups"],
    ],
  },
];
export function PolicyCenter({ locale = "vi" }: { locale?: Locale }) {
  const en = locale === "en";
  const title = en ? "Policy center" : "Trung tâm chính sách";
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    url: `${siteUrl}${en ? "/en" : ""}/policies/`,
    inLanguage: locale,
    dateModified: "2026-12-26",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: documents.length,
      itemListElement: documents.map((doc, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: en ? doc.en : doc.vi,
        url: `${siteUrl}${en ? "/en" : ""}/${doc.path}/`,
      })),
    },
  };
  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\u003c"),
        }}
      />
      <div className="page-container">
        <header className="page-heading">
          <p className="eyebrow">
            STA Cloud · {en ? "Terms & policies" : "Điều khoản & chính sách"}
          </p>
          <h1>{title}</h1>
          <p>
            {en
              ? "Seven documents. One place to understand your service, payments, data and support. Choose a document or go directly to a topic below."
              : "7 văn bản tại một nơi để hiểu rõ dịch vụ, thanh toán, dữ liệu và hỗ trợ. Chọn chính sách hoặc đi thẳng đến nội dung bạn cần bên dưới."}
          </p>
          <p className="text-sm">
            {en ? "Reviewed: 26 December 2026" : "Rà soát nội dung: 26/12/2026"}
          </p>
          <a className="action-link mt-2" href={localizedPath("policies/changelog", locale)}>{en ? "Policy change history →" : "Lịch sử thay đổi chính sách →"}</a>
        </header>
        <table className="policy-examples policy-summary">
          <caption>{en ? "Policies at a glance" : "Tra cứu nhanh chính sách"}</caption>
          <thead><tr><th scope="col">{en ? "Topic" : "Chủ đề"}</th><th scope="col">{en ? "Key points" : "Nội dung chính"}</th></tr></thead>
          <tbody>{summary.map(([page, id, vi, english, textVi, textEn]) => (
            <tr key={id}>
              <th scope="row"><a className="action-link" href={localizedPath(page, locale) + "#" + id}>{en ? english : vi} →</a></th>
              <td>{en ? textEn : textVi}{page === "refund" && <> <a className="action-link" href={localizedPath(page, locale) + "#free-refunds"}>{en ? "FREE refunds" : "Hoàn FREE"} →</a></>}</td>
            </tr>
          ))}</tbody>
        </table>
        <p className="mt-4 text-sm">{en ? "Policy questions and complaints" : "Liên hệ về chính sách và khiếu nại"} · <a className="action-link" href="mailto:stacloud.dev@gmail.com">stacloud.dev@gmail.com</a></p>
        <ContactLinks />
        <aside className="my-8 rounded-xl border border-cyan-300/25 p-5 text-sm leading-7">
          <strong className="text-white">
            {en ? "Service scope" : "Phạm vi áp dụng"}
          </strong>
          <p className="mt-2">
            {en
              ? "These policies apply to STA Cloud services. Oracle Cloud VPS/GPU products introduced by STA Cloud are supplied by ICS and follow the provider’s confirmed conditions. Plan-specific FREE rules and confirmed separate agreements take precedence within their stated scope."
              : "Các chính sách áp dụng cho dịch vụ STA Cloud. VPS/GPU Oracle Cloud được STA Cloud giới thiệu do ICS cung cấp và theo điều kiện được ICS xác nhận. Quy định riêng của nhóm FREE và thỏa thuận riêng đã xác nhận được ưu tiên trong đúng phạm vi áp dụng."}
          </p>
        </aside>
        <nav
          aria-label={en ? "Seven policy documents" : "7 văn bản chính sách"}
          className="policy-directory grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {documents.map((doc, index) => (
            <article key={doc.path} className="service-card p-5 sm:p-6">
              <p className="eyebrow">0{index + 1} / STA CLOUD</p>
              <h2 className="mt-3 text-xl font-bold text-white">
                <a
                  className="inline-flex min-h-12 items-center"
                  href={localizedPath(doc.path, locale)}
                >
                  {en ? doc.en : doc.vi} ↗
                </a>
              </h2>
              <p className="my-3 text-sm leading-7">
                {en ? doc.enDescription : doc.viDescription}
              </p>
              {doc.topics.length > 0 && (
                <ul className="mt-auto border-t border-cyan-300/20 pt-3">
                  {doc.topics.map(([id, label, englishLabel]) => (
                    <li key={id}>
                      <a
                        href={`${localizedPath(doc.path, locale)}#${id}`}
                        className="inline-flex min-h-11 items-center text-xs font-semibold leading-6 text-cyan-200"
                      >
                        {en && englishLabel ? englishLabel : label} →
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </nav>
        <section className="mt-10 max-w-3xl border-t border-cyan-300/20 pt-6">
          <h2 className="section-heading">
            {en ? "Need clarification?" : "Cần làm rõ điều kiện của gói?"}
          </h2>
          <p className="mt-3 text-sm leading-7">
            {en
              ? "Ask before purchasing if you need sustained CPU, high disk I/O, particular ports, backup retention or a specific region. Public map locations and simulated pings do not confirm available inventory or latency."
              : "Hãy hỏi trước khi mua nếu cần CPU tải liên tục, I/O cao, port cụ thể, thời gian giữ backup hoặc region nhất định. Địa điểm và ping mô phỏng trên bản đồ không xác nhận tồn kho hay cam kết độ trễ."}
          </p>
          <a
            href={localizedPath("/pricing/", locale)}
            className="action-link mt-3"
          >
            {en ? "Check hosting plans →" : "Kiểm tra bảng giá hosting →"}
          </a>
        </section>
      </div>
    </SiteShell>
  );
}
