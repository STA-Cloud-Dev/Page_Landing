import { vietnameseOpenGraph } from '@/lib/site-seo';
import { localizedAlternates } from "@/lib/site-seo";
import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import {
  partnerLastUpdated,
  partnerSections,
} from "@/components/legal/legal-content";

export const metadata: Metadata = {
  alternates: { canonical: "https://stacloud.eu.cc/partner" },
  title: "Partner Program | STACloud",
  description:
    "Điều kiện Partner cho cộng đồng trên 200 thành viên thực, giảm 10% khi mua mới và gia hạn hosting đủ điều kiện tại STA Cloud.",
};

metadata.alternates = localizedAlternates("/partner/");

metadata.openGraph = vietnameseOpenGraph(metadata, '/partner/');

export default function PartnerPage() {
  return (
    <LegalPage
      eyebrow="Partner"
      title="STACloud Partner Program"
      intro="Cộng đồng đăng ký mới cần trên 200 thành viên thực và có hoạt động gần đây. Partner được duyệt hưởng mức giảm 10% khi mua mới hoặc gia hạn hosting đủ điều kiện."
      lastUpdated={partnerLastUpdated}
      sections={partnerSections}
    />
  );
}
