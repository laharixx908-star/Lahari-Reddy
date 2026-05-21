import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { supabase } from "@/lib/supabase";

type Blog = {
  id: string;
  title: string;
  slug: string;
  created_at: string;
  content: string;
};

export default function BlogList() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [, navigate] = useLocation();

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const { data, error } = await supabase
          .from("blogs")
          .select("id, title, slug, created_at, content")
          .eq("published", true)
          .order("created_at", { ascending: false });

        if (error) {
          console.error("Error fetching blogs:", error);
          return;
        }

        setBlogs(data || []);
      } catch (err) {
        console.error("Unexpected error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--background, #fdf8f6)",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      {/* Top bar */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "rgba(253,248,246,0.95)",
          backdropFilter: "blur(12px)",
          borderBottom: "0.5px solid var(--border-color, #e8ddd9)",
          padding: "0 1.5rem",
          height: "52px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <a
          href="/"
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "1rem",
            color: "#5c3022",
            textDecoration: "none",
            fontWeight: 700,
            letterSpacing: "0.06em",
          }}
        >
          LAHARI
        </a>

        <span
          style={{
            fontSize: "0.72rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#9c7b6e",
          }}
        >
          Blog
        </span>

        <a
          href="/"
          style={{
            fontSize: "0.78rem",
            color: "#9c7b6e",
            textDecoration: "none",
          }}
        >
          ← Portfolio
        </a>
      </div>

      {/* Header */}
      <div
        style={{
          maxWidth: "960px",
          margin: "0 auto",
          padding: "3.5rem 1.5rem 2rem",
        }}
      >
        <p
          style={{
            fontSize: "0.68rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "#9c7b6e",
            marginBottom: "0.625rem",
          }}
        >
          Writing
        </p>

        <h1
          style={{
            fontFamily: "Georgia, serif",
            fontWeight: 400,
            fontSize: "clamp(2rem, 5vw, 3rem)",
            color: "var(--foreground, #3a1f14)",
            margin: "0 0 0.75rem",
          }}
        >
          Blog
        </h1>

        <p
          style={{
            color: "#9c7b6e",
            fontSize: "0.92rem",
            lineHeight: 1.75,
            margin: 0,
          }}
        >
          Thoughts on tech, building things, and the journey.
        </p>
      </div>

      {/* Divider */}
      <div
        style={{
          maxWidth: "960px",
          margin: "0 auto 2.5rem",
          padding: "0 1.5rem",
        }}
      >
        <div
          style={{
            height: "0.5px",
            background: "var(--border-color, #e8ddd9)",
          }}
        />
      </div>

      {/* Content */}
      <div
        style={{
          maxWidth: "960px",
          margin: "0 auto",
          padding: "0 1.5rem 5rem",
        }}
      >
        {loading && (
          <div style={{ textAlign: "center", padding: "4rem" }}>
            <p style={{ color: "#9c7b6e", fontSize: "0.875rem" }}>
              Loading posts...
            </p>
          </div>
        )}

        {!loading && blogs.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "5rem 2rem",
              border: "0.5px solid var(--border-color, #e8ddd9)",
              borderRadius: "16px",
            }}
          >
            <p
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "1.25rem",
                color: "#3a1f14",
                marginBottom: "0.5rem",
              }}
            >
              No posts yet.
            </p>

            <p style={{ color: "#9c7b6e", fontSize: "0.85rem" }}>
              Check back soon — something is being written.
            </p>
          </div>
        )}

        {!loading && blogs.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {blogs.map((blog, i) => {
              const isFeatured = i === 0 && blogs.length > 2;

              return (
                <div
                  key={blog.id}
                  onClick={() => navigate(`/blog/${blog.slug}`)}
                  style={{
                    background: "var(--surface, #f8f3f1)",
                    border: "0.5px solid var(--border-color, #e8ddd9)",
                    borderRadius: "14px",
                    padding: "1.75rem",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.75rem",
                    gridColumn: isFeatured ? "span 2" : "span 1",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#5c3022";
                    e.currentTarget.style.boxShadow =
                      "0 4px 20px rgba(92,48,34,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor =
                      "var(--border-color, #e8ddd9)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  {/* Date */}
                  <p
                    style={{
                      fontSize: "0.65rem",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "#9c7b6e",
                      margin: 0,
                    }}
                  >
                    {new Date(blog.created_at).toLocaleDateString(
                      "en-IN",
                      {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      }
                    )}
                  </p>

                  {/* Title */}
                  <h2
                    style={{
                      fontFamily: "Georgia, serif",
                      fontWeight: 400,
                      fontSize: isFeatured ? "1.5rem" : "1.15rem",
                      color: "var(--foreground, #3a1f14)",
                      margin: 0,
                      lineHeight: 1.3,
                    }}
                  >
                    {blog.title}
                  </h2>

                  {/* Excerpt */}
                  <p
                    style={{
                      color: "#9c7b6e",
                      fontSize: "0.85rem",
                      margin: 0,
                      lineHeight: 1.7,
                      flex: 1,
                    }}
                  >
                    {blog.content
                      ?.replace(/[#*`\n]/g, " ")
                      .slice(0, isFeatured ? 200 : 120)}
                    ...
                  </p>

                  {/* CTA */}
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "#5c3022",
                      fontWeight: 500,
                      marginTop: "0.5rem",
                    }}
                  >
                    Read more →
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
