import { homeConfig } from "@/components/home/content";
import {
  oracleVpsPackages,
  oracleGpuPackages,
  oracleServicePlans,
  oraclePricingDate,
  oraclePricingSource,
  oracleEgressPolicy,
  oracleStandardBandwidthMbps,
  oracleStandardCpuBaselinePercent,
  formatOraclePrice,
} from "./oracle-vps";
import { siteUrl } from "@/lib/site-seo";
import { localizedPath, type Locale } from "@/lib/i18n/config";
type OraclePlan = (typeof oracleVpsPackages)[number] | (typeof oracleGpuPackages)[number];

function CpuSpec({ plan }: { plan: OraclePlan }) {
  return (
    <>
      <span className="block font-semibold">{plan.cpuModel}</span>
      <span className="mt-1 block text-xs">
        {[plan.cpu, plan.cpuClock].filter(Boolean).join(" · ")}
      </span>
    </>
  );
}

function EgressSpec({ gb, locale }: { gb: number; locale: Locale }) {
  const en = locale === "en";
  const amount = gb.toLocaleString(en ? "en-US" : "vi-VN");
  const rate = formatOraclePrice(oracleEgressPolicy.pricePerGbVnd, locale);
  return (
    <>
      <span className="block font-semibold">
        {en ? `${amount} GB outbound/month` : `${amount} GB lưu lượng ra/tháng`}
      </span>
      <span className="mt-1 block text-xs">
        {en ? `Extra: ${rate}/GB (excl. VAT)` : `Mua thêm: ${rate}/GB (chưa VAT)`}
      </span>
    </>
  );
}

