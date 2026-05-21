import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import AdminShell from "@/lib/AdminShell";
import { T, inputStyle, labelStyle, cardStyle, btnPrimary, btnSecondary, btnDanger } from "@/lib/adminTheme";

type Project = { id: string; title: string; short_desc: string; tag: string; link: string; link_label: string; status: string; order_index: number };
const empty = { title: "", short_desc: "", tag: "", tag_color: "#f5ede8", tag_text_color: "#8a4a3a", link: "", link_label: "Visit Project", status: "active", order_index: 0, logo_url: "" };

export default function AdminProjects() {
  const [list, setList]           = useState<Project[]>([]);
  const [form, setForm]           = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving]       = useState(false);

  useEffect(() => {
    supabase.from("projects").select("*").order("order_index")
      .then(({ data }) => setList(data || []));
  }, []);

  const save = async () => {
    if (!form.title.trim()) return alert("Title is required.");
    setSaving(true);
    if (editingId) {
      await supabase.from("projects").update(form).eq("id", editingId);
      setList(prev => prev.map(p => p.id === editingId ? { ...p, ...form } : p));
      setEditingId(null);
    } else {
      const { data, error } = await supabase.from("projects").insert(form).select();
      if (error) { alert(error.message); setSaving(false); return; }
      setList(prev => [...prev, data![0]]);
    }
    setForm(empty); setSaving(false);
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this project?")) return;
    await supabase.from("projects").delete().eq("id", id);
    setList(prev => prev.filter(p => p.id !== id));
  };

  const startEdit = (proj: Project) => {
    setEditingId(proj.id);
    setForm({ ...empty, title: proj.title, short_desc: proj.short_desc, tag: proj.tag, link: proj.link || "", link_label: proj.link_label || "Visit Project", status: proj.status, order_index: proj.order_index });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AdminShell title="Projects" subtitle="Add and edit portfolio projects">
      <div style={{ ...cardStyle, marginBottom: "1.5rem" }}>
        <p style={{ fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase", color: editingId ? T.purple : T.textMuted, marginBottom: "1.125rem" }}>
          {editingId ? "✏️ Editing Project" : "Add New Project"}
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {([["title", "Project Title"], ["tag", "Tag (e.g. Hardware, AI)"]] as [string, string][]).map(([key, label]) => (
            <div key={key}>
              <label style={labelStyle}>{label}</label>
              <input type="text" value={(form as any)[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} style={inputStyle} />
            </div>
          ))}
          <div>
            <label style={labelStyle}>Short Description</label>
            <textarea value={form.short_desc} onChange={e => setForm({ ...form, short_desc: e.target.value })} rows={3}
              style={{ ...inputStyle, resize: "vertical" }} />
          </div>
          <div>
            <label style={labelStyle}>Project URL (leave empty if none)</label>
            <input type="text" value={form.link} onChange={e => setForm({ ...form, link: e.target.value })} placeholder="https://..." style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Button Label</label>
            <input type="text" value={form.link_label} onChange={e => setForm({ ...form, link_label: e.target.value })} style={inputStyle} />
          </div>
          // logo 
          <div>
            <label style={labelStyle}>Logo / Icon URL (optional)</label>
            <input type="text" value={form.logo_url || ""} onChange={e => setForm({ ...form, logo_url: e.target.value })} placeholder="https://... or leave empty" style={inputStyle} />
            {form.logo_url && (
              <img src={form.logo_url} alt="logo preview" style={{ width: "40px", height: "40px", borderRadius: "8px", objectFit: "cover", marginTop: "0.5rem", border: `0.5px solid ${T.purpleBorder}` }} />
            )}
          </div>
          // till here
          <div>
            <label style={labelStyle}>Status</label>
            <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}
              style={{ ...inputStyle, appearance: "none" }}>
              <option value="active"   style={{ background: "#0a0a0a", color: "#ddd6fe" }}>Active</option>
              <option value="upcoming" style={{ background: "#0a0a0a", color: "#ddd6fe" }}>Upcoming</option>
            </select>
          </div>
        </div>
        <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.25rem" }}>
          <button onClick={save} disabled={saving} style={btnPrimary}>
            {saving ? "Saving..." : editingId ? "Update Project" : "Add Project"}
          </button>
          {editingId && (
            <button onClick={() => { setEditingId(null); setForm(empty); }} style={btnSecondary}>
              Cancel
            </button>
          )}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
        {list.map(proj => (
          <div key={proj.id} style={{ ...cardStyle, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontFamily: T.serif, fontSize: "0.95rem", color: T.textPrimary, margin: "0 0 0.25rem" }}>{proj.title}</p>
              <p style={{ fontSize: "0.75rem", color: T.purple, margin: "0 0 0.25rem" }}>{proj.tag} · {proj.status}</p>
              <p style={{ fontSize: "0.78rem", color: T.textMuted, margin: 0 }}>{proj.short_desc?.slice(0, 90)}{(proj.short_desc?.length > 90) ? "..." : ""}</p>
            </div>
            <div style={{ display: "flex", gap: "0.5rem", flexShrink: 0 }}>
              <button onClick={() => startEdit(proj)} style={{ background: T.purpleDim, border: `0.5px solid ${T.purpleBorder}`, borderRadius: "6px", color: T.purple, fontSize: "0.72rem", padding: "0.35rem 0.75rem", cursor: "pointer" }}>
                Edit
              </button>
              <button onClick={() => remove(proj.id)} style={btnDanger}>Delete</button>
            </div>
          </div>
        ))}
        {list.length === 0 && <p style={{ color: T.textDim, textAlign: "center", padding: "2rem", fontSize: "0.875rem" }}>No projects yet.</p>}
      </div>
    </AdminShell>
  );
}