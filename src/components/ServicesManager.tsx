import { useEffect, useState } from "react";
import { api, type Service } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { FileText, Pencil, Trash2, Plus, ExternalLink } from "lucide-react";

export function ServicesManager() {
  const [formData, setFormData] = useState({ title: "", description: "", pdf_link: "" });
  const [services, setServices] = useState<Service[]>([]);
  const [editId, setEditId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchServices = async () => {
    try {
      const res = await api.get<Service[]>("/services");
      setServices(res.data);
    } catch (e) { console.error(e); }
  };

  useEffect(() => { fetchServices(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editId) {
        await api.put(`/services/${editId}`, formData);
        toast.success("Service updated");
      } else {
        await api.post("/services", formData);
        toast.success("Service added");
      }
      setFormData({ title: "", description: "", pdf_link: "" });
      setEditId(null);
      fetchServices();
    } catch (e) {
      toast.error("Something went wrong");
    } finally { setLoading(false); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this service?")) return;
    try {
      await api.delete(`/services/${id}`);
      toast.success("Service deleted");
      fetchServices();
    } catch { toast.error("Delete failed"); }
  };

  const handleEdit = (s: Service) => {
    setFormData({ title: s.title, description: s.description, pdf_link: s.pdf_link });
    setEditId(s.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      <Card className="lg:col-span-2 h-fit">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {editId ? <Pencil className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {editId ? "Edit Service" : "Add Service"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Title</label>
              <Input
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Website Development"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Description</label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Short description of the service"
                rows={4}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">PDF Link</label>
              <Input
                value={formData.pdf_link}
                onChange={(e) => setFormData({ ...formData, pdf_link: e.target.value })}
                placeholder="https://drive.google.com/..."
              />
            </div>
            <div className="flex gap-2">
              <Button type="submit" disabled={loading} className="flex-1">
                {editId ? "Update Service" : "Add Service"}
              </Button>
              {editId && (
                <Button type="button" variant="outline" onClick={() => { setEditId(null); setFormData({ title: "", description: "", pdf_link: "" }); }}>
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="lg:col-span-3 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">All Services</h3>
          <Badge variant="secondary">{services.length}</Badge>
        </div>
        {services.length === 0 && (
          <Card><CardContent className="py-10 text-center text-muted-foreground">No services yet</CardContent></Card>
        )}
        {services.map((s) => (
          <Card key={s.id} className="transition hover:shadow-md">
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h4 className="font-semibold">{s.title}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{s.description}</p>
                  {s.pdf_link && (
                    <a href={s.pdf_link} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm text-primary hover:underline">
                      <FileText className="h-3.5 w-3.5" /> View PDF <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <div className="flex gap-1">
                  <Button size="icon" variant="ghost" onClick={() => handleEdit(s)}><Pencil className="h-4 w-4" /></Button>
                  <Button size="icon" variant="ghost" onClick={() => handleDelete(s.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
