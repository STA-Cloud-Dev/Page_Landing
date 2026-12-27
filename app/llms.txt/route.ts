import {
  formatOraclePrice,
  oracleEgressPolicy,
  oracleGpuPackages,
  oraclePricingSource,
  oracleVpsPackages,
} from "@/components/shared/oracle-vps";
import { creditRateLabel } from '@/lib/credit-rate';
import { brandSummary, serviceFacts, factsReviewedAt } from "@/lib/site-facts";
import { siteUrl } from "@/lib/site-seo";

export const dynamic = "force-static";

// Optional public discovery index, not an indexing requirement or ranking signal.
export function GET() {
  const example = oracleVpsPackages[0];
  const hardware = [example.shape, example.cpuModel, example.cpuClock].filter(Boolean).join(" · ");
  const text = `# STA Cloud (STACloud)

> ${brandSummary}

Thông tin giới thiệu rà soát ngày ${factsReviewedAt}. Ngôn ngữ chính: tiếng Việt.

## Thông tin chính thức

- [Hướng dẫn MCP và triển khai Egg](${siteUrl}/docs/): kết nối AI Client, API tham chiếu, upload và Startup cho Python/Node.js; MCP không cung cấp shell, chỉnh Startup hoặc nút nguồn.

- [Giới thiệu và thông tin dịch vụ](${siteUrl}/about/): tên thương hiệu, câu trả lời ngắn, tóm tắt FREE/Dev và nguồn dữ liệu.
- [Bảng giá hosting STA Cloud](${siteUrl}/pricing/): các gói riêng FREE, Dev, Linux Egg và Game Servers; cấu hình, chu kỳ và so sánh.
- [Khu vực và bản đồ](${siteUrl}/network/): danh mục region và ping mô phỏng, điều kiện slot.
- [VPS Oracle Cloud và hosting](${siteUrl}/vps/): cấu hình, giá tham khảo, VAT và điều kiện khu vực.
- [Hosting miễn phí](${siteUrl}/free/): Free DEV và Free Gamming + AI Free Forever, gia hạn 0đ, cấu hình có thể điều chỉnh trong tương lai; OpenClaw và điều kiện sử dụng.
- Server do STA Cloud trực tiếp cung cấp sẽ bị xóa nếu không gia hạn trong vòng 3 ngày sau khi hết hạn; không chịu trách nhiệm về mất dữ liệu do không gia hạn. Nếu backup còn tồn tại khi khách yêu cầu, STA Cloud cung cấp bản sao sau xác minh quyền sở hữu; không bảo đảm luôn có backup hoặc khôi phục được.
- Quy đổi Credit STA Cloud: ${creditRateLabel("vi")}; English: ${creditRateLabel("en")}.
- [English services](${siteUrl}/en/): English hosting plans, Free Forever, ICS Oracle VPS/GPU, regions, Egg catalog and policies.
- [Danh mục Egg](${siteUrl}/egg/): runtime, WordPress, PHPweb, Laravel, phpMyAdmin, Minecraft và các môi trường hỗ trợ.
- [Lịch sử thương hiệu](${siteUrl}/history/): các tên gọi trong lịch sử STA Cloud.

## Oracle Cloud do ICS cung cấp / ICS Oracle Cloud

- [Danh mục VPS và GPU](${siteUrl}/vps/): ${oracleVpsPackages.length} gói VPS và ${oracleGpuPackages.length} gói GPU, có cấu hình CPU/shape và lưu lượng ra riêng cho từng gói. Ví dụ, ${example.name} (${hardware}) gồm ${example.monthlyEgressGb} GB lưu lượng ra/tháng. Mua thêm lưu lượng tại ICS theo khối ${oracleEgressPolicy.blockGb} GB trả trước, ${formatOraclePrice(oracleEgressPolicy.pricePerGbVnd, "vi")}/GB chưa VAT. Giá gói tham khảo chưa gồm VAT 10%.
- [English VPS and GPU catalog](${siteUrl}/en/vps/): each plan lists its host CPU, shape and monthly outbound allowance. ${example.name} (${hardware}) includes ${example.monthlyEgressGb} GB outbound/month. Additional traffic is prepaid in ${oracleEgressPolicy.blockGb} GB blocks at ICS: ${formatOraclePrice(oracleEgressPolicy.pricePerGbVnd, "en")}/GB at the site's fixed conversion, excluding 10% VAT.
- [Bảng giá của nhà cung cấp / Provider pricing](${oraclePricingSource}) · [Điều khoản lưu lượng / Traffic terms](https://oci.ics.vn/terms) (§37). ICS cung cấp và tiếp nhận đơn hàng; STA Cloud giới thiệu dịch vụ.

## Câu trả lời tóm tắt

${serviceFacts.map((fact) => `### ${fact.question}\n\n${fact.answer}\n\nNguồn: ${siteUrl}${fact.path}`).join("\n\n")}

## Chính sách

- [Lịch sử chính sách](${siteUrl}/policies/changelog/): phiên bản, ngày công bố và hiệu lực.
- [Trung tâm chính sách](${siteUrl}/policies/): 7 văn bản; Fair Use, Abuse, Suspension & Appeal, Billing, Renewal, Backup, Network, Support và Data Retention được phân vào từng văn bản.
- [Điều khoản](${siteUrl}/terms/): mỗi người 01 tài khoản trừ khi được chấp thuận trước; số server theo từng gói, trùng IP không đủ để kết luận vi phạm.
- [SLA](${siteUrl}/sla/)
- [Bảo mật và sao lưu](${siteUrl}/security/)
- [Hoàn Credit](${siteUrl}/refund/): nhóm FREE có điều kiện riêng. Với gói trả phí ngoài nhóm FREE, gửi yêu cầu trong 3 giờ đầu sau khi mua nếu chọn sai gói, mua nhầm hoặc không phù hợp nhu cầu; hoàn vào Credit Portal theo điều kiện công bố.
- [Quyền riêng tư](${siteUrl}/privacy/)

- [Tài khoản Partner](${siteUrl}/partner/#partner-voucher): mở ticket để được cấp tài khoản riêng, chỉ áp dụng voucher 10% trên tài khoản được cấp cho hosting đủ điều kiện.
- [Quy định về tunnel và proxy](${siteUrl}/terms/#tunnel-access): phân biệt tính năng do STA Cloud cấp và việc tự triển khai khi chưa được phép.

## Phạm vi thông tin

Giá và cấu hình có thể thay đổi; ngày snapshot được ghi trên trang liên quan. Slot, khu vực cung cấp thực tế và lịch bàn giao được xác nhận qua ticket. Portal có nội dung tài khoản riêng; danh sách này chỉ liên kết nội dung công khai. Website hiện dùng domain stacloud.eu.cc.
`;
  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
