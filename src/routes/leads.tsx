import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api, type Lead } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, MessageCircle, Calendar, Briefcase, Search, User } from "lucide-react";

export const Route = createFileRoute("/leads")({
  head: () => ({ meta: [{ title: "Leads — WA Automation" }] }),
  component: LeadsPage,
});

function LeadsPage() {
  const [tab, setTab] = useState<"converted" | "dropped">("converted");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setLoading(true);
    api.get<Lead[]>(`/leads/${tab}`)
      .then((res) => setLeads(res.data))
      .catch(() => setLeads([]))
      .finally(() => setLoading(false));
  }, [tab]);

  const filtered = leads.filter((l) => {
    if (!query) return true;
    const q = query.toLowerCase();
    return [l.Name, l.Email, l.Mobile, l.WhatsApp, l.Service].some((v) => v?.toLowerCase().includes(q));
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Leads</h1>
          <p className="text-muted-foreground">Browse converted and dropped conversations.</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="pl-9" placeholder="Search leads..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      <Tabs value={tab} onValueChange={(v) => setTab(v as any)}>
        <TabsList>
          <TabsTrigger value="converted">Converted</TabsTrigger>
          <TabsTrigger value="dropped">Dropped</TabsTrigger>
        </TabsList>

        <TabsContent value={tab} className="mt-6">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i}><CardContent className="p-5 h-44 animate-pulse bg-muted/50" /></Card>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <Card><CardContent className="py-16 text-center text-muted-foreground">No {tab} leads found</CardContent></Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map((l, i) => (
                <Card key={i} className="transition hover:shadow-md hover:-translate-y-0.5">
                  <CardContent className="p-5 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                        {(l.Name || "?").charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold truncate">{l.Name || "Unknown"}</p>
                        <Badge variant={tab === "converted" ? "default" : "secondary"} className="mt-0.5">
                          {l.Status || tab}
                        </Badge>
                      </div>
                    </div>
                    <div className="space-y-1.5 text-sm">
                      <Row icon={Mail} value={l.Email} />
                      <Row icon={Phone} value={l.Mobile} />
                      <Row icon={MessageCircle} value={l.WhatsApp} />
                      <Row icon={Briefcase} value={l.Service} />
                      <Row icon={Calendar} value={l["Preferred DateTime"]} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Row({ icon: Icon, value }: { icon: any; value?: string }) {
  if (!value) return null;
  return (
    <div className="flex items-center gap-2 text-muted-foreground">
      <Icon className="h-3.5 w-3.5 shrink-0" />
      <span className="truncate text-foreground/80">{value}</span>
    </div>
  );
}
