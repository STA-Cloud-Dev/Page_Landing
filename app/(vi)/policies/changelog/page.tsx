import type { Metadata } from "next";
import { PolicyHistory } from "@/components/legal/policy-history";
import { localizedAlternates, vietnameseOpenGraph } from "@/lib/site-seo";

export const metadata: Metadata = {
  title: "Lịch sử thay đổi chính sách | STA Cloud",
  description: "Tra cứu phiên bản, ngày công bố, ngày hiệu lực và nội dung thay đổi trong 7 chính sách của STA Cloud.",
  alternates: localizedAlternates("/policies/changelog/"),
};
metadata.openGraph = vietnameseOpenGraph(metadata, "/policies/changelog/");
export default function Page() { return <PolicyHistory locale="vi" />; }
