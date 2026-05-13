import { createFileRoute } from "@tanstack/react-router";
import { MessageEditor } from "@/components/MessageEditor";
import { ServicesManager } from "@/components/ServicesManager";
import { Hand, CalendarCheck, Clock, Heart } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/chatbot-flow")({
  head: () => ({ meta: [{ title: "Chatbot Flow — WA Automation" }] }),
  component: ChatbotFlow,
});

function ChatbotFlow() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Chatbot Flow</h1>
        <p className="text-muted-foreground">Configure automated WhatsApp messages and the services your bot offers.</p>
      </div>

      <Tabs defaultValue="messages" className="space-y-6">
        <TabsList>
          <TabsTrigger value="messages">Messages</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
        </TabsList>

        <TabsContent value="messages" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <MessageEditor
              settingKey="welcome_message"
              title="Welcome Message"
              description="Sent when a new lead messages your WhatsApp number."
              placeholder="Hi! Welcome to..."
              icon={Hand}
              accent="bg-primary/10 text-primary"
            />
            <MessageEditor
              settingKey="booking_message"
              title="Booking Message"
              description="Sent after the lead chooses a service."
              placeholder="Great choice! Let's book..."
              icon={CalendarCheck}
              accent="bg-success/15 text-success"
            />
            <MessageEditor
              settingKey="datetime_message"
              title="Date & Time Message"
              description="Asks the user to share a preferred date and time."
              placeholder="When would suit you best?"
              icon={Clock}
              accent="bg-warning/15 text-warning"
            />
            <MessageEditor
              settingKey="thankyou_message"
              title="Thank You Message"
              description="Closing message after the booking is confirmed."
              placeholder="Thanks! We'll be in touch."
              icon={Heart}
              accent="bg-accent text-accent-foreground"
            />
          </div>
        </TabsContent>

        <TabsContent value="services">
          <ServicesManager />
        </TabsContent>
      </Tabs>
    </div>
  );
}