export function OracleCatalog({ locale = "vi" }: { locale?: Locale }) {
  const en = locale === "en";
  const canonical = `${siteUrl}${en ? "/en" : ""}/vps/`;
  const groups = [
    {
      id: "standard",
      name: en ? "Standard" : "Tiêu chuẩn",
      source: "Starter",
      description: en
        ? "For small websites, development and lightweight services."
        : "VPS cho website nhỏ, môi trường phát triển và dịch vụ nhẹ.",
      packages: oracleVpsPackages.filter((p) => p.name.startsWith("Starter")),
    },
    {
      id: "premium",
      name: en ? "Premium" : "Cao cấp",
      source: "Professional",
      description: en
        ? "More CPU, RAM and storage for growing applications."
        : "Thêm CPU, RAM và lưu trữ cho ứng dụng có nhu cầu tài nguyên lớn hơn.",
      packages: oracleVpsPackages.filter((p) =>
        p.name.startsWith("Professional"),
      ),
    },
    {
      id: "enterprise",
      name: en ? "Enterprise" : "Doanh nghiệp",
      source: "Enterprise",
      description: en
        ? "Large compute and memory configurations. Confirm operational needs with ICS."
        : "Các cấu hình CPU và bộ nhớ lớn; trao đổi yêu cầu vận hành với ICS.",
      packages: oracleVpsPackages.filter((p) =>
        p.name.startsWith("Enterprise"),
      ),
    },
    {
      id: "gpu",
      name: "AI / GPU",
      source: "GPU Compute",
      description: en
        ? "GPU compute. Compare accelerator models, counts and per-GPU memory."
        : "Máy chủ tăng tốc GPU; so sánh loại GPU, số lượng và bộ nhớ mỗi GPU.",
      packages: oracleGpuPackages,
    },
  ];
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: en
      ? "Oracle Cloud VPS and GPU supplied by ICS"
      : "Sản phẩm VPS và GPU Oracle Cloud do ICS cung cấp",
    url: canonical,
    itemListElement: oracleServicePlans.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: p.name,
        url: oraclePricingSource,
        provider: {
          "@type": "Organization",
          name: "ICS",
          url: "https://oci.ics.vn/",
        },
      },
    })),
  };
  const buy = en ? "View & buy at ICS ↗" : "Xem & mua tại ICS ↗";
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\u003c"),
        }}
      />
      <div className="page-container">
        <header className="page-heading">
          <p className="eyebrow">
            {en
              ? "ICS products · Introduced by STA Cloud"
              : "Sản phẩm ICS · STA Cloud giới thiệu"}
          </p>
          <h1>
            Oracle Cloud.
            <br />
            {en
              ? "VPS & GPU for your workload."
              : "VPS & GPU cho từng nhu cầu."}
          </h1>
          <p>
            {en
              ? "Choose a product group below. ICS supplies these products and handles purchases. Buy directly from ICS or contact STA Cloud for advice."
              : "Chọn cấu hình theo nhóm bên dưới. ICS là bên cung cấp sản phẩm và tiếp nhận mua hàng; bạn có thể mua trực tiếp tại ICS hoặc liên hệ STA Cloud để được tư vấn."}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a className="button-primary" href={oraclePricingSource}>
              {en ? "ICS pricing ↗" : "Đến bảng giá ICS ↗"}
            </a>
            <a className="button-secondary" href={homeConfig.discordUrl}>
              {en ? "Ask STA Cloud" : "Liên hệ STA Cloud"}
            </a>
          </div>
        </header>
        <nav
          className="oracle-tabs"
          aria-label={en ? "Oracle product groups" : "Nhóm sản phẩm Oracle ICS"}
        >
          {groups.map((g) => (
            <a className="filter-chip border-0" key={g.id} href={`#${g.id}`}>
              {g.name}
              <span className="text-xs">{g.packages.length}</span>
            </a>
          ))}
        </nav>
        <p className="mt-4 text-xs leading-6">
          {en
            ? `USD prices use US$1 = 25,000 VND and are rounded to two decimal places. Reference monthly prices exclude 10% VAT, Windows licensing and additional services. ICS prices checked on ${oraclePricingDate}. Confirm region, availability and total price with ICS. Extra outbound transfer is prepaid in ${oracleEgressPolicy.blockGb} GB blocks.`
            : `Giá tham khảo theo tháng, chưa gồm VAT 10%, bản quyền Windows và dịch vụ bổ sung. Đối chiếu giá ICS ngày ${oraclePricingDate}. Vui lòng xác nhận khu vực, tình trạng còn gói và tổng chi phí với ICS. Khi cần vượt hạn mức lưu lượng ra, khách mua thêm theo khối ${oracleEgressPolicy.blockGb} GB trả trước.`}
          {" "}
          <a className="action-link" href="https://oci.ics.vn/terms">
            {en ? "ICS traffic terms (§37)" : "Điều khoản lưu lượng ICS (§37)"}
          </a>
        </p>
        <details className="mt-2 text-sm leading-6">
          <summary className="cursor-pointer py-3 font-semibold text-cyan-200">
            {en ? "CPU speeds and monthly traffic limits" : "Cách đọc xung CPU và hạn mức lưu lượng"}
          </summary>
          <ul className="list-disc space-y-2 pl-5">
            <li>{en
              ? "Clock pairs show the host CPU’s base and maximum boost frequencies, not guaranteed VM speeds. Plan resources and vCPU counts follow ICS listings."
              : "Hai mức GHz lần lượt là xung cơ bản và xung tăng tốc tối đa của CPU máy chủ vật lý. Tốc độ thực tế có thể khác. Số vCPU và tài nguyên gói theo công bố của ICS."}
              {" "}<a className="action-link" href="https://docs.oracle.com/en-us/iaas/Content/Compute/References/computeshapes.htm">Oracle Compute Shapes ↗</a>
            </li>
            <li>{en
              ? "Only outbound traffic counts. The allowance resets at midnight on the first day of each month in Vietnam. Unused traffic does not carry over. Extra blocks are non-refundable and expire at month-end."
              : "ICS chỉ tính lưu lượng ra. Hạn mức đặt lại lúc 0 giờ ngày 1 hằng tháng theo giờ Việt Nam. Phần dư không cộng dồn. Lưu lượng mua thêm hết hiệu lực cuối tháng và không được hoàn tiền."}</li>
            <li>{en
              ? "When the quota runs out, enabled auto-purchase uses your ICS balance within your spending limit. If no additional block can be purchased, the VM pauses until you buy more or the month resets."
              : "Khi hết hạn mức, nếu bật tự động mua thêm, ICS trừ ví theo giới hạn chi tiêu đã đặt. Nếu không mua thêm được hoặc đã tắt tính năng này, máy ảo tạm dừng đến khi bạn mua thêm hoặc sang tháng mới."}</li>
          </ul>
        </details>
        {groups.map((g) => (
          <section
            className="oracle-section"
            key={g.id}
            id={g.id}
            aria-labelledby={`${g.id}-title`}
          >
            <p className="eyebrow">{g.source}</p>
            <h2 id={`${g.id}-title`} className="section-heading mt-2">
              {g.name}
            </h2>
            <p className="my-4 text-sm leading-7">
              {g.description}{" "}
              {g.id === "gpu"
                ? en
                  ? "Dedicated AI infrastructure. CPU clock speeds are listed only where published for the shape."
                  : "Hạ tầng AI chuyên dụng. Chỉ hiển thị xung nhịp CPU khi có thông số công bố cho từng shape."
                : en
                  ? `ICS lists a ${oracleStandardCpuBaselinePercent}% burstable CPU baseline and ${oracleStandardBandwidthMbps} Mbps bandwidth for these plans.`
                  : `Theo ICS, các gói này dùng CPU Burstable với mức cơ sở ${oracleStandardCpuBaselinePercent}% và băng thông ${oracleStandardBandwidthMbps} Mbps.`}
            </p>
            <div className="oracle-table table-scroll">
              <table className="comparison-table">
                <caption className="sr-only">ICS · {g.name}</caption>
                <thead>
                  <tr>
                    {[
                      en ? "Configuration" : "Cấu hình",
                      "CPU",
                      "RAM",
                      en ? "Storage / GPU" : "Ổ đĩa / GPU",
                      en ? "Outbound transfer" : "Lưu lượng ra",
                      en ? "Monthly price" : "Giá / tháng",
                      en ? "Purchase" : "Mua hàng",
                    ].map((x) => (
                      <th key={x} scope="col">
                        {x}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {g.packages.map((p) => (
                    <tr key={p.name}>
                      <th scope="row" className="text-white">
                        <span className="sr-only">ICS Oracle </span>
                        {p.name}
                        {p.shape !== p.name && (
                          <span className="mt-1 block text-xs font-normal">
                            {p.shape}
                          </span>
                        )}
                      </th>
                      <td>
                        <CpuSpec plan={p} />
                      </td>
                      <td>{p.ram}</td>
                      <td>
                        {p.storage}
                        {"gpu" in p && (
                          <p className="mt-2 font-semibold text-cyan-200">
                            {String(p.gpu)}
                          </p>
                        )}
                      </td>
                      <td>
                        <EgressSpec gb={p.monthlyEgressGb} locale={locale} />
                      </td>
                      <td className="font-semibold text-white">
                        {formatOraclePrice(p.monthlyVnd, locale)}
                        <span className="mt-1 block text-xs font-normal text-sky-200">
                          {en ? "excl. 10% VAT" : "chưa VAT 10%"}
                        </span>
                      </td>
                      <td>
                        <a
                          className="action-link whitespace-nowrap"
                          href={oraclePricingSource}
                        >
                          {buy}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="oracle-grid">
              {g.packages.map((p) => (
                <article className="service-card" key={p.name}>
                  <div className="service-card-band">
                    <p className="eyebrow">ICS · {g.source}</p>
                    <h3 className="mt-2 break-words text-xl font-bold text-white">
                      {p.name}
                    </h3>
                    {p.shape !== p.name && (
                      <p className="mt-1 break-words text-xs">{p.shape}</p>
                    )}
                  </div>
                  <div className="service-card-body">
                    <p className="plan-price text-2xl">
                      {formatOraclePrice(p.monthlyVnd, locale)}
                    </p>
                    <p className="mt-1 text-xs">
                      {en
                        ? "/ month · excl. 10% VAT"
                        : "/ tháng · chưa VAT 10%"}
                    </p>
                    <div className="mt-4 space-y-3 text-sm">
                      <p>
                        <span className="sr-only">CPU: </span>
                        <CpuSpec plan={p} />
                      </p>
                      <p>
                        <EgressSpec gb={p.monthlyEgressGb} locale={locale} />
                      </p>
                    </div>
                    {"gpu" in p && (
                      <p className="mt-4 text-sm font-semibold text-cyan-200">
                        {String(p.gpu)}
                      </p>
                    )}
                    <details className="oracle-mobile-details mt-4">
                      <summary>
                        {en ? "Specifications & limits" : "Cấu hình & giới hạn"}
                        <span aria-hidden="true">+</span>
                      </summary>
                      <dl className="oracle-specs my-3 grid grid-cols-2 gap-2">
                        {[
                          ["RAM", p.ram],
                          [en ? "Storage" : "Lưu trữ", p.storage],
                        ].map(([label, value]) => (
                          <div className="spec-tile" key={label}>
                            <dt>{label}</dt>
                            <dd>{value}</dd>
                          </div>
                        ))}
                      </dl>
                    </details>
                    <a
                      className="button-primary mt-4"
                      href={oraclePricingSource}
                    >
                      {buy}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
        <aside className="service-card p-5 text-sm leading-7">
          {en
            ? "FREE, Dev and Game Servers hosting are STA Cloud services."
            : "Hosting FREE, Dev và Game Servers là dịch vụ riêng của STA Cloud."}
          <a className="action-link" href={localizedPath("/pricing/", locale)}>
            {en
              ? "STA Cloud hosting plans →"
              : "Xem bảng giá hosting STA Cloud →"}
          </a>
        </aside>
      </div>
    </>
  );
}
