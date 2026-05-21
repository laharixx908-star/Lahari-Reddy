import { useEffect, useState, useRef } from "react";
import { supabase } from "@/lib/supabase";
import AdminShell from "@/lib/AdminShell";
import { T, inputStyle, labelStyle, cardStyle, btnPrimary, btnDanger } from "@/lib/adminTheme";

type GalleryItem = { id: string; title: string; category: string; image_url: string };

export default function AdminGallery() {
  const [images, setImages]     = useState<GalleryItem[]>([]);
  const [title, setTitle]       = useState("");
  const [category, setCategory] = useState("");
  const [file, setFile]         = useState<File | null>(null);
  const [preview, setPreview]   = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    supabase.from("gallery").select("*").order("order_index")
      .then(({ data }) => setImages(data || []));
  }, []);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const upload = async () => {
    if (!file) return alert("Please select an image.");
    setUploading(true);
    const ext  = file.name.split(".").pop();
    const path = `gallery/${Date.now()}.${ext}`;
    const { error: upErr } = await supabase.storage.from("portfolio-media").upload(path, file);
    if (upErr) { alert("Upload failed: " + upErr.message); setUploading(false); return; }
    const { data: { publicUrl } } = supabase.storage.from("portfolio-media").getPublicUrl(path);
    const { data, error } = await supabase.from("gallery").insert({ title, category, image_url: publicUrl, order_index: images.length }).select();
    if (error) { alert(error.message); setUploading(false); return; }
    setImages(prev => [...prev, data![0]]);
    setTitle(""); setCategory(""); setFile(null); setPreview(null);
    if (fileRef.current) fileRef.current.value = "";
    setUploading(false);
  };

  const remove = async (id: string, image_url: string) => {
    if (!confirm("Delete this image?")) return;
    const path = image_url.split("/portfolio-media/")[1];
    if (path) await supabase.storage.from("portfolio-media").remove([path]);
    await supabase.from("gallery").delete().eq("id", id);
    setImages(prev => prev.filter(i => i.id !== id));
  };

  return (
    <AdminShell title="Gallery" subtitle="Upload and manage gallery images">
      <div style={{ ...cardStyle, marginBottom: "1.5rem" }}>
        <p style={{ fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase", color: T.textMuted, marginBottom: "1.125rem" }}>Upload New Image</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
          <div>
            <label style={labelStyle}>Title</label>
            <input type="text" value={title} onChange={e => setTitle(e.target.value)} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Category</label>
            <input type="text" value={category} onChange={e => setCategory(e.target.value)} placeholder="e.g. Events" style={inputStyle} />
          </div>
        </div>
        <div onClick={() => fileRef.current?.click()}
          style={{ border: `1.5px dashed ${T.purpleBorder}`, borderRadius: "10px", padding: "1.75rem", textAlign: "center", cursor: "pointer", marginBottom: "1rem", background: preview ? "#0a0a0a" : "transparent" }}>
          {preview ? (
            <img src={preview} alt="preview" style={{ maxHeight: "150px", maxWidth: "100%", borderRadius: "8px", objectFit: "cover" }} />
          ) : (
            <p style={{ color: T.textMuted, margin: 0, fontSize: "0.875rem" }}>Click to choose an image</p>
          )}
          <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} style={{ display: "none" }} />
        </div>
        <button onClick={upload} disabled={uploading || !file}
          style={{ ...btnPrimary, opacity: uploading || !file ? 0.5 : 1, cursor: uploading || !file ? "not-allowed" : "pointer" }}>
          {uploading ? "Uploading..." : "Upload Image"}
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "1rem" }}>
        {images.map(img => (
          <div key={img.id} style={{ background: T.bgSurface, border: `0.5px solid ${T.purpleBorder}`, borderRadius: "12px", overflow: "hidden" }}>
            <img src={img.image_url} alt={img.title} style={{ width: "100%", height: "130px", objectFit: "cover", display: "block" }} />
            <div style={{ padding: "0.75rem" }}>
              <p style={{ margin: "0 0 0.25rem", fontSize: "0.82rem", color: T.textPrimary }}>{img.title || "Untitled"}</p>
              {img.category && <p style={{ margin: "0 0 0.625rem", fontSize: "0.7rem", color: T.purple }}>{img.category}</p>}
              <button onClick={() => remove(img.id, img.image_url)} style={{ ...btnDanger, width: "100%" }}>Delete</button>
            </div>
          </div>
        ))}
        {images.length === 0 && <p style={{ color: T.textDim, gridColumn: "1/-1", textAlign: "center", padding: "2rem", fontSize: "0.875rem" }}>No images yet.</p>}
      </div>
    </AdminShell>
  );
}import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { supabase } from "@/lib/supabase";

