import { SiteShell } from "@/components/shared/site-shell";
import { localizedPath, type Locale } from "@/lib/i18n/config";

type Release = {
  version: string;
  published: string;
  effective?: string;
  changes: [string, string, string][];
};

const releases: Release[] = [
  {
    version: "2026.12.26.2", published: "2026-12-26", effective: "2026-12-26",
    changes: [
      ["security/#backup-restore", "Làm rõ thời gian lưu bản sao dự phòng, thường từ 2 tuần đến 1 tháng kể từ ngày tạo.", "Clarified the usual infrastructure backup retention period of 2 weeks to 1 month from creation."],
      ["terms/#policy-changes", "Thống nhất quy định báo trước và bảo vệ chu kỳ đã thanh toán. Thêm bảng tóm tắt và liên kết giữa các văn bản.", "Consolidated advance notice and paid-cycle protections. Added a summary and links between documents."],
    ],
  },
  {
    version: "2026.12.26.1", published: "2026-12-26",
    changes: [
      ["terms/#tunnel-access", "Phân biệt kết nối do STA Cloud cấp với tunnel, proxy và remote tự triển khai.", "Distinguished approved access from customer-operated tunnels, proxies and remote services."],
      ["sla/#sla-credit", "Làm rõ chuyển Node và cách phân bổ phí khi tính bồi hoàn theo tháng.", "Clarified server migration and monthly service credit calculations."],
      ["refund/#plan-changes", "Bổ sung đổi gói, voucher và đối soát Credit khi xóa server.", "Added plan changes, vouchers and Credit reconciliation after deletion."],
      ["partner/#partner-voucher", "Quy định tài khoản riêng cho voucher Partner.", "Specified the dedicated account for Partner vouchers."],
      ["privacy/#mcp-logs", "Công bố nhật ký MCP, quyền Subuser và dữ liệu lưu trong trình duyệt.", "Documented MCP logs, subuser access and browser storage."],
    ],
  },
  {
    version: "2026.12.20.2", published: "2026-12-20",
    changes: [["partner/#partner-voucher", "Đổi ưu đãi Partner từ 20% xuống 10% cho lần mua hoặc gia hạn tiếp theo sau thông báo. Cộng đồng mới cần trên 200 thành viên thực.", "Changed the Partner rate from 20% to 10% for the next purchase or renewal after notice. New communities need over 200 real members."]],
  },
  {
    version: "2026.12.20.1", published: "2026-12-20", effective: "2026-12-20",
    changes: [
      ["terms/#free-registration", "Công bố lịch mở slot FREE, làm rõ Activity và cách làm tròn phí lấy backup theo GB.", "Published FREE slot dates and clarified Activity and whole-GB backup charges."],
      ["privacy/#ai-mcp-data", "Thêm quy định về kết nối AI và dữ liệu chia sẻ qua MCP.", "Added AI connection and MCP data sharing rules."],
    ],
  },
  {
    version: "2026.12.12", published: "2026-12-12",
    changes: [["refund/#free-refunds", "Phân biệt xóa theo yêu cầu với xóa do không hoạt động hoặc hết hạn. Tách quyền lợi backup của nhóm FREE và server mua.", "Distinguished requested deletion from inactivity and expiry. Separated FREE and paid backup benefits."]],
  },
];

export function PolicyHistory({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const date = (day: string) => <time dateTime={day}>{day.split("-").reverse().join("/")}</time>;
  return <SiteShell><div className="page-container">
    <header className="page-heading">
      <a className="action-link" href={localizedPath("policies", locale)}>{en ? "← Policy center" : "← Trung tâm chính sách"}</a>
      <h1>{en ? "Policy change history" : "Lịch sử thay đổi chính sách"}</h1>
      <p>{en ? "Versions identify published updates. Links open the current provisions. Where no separate effective date was recorded, see the transition rule in the relevant policy." : "Mã phiên bản được đặt theo đợt công bố. Liên kết dẫn tới điều khoản hiện hành. Khi bản cũ không ghi ngày hiệu lực riêng, hãy xem điều kiện chuyển tiếp của từng chính sách."}</p>
    </header>
    <div className="legal-content mt-6">{releases.map(item => <article key={item.version} className="legal-article" id={"v-" + item.version}>
      <h2>{en ? "Version" : "Phiên bản"} {item.version}</h2>
      <dl className="mt-3 flex flex-wrap gap-5 text-sm">
        <div><dt>{en ? "Published" : "Ngày công bố"}</dt><dd className="font-bold text-white">{date(item.published)}</dd></div>
        <div><dt>{en ? "Effective" : "Ngày hiệu lực"}</dt><dd className="font-bold text-white">{item.effective ? date(item.effective) : en ? "Not separately specified" : "Chưa công bố riêng"}</dd></div>
      </dl>
      <ul>{item.changes.map(([path, vi, english]) => {
        const [page, id] = path.split("#");
        return <li key={path}><a className="underline underline-offset-4 hover:text-cyan-200" href={localizedPath(page, locale) + "#" + id}>{en ? english : vi}</a></li>;
      })}</ul>
    </article>)}</div>
  </div></SiteShell>;
}
