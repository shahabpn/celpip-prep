import { getSection } from "@/lib/kb";
import SectionPage from "@/components/SectionPage";

export default async function ReadingPage() {
  const data = await getSection("reading");
  return <SectionPage title="Reading" data={data} themeKey="reading" />;
}
