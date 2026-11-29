import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { SectionExtras, SectionView } from "@/components/Sections";
import { getContent } from "@/content/store";
import { isCreator } from "@/lib/auth";
import type { SectionId } from "@/content/types";

export const dynamic = "force-dynamic";

const IDS = ["about", "journey", "experience", "education", "projects", "skills", "interests", "beyond", "achievements", "notes", "contact"];

type Params = { section: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { section } = await params;
  const meta = (await getContent()).sections.find((s) => s.id === section);
  if (!meta) return {};
  return { title: meta.label, description: meta.intro || undefined, alternates: { canonical: `/${meta.id}` }, robots: meta.visible ? undefined : { index: false } };
}

export default async function SectionPage({ params }: { params: Promise<Params> }) {
  const { section } = await params;
  if (!IDS.includes(section)) notFound();
  const [content, creator] = await Promise.all([getContent(), isCreator()]);
  const meta = content.sections.find((s) => s.id === section);
  if (!meta || (!meta.visible && !creator)) notFound();
  return (
    <>
      <Nav />
      <main id="main" className="pt-16">
        <SectionView id={section as SectionId} />
        <SectionExtras id={section as SectionId} />
      </main>
      <Footer />
    </>
  );
}
