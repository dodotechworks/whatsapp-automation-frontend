import { createFileRoute } from "@tanstack/react-router";
import { MessageEditor } from "@/components/MessageEditor";
import { BellRing, Clock3, RefreshCw } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const Route = createFileRoute("/followups")({
  head: () => ({ meta: [{ title: "Followups — WA Automation" }] }),
  component: Followups,
});

function Followups() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Follow-ups</h1>
        <p className="text-muted-foreground">Edit the messages your bot sends to re-engage leads.</p>
      </div>

      <Card className="border-dashed">
        <CardContent className="p-4 text-sm text-muted-foreground flex items-center gap-2">
          <BellRing className="h-4 w-4 text-primary" />
          Follow-up automation logic isn't wired yet — for now you can configure the message templates below.
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <MessageEditor
          settingKey="followup_first_message"
          title="First Follow-up"
          description="Sent if the lead doesn't respond within a few hours."
          placeholder="Hey, just checking in..."
          icon={Clock3}
          accent="bg-primary/10 text-primary"
        />
        <MessageEditor
          settingKey="followup_second_message"
          title="Second Follow-up"
          description="A nudge after a day of silence."
          placeholder="Still interested? Let me know..."
          icon={RefreshCw}
          accent="bg-warning/15 text-warning"
        />
        <MessageEditor
          settingKey="followup_final_message"
          title="Final Follow-up"
          description="Last attempt before marking the lead as dropped."
          placeholder="No worries if the timing isn't right..."
          icon={BellRing}
          accent="bg-destructive/10 text-destructive"
        />
      </div>
    </div>
  );
}
