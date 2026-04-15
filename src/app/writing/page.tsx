import { getSection } from "@/lib/kb";
import SectionPage from "@/components/SectionPage";

export default async function WritingPage() {
  const data = await getSection("writing");
  return <SectionPage title="Writing" data={data} themeKey="writing" />;
}
