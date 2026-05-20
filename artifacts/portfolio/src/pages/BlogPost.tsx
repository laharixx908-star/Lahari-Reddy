import { useEffect, useState } from "react";
import { useParams } from "wouter";
import { supabase } from "@/lib/supabase";

type Blog = { id: string; title: string; slug: string; content: string; created_at: string };

export default function BlogPost() {
  const { slug }              = useParams<{ slug: string }>();
  const [blog, setBlog]       = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from("blogs").select("*").eq("slug", slug).eq("published", true).single()
      .then(({ data }) => { setBlog(data); setLoading(false); });
  }, [slug]);

  const renderContent = (md: string) => md
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/^## (.+)$/gm,  "<h2>$1</h2>")
    .replace(/^# (.+)$/gm,   "<h1>$1</h1>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g,    "<em>$1</em>")
    .replace(/\n/g,           "<br/>");

  if (loading) return <div style={{ minHeight: "100vh", background: "var(--background)", display: "flex", alignItems: "center", justifyContent: "center" }}><p style={{ color: "var(--muted-fg)" }}>Loading...</p></div>;

  if (!blog) return <div style={{ minHeight: "100vh", background: "var(--background)", display: "flex", alignItems: "center", justifyContent: "center" }}><p style={{ color: "var(--muted-fg)" }}>Post not found.</p></div>;

  return (
    <div style={{ minHeight: "100vh", background: "var(--background)", paddingTop: "80px" }}>
      <div style={{ maxWidth: "680px", margin: "0 auto", padding: "3rem 1.5rem" }}>
        <a href="/blog" style={{ fontSize: "0.82rem", color: "var(--muted-fg)", textDecoration: "none", display: "inline-block", marginBottom: "2rem" }}>← All Posts</a>
        <p style={{ fontSize: "0.68rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted-fg)", marginBottom: "0.75rem" }}>
          {new Date(blog.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
        </p>
        <h1 style={{ fontFamily: "var(--app-font-serif)", fontWeight: 400, fontSize: "clamp(1.75rem, 4vw, 2.5rem)", color: "var(--foreground)", margin: "0 0 2.5rem", lineHeight: 1.2 }}>
          {blog.title}
        </h1>
        <hr style={{ border: "none", borderTop: "0.5px solid var(--border-color)", marginBottom: "2.5rem" }} />
        <div
          style={{ color: "var(--foreground)", fontSize: "0.95rem", lineHeight: 1.85 }}
          dangerouslySetInnerHTML={{ __html: renderContent(blog.content || "") }}
        />
      </div>
    </div>
  );
}