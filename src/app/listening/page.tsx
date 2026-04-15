import { getSection } from "@/lib/kb";
import SectionPage from "@/components/SectionPage";

export default async function ListeningPage() {
  const data = await getSection("listening");
  return <SectionPage title="Listening" data={data} themeKey="listening" />;
}
