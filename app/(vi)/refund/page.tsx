import { vietnameseOpenGraph } from '@/lib/site-seo';
import { localizedAlternates } from "@/lib/site-seo";
import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import {
  refundSections,
  refundUpdated,
} from "@/components/legal/additional-policies";

export const metadata: Metadata = {
  title: "Chính sách hoàn Credit | STACloud",
  description:
    "Gói mua đủ điều kiện có thời hạn gửi yêu cầu hoàn Credit trong 3 giờ đầu. Nhóm FREE áp dụng quy định riêng về xóa server và hoàn Credit.",
  alternates: { canonical: "https://stacloud.eu.cc/refund" },
};

metadata.alternates = localizedAlternates("/refund/");

metadata.openGraph = vietnameseOpenGraph(metadata, '/refund/');

export default function PolicyPage() {
  return (
    <LegalPage
      eyebrow="Chính sách dịch vụ"
      title="Chính sách hoàn Credit"
      intro="Gói mua đủ điều kiện có thời hạn gửi yêu cầu hoàn Credit trong 3 giờ đầu. Nhóm FREE áp dụng quy định riêng về xóa server và hoàn Credit."
      lastUpdated={refundUpdated}
      sections={refundSections}
    />
  );
}
