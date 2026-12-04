import { Layout } from "@/components/layout";
import { SEO } from "@/components/seo";
import { EventCollaboration } from "@/components/event-collaboration";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/wouter";
import { ArrowLeft } from "lucide-react";
import { EVENT_COLLABORATION } from "@/data/event-collaboration";

export default function KolaborasiAcaraPage() {
  return <Layout>
    <SEO title="Kolaborasi Acara Café & Tempat Wisata — Nempo.id" description={EVENT_COLLABORATION.description} path="/kolaborasi-acara" />
    <div className="eo-collaboration border-b border-border bg-secondary px-5 py-3">
      <div className="mx-auto max-w-6xl"><Button asChild variant="ghost" className="px-0 text-sm"><Link href="/event-organizer"><ArrowLeft />Event Organizer</Link></Button></div>
    </div>
    <EventCollaboration />
  </Layout>;
}