type Blog = { id: string; title: string; slug: string; created_at: string; content: string };

export default function BlogList() {
  const [blogs, setBlogs]     = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [, navigate]          = useLocation();

  useEffect(() => {
    supabase.from("blogs").select("id,title,slug,created_at,content")
      .eq("published", true).order("created_at", { ascending: false })
      .then(({ data }) => { setBlogs(data || []); setLoading(false); });
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "var(--background, #fdf8f6)", fontFamily: "system-ui, sans-serif" }}>

      {/* Top bar */}
      <div style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(253,248,246,0.95)", backdropFilter: "blur(12px)", borderBottom: "0.5px solid var(--border-color, #e8ddd9)", padding: "0 1.5rem", height: "52px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a href="/" style={{ fontFamily: "Georgia, serif", fontSize: "1rem", color: "#5c3022", textDecoration: "none", fontWeight: 700, letterSpacing: "0.06em" }}>LAHARI</a>
        <span style={{ fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#9c7b6e" }}>Blog</span>
        <a href="/" style={{ fontSize: "0.78rem", color: "#9c7b6e", textDecoration: "none" }}>← Portfolio</a>
      </div>

      {/* Header */}
      <div style={{ maxWidth: "960px", margin: "0 auto", padding: "3.5rem 1.5rem 2rem" }}>
        <p style={{ fontSize: "0.68rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#9c7b6e", marginBottom: "0.625rem" }}>Writing</p>
        <h1 style={{ fontFamily: "Georgia, serif", fontWeight: 400, fontSize: "clamp(2rem, 5vw, 3rem)", color: "var(--foreground, #3a1f14)", margin: "0 0 0.75rem" }}>
          Blog
        </h1>
        <p style={{ color: "#9c7b6e", fontSize: "0.92rem", lineHeight: 1.75, margin: 0 }}>
          Thoughts on tech, building things, and the journey.
        </p>
      </div>

      {/* Divider */}
      <div style={{ maxWidth: "960px", margin: "0 auto 2.5rem", padding: "0 1.5rem" }}>
        <div style={{ height: "0.5px", background: "var(--border-color, #e8ddd9)" }} />
      </div>

      {/* Content */}
      <div style={{ maxWidth: "960px", margin: "0 auto", padding: "0 1.5rem 5rem" }}>

        {loading && (
          <div style={{ textAlign: "center", padding: "4rem" }}>
            <p style={{ color: "#9c7b6e", fontSize: "0.875rem" }}>Loading posts...</p>
          </div>
        )}

        {!loading && blogs.length === 0 && (
          <div style={{ textAlign: "center", padding: "5rem 2rem", border: "0.5px solid var(--border-color, #e8ddd9)", borderRadius: "16px" }}>
            <p style={{ fontFamily: "Georgia, serif", fontSize: "1.25rem", color: "#3a1f14", marginBottom: "0.5rem" }}>No posts yet.</p>
            <p style={{ color: "#9c7b6e", fontSize: "0.85rem" }}>Check back soon — something is being written.</p>
          </div>
        )}

        {/* GRID */}
        {!loading && blogs.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.25rem" }}>
            {blogs.map((blog, i) => (
              <div
                key={blog.id}
                onClick={() => navigate(`/blog/${blog.slug}`)}
                style={{
                  background: "var(--surface, #f8f3f1)",
                  border: "0.5px solid var(--border-color, #e8ddd9)",
                  borderRadius: "14px",
                  padding: "1.75rem",
                  cursor: "pointer",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",
                  ...(i === 0 && blogs.length > 2 ? { gridColumn: "span 2" } : {}),
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "#5c3022";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 20px rgba(92,48,34,0.08)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border-color, #e8ddd9)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                }}
              >
                {/* Date */}
                <p style={{ fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#9c7b6e", margin: 0 }}>
                  {new Date(blog.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                </p>

                {/* Title */}
                <h2 style={{ fontFamily: "Georgia, serif", fontWeight: 400, fontSize: i === 0 && blogs.length > 2 ? "1.5rem" : "1.15rem", color: "var(--foreground, #3a1f14)", margin: 0, lineHeight: 1.3 }}>
                  {blog.title}
                </h2>

                {/* Excerpt */}
                <p style={{ color: "#9c7b6e", fontSize: "0.85rem", margin: 0, lineHeight: 1.7, flex: 1 }}>
                  {blog.content?.replace(/[#*`\n]/g, " ").slice(0, i === 0 && blogs.length > 2 ? 200 : 120)}...
                </p>

                {/* CTA */}
                <span style={{ fontSize: "0.75rem", color: "#5c3022", fontWeight: 500, marginTop: "0.5rem" }}>
                  Read more →
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}