import { PolicyHistory } from "@/components/legal/policy-history";
import { englishMetadata } from "@/lib/i18n/metadata";

export const metadata = englishMetadata("policies/changelog");
export default function Page() { return <PolicyHistory locale="en" />; }
