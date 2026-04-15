import { getSection } from "@/lib/kb";
import SectionPage from "@/components/SectionPage";

export default async function SpeakingPage() {
  const data = await getSection("speaking");
  return <SectionPage title="Speaking" data={data} themeKey="speaking" />;
}
