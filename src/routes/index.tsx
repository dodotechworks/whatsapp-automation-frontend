import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { api, type Lead } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, CheckCircle2, XCircle, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Dashboard — WA Automation" }] }),
  component: Dashboard,
});

function Dashboard() {
  const converted = useQuery({
    queryKey: ["leads", "converted"],
    queryFn: async () => (await api.get<Lead[]>("/leads/converted")).data,
  });
  const dropped = useQuery({
    queryKey: ["leads", "dropped"],
    queryFn: async () => (await api.get<Lead[]>("/leads/dropped")).data,
  });

  const convertedCount = converted.data?.length ?? 0;
  const droppedCount = dropped.data?.length ?? 0;
  const total = convertedCount + droppedCount;
  const rate = total ? Math.round((convertedCount / total) * 100) : 0;

  const stats = [
    { label: "Total Leads", value: total, icon: Users, tone: "text-primary", bg: "bg-primary/10" },
    { label: "Converted", value: convertedCount, icon: CheckCircle2, tone: "text-success", bg: "bg-success/10" },
    { label: "Dropped", value: droppedCount, icon: XCircle, tone: "text-destructive", bg: "bg-destructive/10" },
    { label: "Conversion Rate", value: `${rate}%`, icon: TrendingUp, tone: "text-warning", bg: "bg-warning/10" },
  ];

  // Group by service
  const serviceMap = new Map<string, { converted: number; dropped: number }>();
  converted.data?.forEach((l) => {
    const k = l.Service || "Other";
    const v = serviceMap.get(k) || { converted: 0, dropped: 0 };
    v.converted++;
    serviceMap.set(k, v);
  });
  dropped.data?.forEach((l) => {
    const k = l.Service || "Other";
    const v = serviceMap.get(k) || { converted: 0, dropped: 0 };
    v.dropped++;
    serviceMap.set(k, v);
  });
  const chartData = Array.from(serviceMap.entries()).map(([name, v]) => ({ name, ...v }));

  const pieData = [
    { name: "Converted", value: convertedCount },
    { name: "Dropped", value: droppedCount },
  ];
  const pieColors = ["oklch(0.65 0.16 152)", "oklch(0.6 0.22 25)"];

  const recent = [...(converted.data ?? []), ...(dropped.data ?? [])].slice(0, 6);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Overview of your WhatsApp automation performance.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                  <p className="mt-1 text-3xl font-bold">{s.value}</p>
                </div>
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${s.bg}`}>
                  <s.icon className={`h-5 w-5 ${s.tone}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Leads by Service</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="conv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.65 0.16 152)" stopOpacity={0.6} />
                      <stop offset="100%" stopColor="oklch(0.65 0.16 152)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="drop" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.6 0.22 25)" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="oklch(0.6 0.22 25)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} allowDecimals={false} />
                  <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8 }} />
                  <Area type="monotone" dataKey="converted" stroke="oklch(0.58 0.15 152)" fill="url(#conv)" />
                  <Area type="monotone" dataKey="dropped" stroke="oklch(0.6 0.22 25)" fill="url(#drop)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Conversion Split</CardTitle></CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} paddingAngle={4}>
                    {pieData.map((_, i) => <Cell key={i} fill={pieColors[i]} />)}
                  </Pie>
                  <Legend />
                  <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Recent Leads</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-muted-foreground border-b">
                <tr>
                  <th className="py-2 font-medium">Name</th>
                  <th className="py-2 font-medium">Service</th>
                  <th className="py-2 font-medium">WhatsApp</th>
                  <th className="py-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((l, i) => (
                  <tr key={i} className="border-b last:border-0">
                    <td className="py-3">{l.Name || "-"}</td>
                    <td className="py-3">{l.Service || "-"}</td>
                    <td className="py-3 font-mono text-xs">{l.WhatsApp || l.Mobile || "-"}</td>
                    <td className="py-3">
                      <Badge variant={l.Status?.toLowerCase().includes("convert") ? "default" : "secondary"}>
                        {l.Status || "-"}
                      </Badge>
                    </td>
                  </tr>
                ))}
                {recent.length === 0 && (
                  <tr><td colSpan={4} className="py-6 text-center text-muted-foreground">No leads yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
