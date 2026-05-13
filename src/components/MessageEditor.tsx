import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Save, type LucideIcon } from "lucide-react";

interface Props {
  settingKey: string;
  title: string;
  description: string;
  placeholder?: string;
  icon: LucideIcon;
  accent?: string;
}

export function MessageEditor({ settingKey, title, description, placeholder, icon: Icon, accent = "bg-primary/10 text-primary" }: Props) {
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    api.get("/chatbot-settings").then((res) => {
      if (cancelled) return;
      const item = res.data.find((i: any) => i.key === settingKey);
      if (item) setValue(item.value);
    }).catch(() => {}).finally(() => !cancelled && setLoading(false));
    return () => { cancelled = true; };
  }, [settingKey]);

  const save = async () => {
    setSaving(true);
    try {
      await api.post("/chatbot-settings", { key: settingKey, value });
      toast.success(`${title} saved`);
    } catch {
      toast.error("Failed to save");
    } finally { setSaving(false); }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start gap-3">
          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${accent}`}>
            <Icon className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <Textarea
          rows={5}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={loading ? "Loading..." : placeholder}
          disabled={loading}
        />
        <div className="flex justify-end">
          <Button onClick={save} disabled={saving || loading}>
            <Save className="h-4 w-4" /> {saving ? "Saving..." : "Save Message"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
