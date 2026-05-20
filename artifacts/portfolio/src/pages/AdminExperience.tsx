import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import AdminShell from "@/lib/AdminShell";
import { T, inputStyle, labelStyle, cardStyle, btnPrimary, btnSecondary, btnDanger } from "@/lib/adminTheme";

type Exp = { id: string; company: string; role: string; duration: string; description: string; order_index: number };
const empty = { company: "", role: "", duration: "", description: "", order_index: 0 };

export default function AdminExperience() {
  const [list, setList]         = useState<Exp[]>([]);
  const [form, setForm]         = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving]     = useState(false);

  useEffect(() => {
    supabase.from("experience").select("*").order("order_index")
      .then(({ data }) => setList(data || []));
  }, []);

  const save = async () => {
    if (!form.company || !form.role) return alert("Company and role are required.");
    setSaving(true);
    if (editingId) {
      await supabase.from("experience").update(form).eq("id", editingId);
      setList(prev => prev.map(e => e.id === editingId ? { ...e, ...form } : e));
      setEditingId(null);
    } else {
      const { data, error } = await supabase.from("experience").insert(form).select();
      if (error) { alert(error.message); setSaving(false); return; }
      setList(prev => [...prev, data![0]]);
    }
    setForm(empty); setSaving(false);
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this entry?")) return;
    await supabase.from("experience").delete().eq("id", id);
    setList(prev => prev.filter(e => e.id !== id));
  };

  const startEdit = (exp: Exp) => {
    setEditingId(exp.id);
    setForm({ company: exp.company, role: exp.role, duration: exp.duration, description: exp.description, order_index: exp.order_index });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AdminShell title="Experience" subtitle="Add and edit experience entries">
      <div style={{ ...cardStyle, marginBottom: "1.5rem" }}>
        <p style={{ fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase", color: editingId ? T.purple : T.textMuted, marginBottom: "1.125rem" }}>
          {editingId ? "✏️ Editing Entry" : "Add New Entry"}
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
          {(["role", "company", "duration"] as const).map(field => (
            <div key={field} style={{ gridColumn: field === "duration" ? "span 2" : "auto" }}>
              <label style={labelStyle}>{field}</label>
              <input type="text" value={form[field]} onChange={e => setForm({ ...form, [field]: e.target.value })} style={inputStyle} />
            </div>
          ))}
        </div>
        <div style={{ marginBottom: "1.25rem" }}>
          <label style={labelStyle}>Description</label>
          <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3}
            style={{ ...inputStyle, resize: "vertical" }} />
        </div>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button onClick={save} disabled={saving} style={btnPrimary}>
            {saving ? "Saving..." : editingId ? "Update Entry" : "Add Experience"}
          </button>
          {editingId && (
            <button onClick={() => { setEditingId(null); setForm(empty); }} style={btnSecondary}>
              Cancel
            </button>
          )}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
        {list.map(exp => (
          <div key={exp.id} style={{ ...cardStyle, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontFamily: T.serif, fontSize: "0.95rem", color: T.textPrimary, margin: "0 0 0.25rem" }}>{exp.role}</p>
              <p style={{ fontSize: "0.78rem", color: T.purple, margin: "0 0 0.25rem" }}>{exp.company}{exp.duration ? ` · ${exp.duration}` : ""}</p>
              <p style={{ fontSize: "0.78rem", color: T.textMuted, margin: 0 }}>{exp.description}</p>
            </div>
            <div style={{ display: "flex", gap: "0.5rem", flexShrink: 0 }}>
              <button onClick={() => startEdit(exp)} style={{ background: T.purpleDim, border: `0.5px solid ${T.purpleBorder}`, borderRadius: "6px", color: T.purple, fontSize: "0.72rem", padding: "0.35rem 0.75rem", cursor: "pointer" }}>
                Edit
              </button>
              <button onClick={() => remove(exp.id)} style={btnDanger}>Delete</button>
            </div>
          </div>
        ))}
        {list.length === 0 && <p style={{ color: T.textDim, textAlign: "center", padding: "2rem", fontSize: "0.875rem" }}>No entries yet.</p>}
      </div>
    </AdminShell>
  );
}