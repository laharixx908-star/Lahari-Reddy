import { useState, useEffect } from "react";
import { Github, Linkedin, Mail, X, Moon, Sun, Dribbble, Video, BookOpen, Pencil, Scissors, Globe, Film, Music as MusicIcon, BadgeCheck, Layers, Users, Cpu, Heart, ShieldCheck } from "lucide-react";
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience"},
  { label: "Gallery", href: "#gallery" },
  { label: "Hobbies", href: "#hobbies" },
  { label: "Future Goals", href: "#goals" },
  { label: "Journey", href: "#journey" },
  { label: "Blog", href: "#blog" },
];

function useScrollReveal(active: boolean = true) {
  useEffect(() => {
    if (!active) return;
    const reveals = document.querySelectorAll(".reveal");
    const lefts = document.querySelectorAll(".reveal-left");
    const rights = document.querySelectorAll(".reveal-right");
    const setInitial = (el: Element, transform: string) => {
      (el as HTMLElement).style.opacity = "0";
      (el as HTMLElement).style.transform = transform;
      (el as HTMLElement).style.transition = "opacity 0.8s ease, transform 0.8s ease";
    };
    reveals.forEach((el) => setInitial(el, "translateY(40px)"));
    lefts.forEach((el) => setInitial(el, "translateX(-60px)"));
    rights.forEach((el) => setInitial(el, "translateX(60px)"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = "1";
            (entry.target as HTMLElement).style.transform = "translate(0, 0)";
          }
        });
      },
      { threshold: 0.1 }
    );
    setTimeout(() => {
      reveals.forEach((el) => observer.observe(el));
      lefts.forEach((el) => observer.observe(el));
      rights.forEach((el) => observer.observe(el));
    }, 100);
    return () => observer.disconnect();
  }, [active]);
}

// ── SVG bear/boba generators ──────────────────────────────────────────────────

function svgBobaBear(s: number, fc: string, ec: string, ck: string, expr: "happy" | "sip" | "cozy"): string {
  const W = s, H = s * 1.55;
  const hx = W / 2, hy = W * 0.44, hr = W * 0.38;
  const bx = W / 2, by = H * 0.72, bw = W * 0.54, bh = H * 0.3;
  const n = "#5a3018";
  const mouth =
    expr === "happy"
      ? `<path d="M${hx - hr * 0.22} ${hy + hr * 0.32} q${hr * 0.22} ${hr * 0.2} ${hr * 0.44} 0" stroke="${n}" stroke-width="${hr * 0.07}" fill="none" stroke-linecap="round"/>`
      : expr === "sip"
      ? `<line x1="${hx - hr * 0.15}" y1="${hy + hr * 0.38}" x2="${hx + hr * 0.15}" y2="${hy + hr * 0.38}" stroke="${n}" stroke-width="${hr * 0.07}" stroke-linecap="round"/>`
      : `<path d="M${hx - hr * 0.22} ${hy + hr * 0.38} q${hr * 0.22} ${-hr * 0.14} ${hr * 0.44} 0" stroke="${n}" stroke-width="${hr * 0.07}" fill="none" stroke-linecap="round"/>`;
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    <circle cx="${hx - hr * 0.62}" cy="${hy - hr * 0.6}" r="${hr * 0.3}" fill="${ec}"/>
    <circle cx="${hx + hr * 0.62}" cy="${hy - hr * 0.6}" r="${hr * 0.3}" fill="${ec}"/>
    <circle cx="${hx - hr * 0.62}" cy="${hy - hr * 0.6}" r="${hr * 0.16}" fill="${fc}"/>
    <circle cx="${hx + hr * 0.62}" cy="${hy - hr * 0.6}" r="${hr * 0.16}" fill="${fc}"/>
    <circle cx="${hx}" cy="${hy}" r="${hr}" fill="${fc}"/>
    <ellipse cx="${hx - hr * 0.35}" cy="${hy + hr * 0.3}" rx="${hr * 0.14}" ry="${hr * 0.09}" fill="${ck}" opacity=".45"/>
    <ellipse cx="${hx + hr * 0.35}" cy="${hy + hr * 0.3}" rx="${hr * 0.14}" ry="${hr * 0.09}" fill="${ck}" opacity=".45"/>
    <circle cx="${hx - hr * 0.28}" cy="${hy - hr * 0.08}" r="${hr * 0.09}" fill="${n}"/>
    <circle cx="${hx + hr * 0.28}" cy="${hy - hr * 0.08}" r="${hr * 0.09}" fill="${n}"/>
    <ellipse cx="${hx}" cy="${hy + hr * 0.2}" rx="${hr * 0.17}" ry="${hr * 0.1}" fill="${n}"/>
    ${mouth}
    <ellipse cx="${bx}" cy="${by - bh * 0.1}" rx="${bw * 0.5}" ry="${bh * 0.18}" fill="${ec}" opacity=".9"/>
    <rect x="${bx - bw * 0.5}" y="${by - bh * 0.1}" width="${bw}" height="${bh * 0.9}" rx="${bw * 0.12}" fill="${ec}" opacity=".9"/>
    <ellipse cx="${bx}" cy="${by + bh * 0.8}" rx="${bw * 0.42}" ry="${bh * 0.14}" fill="${ec}" opacity=".85"/>
    <rect x="${bx - bw * 0.06}" y="${by - bh * 0.72}" width="${bw * 0.12}" height="${bh * 0.7}" rx="${bw * 0.05}" fill="#8b5c34"/>
    <circle cx="${bx - bw * 0.22}" cy="${by + bh * 0.52}" r="${bw * 0.09}" fill="#6a3a20"/>
    <circle cx="${bx}" cy="${by + bh * 0.62}" r="${bw * 0.09}" fill="#5a2e18"/>
    <circle cx="${bx + bw * 0.22}" cy="${by + bh * 0.52}" r="${bw * 0.09}" fill="#6a3a20"/>
    <circle cx="${bx - bw * 0.1}" cy="${by + bh * 0.38}" r="${bw * 0.07}" fill="#5a2e18"/>
    <circle cx="${bx + bw * 0.12}" cy="${by + bh * 0.38}" r="${bw * 0.07}" fill="#6a3a20"/>
    <rect x="${bx - bw * 0.5}" y="${by - bh * 0.12}" width="${bw}" height="${bh * 0.08}" rx="${bw * 0.04}" fill="#7a4a28" opacity=".5"/>
    <path d="M${bx - bw * 0.1} ${by - bh * 0.12} L${bx - bw * 0.28} ${by - bh * 1.1}" stroke="#8b5c34" stroke-width="${bw * 0.07}" stroke-linecap="round" fill="none"/>
  </svg>`;
}

function svgBobaOnly(s: number): string {
  const W = s, H = s * 1.2;
  const bx = W / 2, by = H * 0.5, bw = W * 0.7, bh = H * 0.55;
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    <rect x="${bx - bw * 0.06}" y="0" width="${bw * 0.12}" height="${H * 0.38}" rx="${bw * 0.05}" fill="#8b5c34"/>
    <rect x="${bx - bw * 0.5}" y="${H * 0.28}" width="${bw}" height="${H * 0.06}" rx="${H * 0.03}" fill="#7a4a28"/>
    <ellipse cx="${bx}" cy="${by - bh * 0.1}" rx="${bw * 0.5}" ry="${bh * 0.16}" fill="#c8956a"/>
    <rect x="${bx - bw * 0.5}" y="${by - bh * 0.1}" width="${bw}" height="${bh * 0.9}" rx="${bw * 0.1}" fill="#c8956a"/>
    <ellipse cx="${bx}" cy="${by + bh * 0.8}" rx="${bw * 0.42}" ry="${bh * 0.12}" fill="#b07848"/>
    <circle cx="${bx - bw * 0.2}" cy="${by + bh * 0.5}" r="${bw * 0.09}" fill="#6a3a20"/>
    <circle cx="${bx}" cy="${by + bh * 0.62}" r="${bw * 0.09}" fill="#5a2e18"/>
    <circle cx="${bx + bw * 0.2}" cy="${by + bh * 0.5}" r="${bw * 0.09}" fill="#6a3a20"/>
    <circle cx="${bx - bw * 0.08}" cy="${by + bh * 0.36}" r="${bw * 0.07}" fill="#5a2e18"/>
    <circle cx="${bx + bw * 0.1}" cy="${by + bh * 0.36}" r="${bw * 0.07}" fill="#6a3a20"/>
  </svg>`;
}

function svgPaw(s: number): string {
  return `<svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="${s * 0.5}" cy="${s * 0.63}" rx="${s * 0.3}" ry="${s * 0.26}" fill="#8b5c34"/>
    <circle cx="${s * 0.24}" cy="${s * 0.32}" r="${s * 0.12}" fill="#7a4a28"/>
    <circle cx="${s * 0.5}" cy="${s * 0.22}" r="${s * 0.12}" fill="#7a4a28"/>
    <circle cx="${s * 0.76}" cy="${s * 0.32}" r="${s * 0.12}" fill="#7a4a28"/>
  </svg>`;
}

type FloaterItem = {
  html: string;
  x: number;
  y: number;
  dur: number;
  delay: number;
  dx: number;
  dy: number;
  r0: number;
  r1: number;
  op: number;
};

function buildFloaters(count: number): FloaterItem[] {
  const makers: Array<(s: number) => string> = [
    (s) => svgBobaBear(s, "#c8906a", "#8b5c34", "#e8a07a", "happy"),
    (s) => svgBobaBear(s, "#b87848", "#7a4a28", "#d4906a", "sip"),
    (s) => svgBobaBear(s, "#d4a87a", "#6b3e20", "#dba070", "cozy"),
    (s) => svgBobaBear(s, "#a06438", "#5a3018", "#c8805a", "happy"),
    (s) => svgBobaBear(s, "#c09058", "#7a4a28", "#d8a070", "sip"),
    (s) => svgBobaBear(s, "#b87848", "#6b3e20", "#d09060", "cozy"),
    (s) => svgBobaBear(s, "#a87040", "#5a3018", "#c07848", "happy"),
    (s) => svgBobaOnly(s),
    (s) => svgBobaOnly(s),
    (s) => svgBobaOnly(s),
    (s) => svgPaw(s),
    (s) => svgPaw(s),
    (s) => svgPaw(s),
  ];

  const items: FloaterItem[] = [];
  for (let i = 0; i < count; i++) {
    const fn = makers[Math.floor(Math.random() * makers.length)];
    const s = 14 + Math.floor(Math.random() * 18);
    items.push({
      html: fn(s),
      x: Math.random() * 97,
      y: Math.random() * 100,
      dur: 22 + Math.random() * 22,
      delay: -(Math.random() * 44),
      dx: (Math.random() - 0.5) * 55,
      dy: -(70 + Math.random() * 120),
      r0: (Math.random() - 0.5) * 16,
      r1: (Math.random() - 0.5) * 16 + (Math.random() - 0.5) * 10,
      op: 0.3 + Math.random() * 0.28,
    });
  }
  return items;
}

// ── Section-scoped floating layer (About → end) ───────────────────────────────

function SectionFloatingLayer() {
  const [floaters] = useState<FloaterItem[]>(() => buildFloaters(88));

  return (
    <>
      <style>{`
        @keyframes sectionDrift {
          0%   { transform: translateY(0)                      translateX(0)             rotate(var(--sr0)); }
          25%  { transform: translateY(calc(var(--sdy)*.25))   translateX(calc(var(--sdx)*.6))  rotate(var(--sr1)); }
          50%  { transform: translateY(calc(var(--sdy)*.5))    translateX(var(--sdx))    rotate(var(--sr0)); }
          75%  { transform: translateY(calc(var(--sdy)*.75))   translateX(calc(var(--sdx)*.4)) rotate(var(--sr1)); }
          100% { transform: translateY(var(--sdy))             translateX(0)             rotate(var(--sr0)); }
        }
      `}</style>
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          overflow: "hidden",
        }}
      >
        {floaters.map((f, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${f.x}%`,
              top: `${f.y}%`,
              opacity: f.op,
              // @ts-ignore
              "--sdx": `${f.dx}px`,
              "--sdy": `${f.dy}px`,
              "--sr0": `${f.r0}deg`,
              "--sr1": `${f.r1}deg`,
              animation: `sectionDrift ${f.dur}s ${f.delay}s linear infinite`,
            }}
            dangerouslySetInnerHTML={{ __html: f.html }}
          />
        ))}
      </div>
    </>
  );
}

// ── Original FloatingIcons kept only for Hero section ────────────────────────

function FloatingIcons() {
  const icons = [
    { icon: "💡", x: 4,  y: 8,  size: 1.5, duration: 18, delay: 0  },
    { icon: "⚡", x: 90, y: 6,  size: 1.1, duration: 22, delay: 3  },
    { icon: "🔧", x: 12, y: 68, size: 1.3, duration: 20, delay: 6  },
    { icon: "📡", x: 94, y: 52, size: 1.4, duration: 25, delay: 1  },
    { icon: "🔬", x: 78, y: 18, size: 1.0, duration: 17, delay: 8  },
    { icon: "⚙️", x: 6,  y: 38, size: 1.6, duration: 23, delay: 4  },
    { icon: "🧩", x: 48, y: 4,  size: 1.1, duration: 19, delay: 7  },
    { icon: "📐", x: 62, y: 88, size: 1.2, duration: 21, delay: 2  },
    { icon: "🖥️", x: 28, y: 92, size: 1.0, duration: 24, delay: 9  },
    { icon: "🔋", x: 82, y: 76, size: 1.1, duration: 16, delay: 5  },
    { icon: "📟", x: 40, y: 50, size: 0.9, duration: 28, delay: 11 },
    { icon: "🧲", x: 18, y: 24, size: 1.0, duration: 20, delay: 13 },
    { icon: "🔭", x: 70, y: 42, size: 1.2, duration: 26, delay: 10 },
    { icon: "🧪", x: 55, y: 72, size: 1.0, duration: 22, delay: 14 },
    { icon: "📱", x: 3,  y: 55, size: 0.9, duration: 19, delay: 16 },
  ];

  return (
    <>
      <style>{`
        @keyframes floatUp {
          0%   { transform: translateY(0px)   rotate(0deg);  opacity: 0.06; }
          50%  { transform: translateY(-30px) rotate(6deg);  opacity: 0.12; }
          100% { transform: translateY(0px)   rotate(0deg);  opacity: 0.06; }
        }
      `}</style>
      <div style={{
        position: "fixed", inset: 0,
        pointerEvents: "none", zIndex: 0, overflow: "hidden",
      }}>
        {icons.map((item, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${item.x}%`,
              top: `${item.y}%`,
              fontSize: `${item.size}rem`,
              animation: `floatUp ${item.duration}s ease-in-out ${item.delay}s infinite`,
              filter: "grayscale(1) sepia(0.5) brightness(0.7)",
              opacity: 0.06,
              userSelect: "none",
            }}
          >
            {item.icon}
          </div>
        ))}
      </div>
    </>
  );
}

function SplashScreen({ onDismiss }: { onDismiss: () => void }) {
  const [dismissing, setDismissing] = useState(false);
  const handleDismiss = () => {
    setDismissing(true);
    setTimeout(onDismiss, 500);
  };
  return (
    <div
      onClick={handleDismiss}
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        background: "#fdf8f6",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: "1.5rem",
        cursor: "pointer",
        transition: "opacity 0.5s ease, transform 0.5s ease",
        opacity: dismissing ? 0 : 1,
        transform: dismissing ? "scale(0.95)" : "scale(1)",
      }}
    >
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"
        style={{ width: "120px", height: "120px", animation: "splashBounce 0.8s ease forwards, splashFlip 1s ease 1.2s" }}>
        <g transform="translate(50,50) rotate(-15)">
          <circle cx="0" cy="0" r="48" fill="#5c3022"/>
          <line x1="-15" y1="-14" x2="-15" y2="-6" stroke="#fdf8f6" strokeWidth="4" strokeLinecap="round"/>
          <line x1="15" y1="-14" x2="15" y2="-6" stroke="#fdf8f6" strokeWidth="4" strokeLinecap="round"/>
          <path d="M -20 10 Q 0 26 20 10" stroke="#fdf8f6" strokeWidth="4" fill="none" strokeLinecap="round"/>
        </g>
      </svg>
      <p style={{ fontFamily: "var(--app-font-serif)", fontSize: "clamp(1.2rem, 3vw, 1.6rem)", color: "#3a1f14", margin: 0, textAlign: "center", animation: "splashFadeUp 0.6s ease 1.5s both" }}>
        hope you're doing fine!
      </p>
      <p style={{ fontSize: "0.72rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#9c7b6e", margin: 0, textAlign: "center", animation: "splashFadeUp 0.6s ease 2s both, splashPulse 2s ease 2.6s infinite" }}>
        tap anywhere
      </p>
      <style>{`
        @keyframes splashBounce {
          0%   { transform: scale(0) translateY(-200px); opacity: 0; }
          60%  { transform: scale(1.2) translateY(10px);  opacity: 1; }
          80%  { transform: scale(0.9) translateY(-5px); }
          100% { transform: scale(1) translateY(0); }
        }
        @keyframes splashFlip {
          0%   { transform: rotateY(0deg);   }
          50%  { transform: rotateY(180deg); }
          100% { transform: rotateY(360deg); }
        }
        @keyframes splashFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        @keyframes splashPulse {
          0%, 100% { opacity: 1;   }
          50%      { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}

function scrollTo(href: string) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

interface ModalProps {
  title: string;
  content?: string | string[];
  imageUrl?: string;
  images?: string[];
  videoUrl?: string;
  onClose: () => void;
}

function Modal({ title, content, imageUrl, images, videoUrl, onClose }: ModalProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
          <h3 style={{ fontFamily: "var(--app-font-serif)", fontSize: "1.3rem", fontWeight: 400, color: "var(--foreground)", margin: 0 }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted-fg)", padding: "0.25rem", lineHeight: 1 }}>
            <X size={17} />
          </button>
        </div>
        <hr className="divider" style={{ marginBottom: "1.5rem" }} />
        {videoUrl && (
          <video src={videoUrl} controls style={{ width: "100%", borderRadius: "6px", border: "0.5px solid var(--border-color)", display: "block", marginBottom: images || imageUrl ? "1rem" : 0, background: "#000" }} />
        )}
        {imageUrl && (
          <img src={imageUrl} alt={title} style={{ width: "100%", borderRadius: "6px", border: "0.5px solid var(--border-color)", display: "block" }} />
        )}
        {images && images.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {images.map((src, i) => (
              <img key={i} src={src} alt={`${title} ${i + 1}`} style={{ width: "100%", borderRadius: "6px", border: "0.5px solid var(--border-color)", display: "block" }} />
            ))}
          </div>
        )}
        {content && (
          Array.isArray(content) ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem", marginTop: imageUrl || images ? "1.5rem" : 0 }}>
              {content.map((para, i) => (
                <p key={i} style={{ color: "var(--muted-fg)", fontSize: "0.9rem", lineHeight: "1.75", margin: 0 }}>{para}</p>
              ))}
            </div>
          ) : (
            <p style={{ color: "var(--muted-fg)", fontSize: "0.9rem", lineHeight: "1.75", margin: 0, marginTop: imageUrl || images ? "1.5rem" : 0 }}>{content}</p>
          )
        )}
      </div>
    </div>
  );
}

function Navbar({ dark, toggleDark }: { dark: boolean; toggleDark: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const navBg = dark
    ? scrolled ? "rgba(26,13,10,0.96)" : "rgba(26,13,10,0.80)"
    : scrolled ? "rgba(253,248,246,0.96)" : "rgba(253,248,246,0.80)";
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
      background: navBg,
      backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)",
      borderBottom: scrolled ? "0.5px solid var(--border-color)" : "0.5px solid transparent",
      transition: "all 0.3s ease",
    }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem", display: "flex", alignItems: "center", height: "52px", gap: "0.25rem", flexWrap: "nowrap", overflow: "hidden" }}>
        <button onClick={() => scrollTo("#home")} style={{ fontFamily: "var(--app-font-serif)", fontSize: "1.05rem", color: "#5c3022", letterSpacing: "0.06em", background: "none", border: "none", cursor: "pointer", padding: 0, marginRight: "0.5rem", flexShrink: 0, fontWeight: 700 }}>
          LAHARI
        </button>
        <div style={{ display: "flex", alignItems: "center", flex: 1, flexWrap: "nowrap", overflowX: "auto", justifyContent: "center", scrollbarWidth: "none" }}>
          {navItems.map((item) => (
            <button key={item.label} className="nav-link" onClick={() => item.href.startsWith("/") ? window.location.href = item.href : scrollTo(item.href)} style={{ whiteSpace: "nowrap", fontSize: "0.68rem", padding: "0.25rem 0.5rem" }}>
              {item.label}
            </button>
          ))}
        </div>
        <button onClick={toggleDark} style={{ background: "none", border: "0.5px solid var(--border-color)", cursor: "pointer", color: "var(--muted-fg)", padding: "0.375rem", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s ease", width: "30px", height: "30px", flexShrink: 0 }} title={dark ? "Light mode" : "Dark mode"}>
          {dark ? <Sun size={13} /> : <Moon size={13} />}
        </button>
      </div>
    </nav>
  );
}

function Hero({ visible = false }: { visible?: boolean }) {
  const [emailModal, setEmailModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [profileImg, setProfileImg] = useState(`${BASE}/profile.jpeg`); 

  useEffect(() => {
    import("@/lib/supabase").then(({ supabase }) => {
      supabase.from("site_settings").select("value").eq("key", "profile_image_url").single()
        .then(({ data }) => { if (data?.value) setProfileImg(data.value); });
    });
  }, []);
  return (
    <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: "58px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", bottom: "0", left: "0", right: "0", fontFamily: "var(--app-font-serif)", fontSize: "clamp(6rem, 18vw, 14rem)", fontWeight: 700, color: "var(--foreground)", opacity: 0.04, letterSpacing: "0.05em", textAlign: "center", lineHeight: 1, pointerEvents: "none", userSelect: "none" }}>
        LAHARI
      </div>
      <div style={{ maxWidth: "1180px", margin: "0 auto", width: "100%", padding: "3rem 2rem 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "2rem", flexWrap: "wrap", position: "relative", zIndex: 1 }}>
        <div style={{ flex: 1, minWidth: "min(100%, 300px)", opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(-60px)", transition: "opacity 0.8s ease, transform 0.8s ease" }}>
          <p className="label-upper" style={{ color: "var(--primary)", marginBottom: "1.25rem", letterSpacing: "0.15em", display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ display: "inline-block", width: "2rem", height: "1px", background: "var(--primary)" }}></span>
            Portfolio
          </p>
          <h1 style={{ fontFamily: "var(--app-font-serif)", fontWeight: 400, fontSize: "clamp(2.8rem, 5.5vw, 4.2rem)", lineHeight: 1.05, color: "var(--foreground)", margin: "0 0 1.25rem" }}>
            Sai Lahari Reddy
          </h1>
          <div style={{ borderLeft: "3px solid var(--primary)", paddingLeft: "1rem", marginBottom: "1rem" }}>
            <p style={{ fontFamily: "var(--app-font-serif)", fontStyle: "italic", fontSize: "clamp(1rem, 2vw, 1.25rem)", color: "var(--primary)", lineHeight: 1.5, margin: 0, maxWidth: "480px" }}>
              I build, experiment, and turn ideas into reality.
            </p>
          </div>
          <p style={{ fontSize: "0.92rem", color: "var(--muted-fg)", lineHeight: 1.75, margin: "0 0 2rem", maxWidth: "440px" }}>
            ECE student and GATE aspirant exploring the intersection of hardware and software.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
            <a href="https://github.com/laharixx908-star" target="_blank" rel="noopener noreferrer" className="icon-link" title="GitHub"><Github size={17} /></a>
            <a href="https://www.linkedin.com/in/sai-lahari-reddy-b-799818396" target="_blank" rel="noopener noreferrer" className="icon-link" title="LinkedIn"><Linkedin size={17} /></a>
            <button className="icon-link" title="Email" onClick={() => setEmailModal(true)}><Mail size={17} /></button>
          </div>
        </div>
        <div style={{ flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(60px)", transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s" }}>
          <div style={{ width: "clamp(160px, 40vw, 340px)", height: "clamp(160px, 40vw, 340px)", borderRadius: "50%", overflow: "hidden", border: "3px solid var(--primary)", background: "#ede0da", position: "relative", zIndex: 1 }}>
            <img src={profileImg} alt="Sai Lahari Reddy" style={{ width: "100%", height: "133%", objectFit: "cover", objectPosition: "top center", display: "block" }} />
          </div>
        </div>
      </div>
      {emailModal && (
        <div className="modal-overlay" onClick={() => setEmailModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "380px", textAlign: "center" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <h3 style={{ fontFamily: "var(--app-font-serif)", fontSize: "1.2rem", fontWeight: 400, color: "var(--foreground)", margin: 0 }}>Send an Email</h3>
              <button onClick={() => setEmailModal(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted-fg)", padding: "0.25rem" }}><X size={17} /></button>
            </div>
            <hr className="divider" style={{ marginBottom: "1.5rem" }} />
            <p style={{ color: "var(--muted-fg)", fontSize: "0.85rem", marginBottom: "1.25rem" }}>You can reach me at</p>
            <div style={{ background: "var(--surface)", border: "0.5px solid var(--border-color)", borderRadius: "8px", padding: "0.875rem 1rem", marginBottom: "1.5rem", fontFamily: "monospace", fontSize: "0.9rem", color: "var(--foreground)" }}>
              laharicareer.19@gmail.com
            </div>
            <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center" }}>
              <button className="btn-text" onClick={() => { navigator.clipboard.writeText("laharicareer.19@gmail.com"); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>
                {copied ? "Copied!" : "Copy Email"}
              </button>
              <a href="https://mail.google.com/mail/?view=cm&to=laharicareer.19@gmail.com" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ fontSize: "0.72rem", padding: "0.45rem 1.1rem" }}>Open Gmail</a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function About() {
  const [blocks, setBlocks] = useState<{label:string; text:string}[]>([]);
  useEffect(() => {
    import("@/lib/supabase").then(({ supabase }) => {
      supabase.from("about").select("*").order("order_index")
        .then(({ data }) => { if (data && data.length > 0) setBlocks(data); });
    });
  }, []);
  const staticBlocks = [
    { label: "The Spark", text: "Grew up endlessly curious about how things work — from circuits to code. ECE felt like the natural path to chase that curiosity." },
    { label: "How I Work", text: "I learn best by building. I don't just study concepts — I find ways to see them in action, even if that means starting from scratch." },
    { label: "What Drives Me", text: "The belief that good engineering solves real problems for real people — not just passing exams or shipping code." },
  ];
  const items = blocks.length > 0 ? blocks : staticBlocks;
  return (
    <section id="about" style={{ padding: "3rem 1.5rem 5rem", position: "relative" }}>
      <div className="reveal" style={{ maxWidth: "700px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <p className="label-upper" style={{ textAlign: "center", marginBottom: "1.5rem" }}>Introduction</p>
        <h2 className="section-title" style={{ textAlign: "center", marginBottom: "2rem" }}>
          About <span style={{ fontStyle: "italic", color: "var(--primary)" }}>Me</span>
        </h2>
        <div className="card" style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {items.map((item, i, arr) => (
            <div key={i} style={{ display: "flex", gap: "1.25rem", paddingBottom: i < arr.length - 1 ? "1.5rem" : "1.5rem" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                <div style={{ width: "14px", height: "14px", borderRadius: "50%", background: "var(--primary)", marginTop: "4px", flexShrink: 0 }} />
                {i < arr.length - 1 && <div style={{ width: "1px", flex: 1, background: "var(--border-color)", marginTop: "4px" }} />}
              </div>
              <div style={{ flex: 1, paddingBottom: i < arr.length - 1 ? "1rem" : "0" }}>
                <span style={{ display: "inline-block", marginBottom: "0.5rem", fontSize: "0.68rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--primary)", border: "1px solid var(--primary)", borderRadius: "999px", padding: "0.2rem 0.75rem" }}>
                  {item.label}
                </span>
                <p style={{ color: "var(--foreground)", fontSize: "0.92rem", lineHeight: 1.8, margin: 0 }}>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [activeModal, setActiveModal] = useState<null | { title: string; content?: string | string[]; images?: string[]; videoUrl?: string }>(null);
  const [dbProjects, setDbProjects] = useState<{id:string; title:string; short_desc:string; tag:string; link:string; link_label:string; status:string}[]>([]);
  useEffect(() => {
    import("@/lib/supabase").then(({ supabase }) => {
      supabase.from("projects").select("*").order("order_index")
        .then(({ data }) => { if (data && data.length > 0) setDbProjects(data); });
    });
  }, []);
  const mindMateDesc = ["A platform designed to support students who experience emotional imbalance or frequent mood swings. The platform provides an AI companion that listens and offers supportive guidance, along with tasks and activities that help users build healthier habits and improve their emotional well-being."];
  const lineFollowerDesc = ["A line follower robot is an autonomous mobile system designed to detect and follow a predefined path, usually a black line on a white surface. This project uses DC motors for movement and basic sensors to guide navigation.", "The robot operates using infrared (IR) sensors that continuously detect the line's position. Based on sensor input, a microcontroller processes the data and controls the DC motors accordingly.", "This project demonstrates fundamental concepts of robotics such as sensor integration, motor control, and real-time decision-making."];
  const lfImages = [`${BASE}/lf1.jpeg`, `${BASE}/lf2.jpeg`, `${BASE}/lf3.jpeg`];
  const staticProjects = [
    { tag: "Hardware", tagColor: "#f5ede8", tagText: "#8a4a3a", tagBorder: "#d4a090", iconBg: "#2a1a14", iconColor: "#fdf8f6", icon: <Cpu size={22} />, title: "Line Follower Robot", shortDesc: "An autonomous mobile system that detects and follows a predefined path using DC motors and IR sensors.", descPoints: undefined, actions: [{ label: "View more details", type: "text", onClick: () => setActiveModal({ title: "Line Follower Robot", content: lineFollowerDesc }) }, { label: "View Project", type: "primary", onClick: () => setActiveModal({ title: "Line Follower Robot — Build", images: lfImages, videoUrl: `${BASE}/lf-video.mp4` }) }] },
    { tag: "AI · Wellness", tagColor: "#eafaf0", tagText: "#1e7a4a", tagBorder: "#a0d4b8", iconBg: "#fdeef0", iconColor: "#c0706a", icon: <Heart size={22} />, title: "Mind-Mate", shortDesc: "A platform designed to support students who experience emotional imbalance or frequent mood swings — powered by an AI companion and a rewards system.", descPoints: undefined, actions: [{ label: "View more details", type: "text", onClick: () => setActiveModal({ title: "Mind-Mate", content: mindMateDesc }) }, { label: "Visit Project", type: "primary-link", href: "https://mind-mate-orpin.vercel.app/" }] },
    { tag: "Upcoming", tagColor: "#f5f5f5", tagText: "#4a4a4a", tagBorder: "#d0d0d0", iconBg: "#2a1a14", iconColor: "#fdf8f6", icon: <ShieldCheck size={22} />, title: "Velora", shortDesc: null, descPoints: ["Explores women's safety and how technology can create safer environments.", "A wearable safety concept designed as a stylish accessory that enables instant emergency alerts."], actions: [{ label: "Coming Soon", type: "muted", onClick: undefined }] },
  ];
  return (
    <section id="projects" style={{ padding: "5rem 1.5rem", background: "var(--surface)", position: "relative" }}>
      <div className="reveal" style={{ maxWidth: "1000px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <p className="label-upper" style={{ textAlign: "center", marginBottom: "1.5rem" }}>Work</p>
        <h2 className="section-title" style={{ textAlign: "center", marginBottom: "3rem" }}>Projects</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem" }}>
          {staticProjects.map((project) => (
            <div key={project.title} className="card" style={{ display: "flex", flexDirection: "column", gap: "1rem", background: "var(--background)" }}>
              <span style={{ alignSelf: "flex-start", background: project.tagColor, color: project.tagText, border: `1px solid ${project.tagBorder}`, borderRadius: "999px", padding: "0.25rem 0.875rem", fontSize: "0.68rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>{project.tag}</span>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: project.iconBg, color: project.iconColor, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{project.icon}</div>
                <h3 style={{ fontFamily: "var(--app-font-serif)", fontSize: "1.3rem", fontWeight: 400, color: "var(--foreground)", margin: 0 }}>{project.title}</h3>
              </div>
              <hr className="divider" />
              {project.descPoints ? (
                <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem", flex: 1 }}>
                  {project.descPoints.map((pt, i) => (<li key={i} style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start" }}><span style={{ color: "var(--primary)", marginTop: "0.35rem", flexShrink: 0, fontSize: "0.65rem" }}>—</span><p style={{ color: "var(--foreground)", fontSize: "0.86rem", lineHeight: 1.7, margin: 0 }}>{pt}</p></li>))}
                </ul>
              ) : (
                <p style={{ color: "var(--muted-fg)", fontSize: "0.86rem", lineHeight: 1.7, margin: 0, flex: 1 }}>{project.shortDesc}</p>
              )}
              <div style={{ display: "flex", gap: "0.625rem", alignItems: "center", flexWrap: "wrap", marginTop: "auto", paddingTop: "0.375rem" }}>
                {project.actions.map((action, i) => {
                  if (action.type === "text") return <button key={i} className="btn-text" onClick={action.onClick}>{action.label}</button>;
                  if (action.type === "primary") return <button key={i} className="btn-primary" style={{ fontSize: "0.72rem", padding: "0.45rem 1.1rem" }} onClick={action.onClick}>{action.label}</button>;
                  if (action.type === "primary-link") return <a key={i} href={(action as any).href} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ fontSize: "0.72rem", padding: "0.45rem 1.1rem" }}>{action.label}</a>;
                  if (action.type === "muted") return <span key={i} style={{ fontSize: "0.75rem", color: "var(--muted-fg)", letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.65 }}>{action.label}</span>;
                  return null;
                })}
              </div>
            </div>
          ))}
          {dbProjects.map((proj) => (
  <div key={proj.id} className="card" style={{ display: "flex", flexDirection: "column", gap: "1rem", background: "var(--background)" }}>
    <span style={{ alignSelf: "flex-start", background: "#f5ede8", color: "#8a4a3a", border: "1px solid #d4a090", borderRadius: "999px", padding: "0.25rem 0.875rem", fontSize: "0.68rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>{proj.tag || "Project"}</span>
    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
      {(proj as any).logo_url && (
        <img src={(proj as any).logo_url} alt={proj.title} style={{ width: "52px", height: "52px", borderRadius: "14px", objectFit: "cover", flexShrink: 0 }} />
      )}
      <h3 style={{ fontFamily: "var(--app-font-serif)", fontSize: "1.3rem", fontWeight: 400, color: "var(--foreground)", margin: 0 }}>{proj.title}</h3>
    </div>
    <hr className="divider" />
    <p style={{ color: "var(--muted-fg)", fontSize: "0.86rem", lineHeight: 1.7, margin: 0, flex: 1 }}>{proj.short_desc}</p>
    <div style={{ marginTop: "auto", paddingTop: "0.375rem" }}>
      {proj.status === "upcoming"
        ? <span style={{ fontSize: "0.75rem", color: "var(--muted-fg)", letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.65 }}>Coming Soon</span>
        : proj.link
          ? <a href={proj.link} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ fontSize: "0.72rem", padding: "0.45rem 1.1rem" }}>{proj.link_label || "Visit Project"}</a>
          : null}
    </div>
  </div>
))}
        </div>
      </div>
      {activeModal && <Modal title={activeModal.title} content={activeModal.content} images={activeModal.images} videoUrl={activeModal.videoUrl} onClose={() => setActiveModal(null)} />}
    </section>
  );
}

function Skills() {
  const [dbSkills, setDbSkills] = useState<{id:string; category:string; name:string; is_exploring:boolean}[]>([]);
  useEffect(() => {
    import("@/lib/supabase").then(({ supabase }) => {
      supabase.from("skills").select("*").order("order_index")
        .then(({ data }) => { if (data && data.length > 0) setDbSkills(data); });
    });
  }, []);
  const staticCategories = [
    { label: "Core",     skills: ["C", "Python"],                                        exploring: ["IoT", "VLSI"] },
    { label: "Tools",    skills: ["GitHub", "Vercel", "Canva", "AI Studio", "Antigravity"], exploring: [] },
    { label: "Hardware", skills: ["Arduino", "Sensors", "Basic Electronics"],             exploring: [] },
  ];
  const categories = dbSkills.length > 0
    ? ["Core", "Tools", "Hardware"].map(cat => ({
        label: cat,
        skills:    dbSkills.filter(s => s.category === cat && !s.is_exploring).map(s => s.name),
        exploring: dbSkills.filter(s => s.category === cat &&  s.is_exploring).map(s => s.name),
      }))
    : staticCategories;
  return (
    <section id="skills" style={{ padding: "5rem 1.5rem", position: "relative" }}>
      <div className="reveal" style={{ maxWidth: "900px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <p className="label-upper" style={{ textAlign: "center", marginBottom: "1.5rem" }}>Expertise</p>
        <h2 className="section-title" style={{ textAlign: "center", marginBottom: "3rem" }}>Skills</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.25rem" }}>
          {categories.map((cat) => (
            <div key={cat.label} className="card">
              <p className="label-upper" style={{ marginBottom: "1.25rem", color: "var(--primary)" }}>{cat.label}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {cat.skills.map((skill) => <span key={skill} className="tag-explore">{skill}</span>)}
              </div>
              {cat.exploring.length > 0 && (
                <>
                  <p className="label-upper" style={{ marginTop: "1.25rem", marginBottom: "0.75rem", fontSize: "0.65rem", opacity: 0.7 }}>Currently Exploring</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    {cat.exploring.map((skill) => <span key={skill} className="tag-explore">{skill}</span>)}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const [certModal, setCertModal] = useState(false);
  const [dbExperience, setDbExperience] = useState<{id:string; role:string; company:string; duration:string; description:string}[]>([]);
  const certUrl = `${BASE}/hackforge-certificate.png`;

  useEffect(() => {
    import("@/lib/supabase").then(({ supabase }) => {
      supabase.from("experience").select("*").order("order_index")
        .then(({ data }) => { if (data) setDbExperience(data); });
    });
  }, []);

  return (
    <section id="experience" style={{ padding: "5rem 1.5rem", background: "var(--surface)" }}>
      <div className="reveal" style={{ maxWidth: "720px", margin: "0 auto" }}>
        <p className="label-upper" style={{ textAlign: "center", marginBottom: "1.5rem" }}>Professional Path</p>
        <h2 className="section-title" style={{ textAlign: "center", marginBottom: "3rem" }}>Experience</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {dbExperience.map(exp => (
            <div key={exp.id} className="card" style={{ background: "var(--background)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem", flexWrap: "wrap" }}>
                <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "var(--primary)", flexShrink: 0 }}></div>
                <h3 style={{ fontFamily: "var(--app-font-serif)", fontSize: "1.05rem", fontWeight: 400, color: "var(--foreground)", margin: 0 }}>{exp.role}</h3>
                {exp.duration && <span className="highlight-badge">{exp.duration}</span>}
              </div>
              <p style={{ color: "var(--muted-fg)", fontSize: "0.87rem", lineHeight: 1.7, margin: 0, paddingLeft: "1.25rem" }}>{exp.description}</p>
              {exp.company?.toLowerCase().includes("hackforge") && (
                <div style={{ paddingLeft: "1.25rem", marginTop: "0.875rem", display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                  <button className="btn-text" onClick={() => setCertModal(true)}>View Certificate</button>
                </div>
              )}
            </div>
          ))}
          {dbExperience.length === 0 && (
            <p style={{ color: "var(--muted-fg)", textAlign: "center", padding: "2rem" }}>No experience entries yet.</p>
          )}
        </div>
      </div>
      {certModal && <Modal title="Hackforge Certificate" imageUrl={certUrl} onClose={() => setCertModal(false)} />}
    </section>
  );
}

function Hobbies() {
  const [dbHobbies, setDbHobbies] = useState<{id:string; title:string; description:string; badge:string}[]>([]);
  useEffect(() => {
    import("@/lib/supabase").then(({ supabase }) => {
      supabase.from("hobbies").select("*").order("order_index")
        .then(({ data }) => { if (data && data.length > 0) setDbHobbies(data); });
    });
  }, []);
  const staticHobbies = [
    { icon: <Dribbble size={20} />, title: "Basketball",         desc: "I'm a basketball player — on the court is where I feel most alive", badge: "PLAYER" },
    { icon: <Video size={20} />,    title: "Badminton",          desc: "Fast rallies & outdoor fun",                                          badge: null },
    { icon: <BookOpen size={20} />, title: "Reading",            desc: "Romantic novels & storytelling",                                      badge: null },
    { icon: <Pencil size={20} />,   title: "Drawing",            desc: "Sketching & visual expression",                                       badge: null },
    { icon: <Scissors size={20} />, title: "Craft work",         desc: "Making things with my hands",                                         badge: null },
    { icon: <Globe size={20} />,    title: "Outdoor activities", desc: "Exploring & staying active outside",                                  badge: null },
    { icon: <Film size={20} />,     title: "Films",              desc: "Cinema, stories & everything in between",                             badge: null },
    { icon: <MusicIcon size={20} />,title: "Music",              desc: "Good music for every mood",                                           badge: null },
  ];
  const hobbies = dbHobbies.length > 0
    ? dbHobbies.map(h => ({ icon: <Heart size={20} />, title: h.title, desc: h.description, badge: h.badge || null }))
    : staticHobbies;
  return (
    <section id="hobbies" style={{ padding: "5rem 1.5rem", position: "relative" }}>
      <div className="reveal" style={{ maxWidth: "1000px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <p className="label-upper" style={{ textAlign: "center", marginBottom: "1.5rem" }}>Interests & Hobbies</p>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2 style={{ fontFamily: "var(--app-font-serif)", fontWeight: 400, fontSize: "clamp(2rem, 5vw, 3rem)", lineHeight: 1.1, color: "var(--foreground)", margin: "0" }}>beyond my</h2>
          <h2 style={{ fontFamily: "var(--app-font-serif)", fontWeight: 400, fontStyle: "italic", fontSize: "clamp(2rem, 5vw, 3rem)", lineHeight: 1.1, color: "var(--primary)", margin: "0 0 1rem" }}>technical pursuits</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.25rem" }}>
          {hobbies.map((hobby) => (
            <div key={hobby.title} className="card" style={{ background: "var(--background)", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fdf8f6" }}>
                {hobby.icon}
              </div>
              <h3 style={{ fontFamily: "var(--app-font-sans)", fontSize: "1rem", fontWeight: 500, color: "var(--foreground)", margin: 0 }}>{hobby.title}</h3>
              <p style={{ color: "var(--muted-fg)", fontSize: "0.86rem", lineHeight: 1.7, margin: 0 }}>{hobby.desc}</p>
              {hobby.badge && (
                <span style={{ display: "inline-block", alignSelf: "flex-start", fontSize: "0.65rem", letterSpacing: "0.1em", border: "0.5px solid var(--border-color)", borderRadius: "999px", padding: "0.25rem 0.75rem", color: "var(--muted-fg)", marginTop: "0.25rem" }}>
                  {hobby.badge}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FutureGoals() {
  const [dbGoals, setDbGoals] = useState<{id:string; badge:string; description:string; color:string; text_color:string; border_color:string}[]>([]);
  useEffect(() => {
    import("@/lib/supabase").then(({ supabase }) => {
      supabase.from("future_goals").select("*").order("order_index")
        .then(({ data }) => { if (data && data.length > 0) setDbGoals(data); });
    });
  }, []);
  const staticGoals = [
    { badge: "Career Goal",  color: "#fdecea", textColor: "#c0392b", borderColor: "#f5b7b1", icon: <BadgeCheck size={13} />, desc: "Achieve a strong score in GATE and secure an opportunity to contribute to national defense by joining DRDO." },
    { badge: "Venture",      color: "#eafaf1", textColor: "#1e8449", borderColor: "#a9dfbf", icon: <Layers size={13} />,     desc: "Aspire to become an entrepreneur by transforming my project, Velora, into a real-time, practical implementation." },
    { badge: "Beyond Tech",  color: "#eaf4fb", textColor: "#1a5276", borderColor: "#a9cce3", icon: <Users size={13} />,      desc: "Hope to establish an NPO dedicated to supporting underprivileged children and making a meaningful impact beyond technology." },
  ];
  const goals = dbGoals.length > 0
    ? dbGoals.map(g => ({ badge: g.badge, color: g.color, textColor: g.text_color, borderColor: g.border_color, icon: <BadgeCheck size={13} />, desc: g.description }))
    : staticGoals;
  return (
    <section id="goals" style={{ padding: "5rem 1.5rem", background: "var(--surface)", position: "relative" }}>
      <div className="reveal" style={{ maxWidth: "720px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <p className="label-upper" style={{ textAlign: "center", marginBottom: "1.5rem" }}>Looking Ahead</p>
        <h2 className="section-title" style={{ textAlign: "center", marginBottom: "3rem" }}>Future Goals</h2>
        <div className="card" style={{ background: "var(--background)", display: "flex", flexDirection: "column", gap: "0" }}>
          {goals.map((goal, i) => (
            <div key={i}>
              {i > 0 && <hr className="divider" style={{ margin: "1.5rem 0" }} />}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", alignSelf: "flex-start", background: goal.color, color: goal.textColor, border: `1px solid ${goal.borderColor}`, borderRadius: "999px", padding: "0.3rem 0.75rem", fontSize: "0.68rem", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500 }}>
                  <span style={{ fontSize: "0.75rem" }}>{goal.icon}</span>
                  {goal.badge}
                </span>
                <p style={{ color: "var(--foreground)", fontSize: "0.9rem", lineHeight: 1.8, margin: 0 }}>{goal.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journey() {
  const [dbJourney, setDbJourney] = useState<{id:string; type:string; content:string; order_index:number}[]>([]);
  useEffect(() => {
    import("@/lib/supabase").then(({ supabase }) => {
      supabase.from("journey").select("*").order("order_index")
        .then(({ data }) => { if (data && data.length > 0) setDbJourney(data); });
    });
  }, []);
  const staticParagraphs = [
    "I grew up in a single-parent household, raised by my mother. For a long time, I lacked direction and consistency — I would give up too easily and not take my responsibilities seriously enough.",
    "My mother always wanted a passionate, studious, and well-mannered child. What she got was someone lazy, mischievous, and consistently inconsistent.",
    "I appeared for the NDA examination twice, aspiring to join the Indian Navy, but could not clear the first stage either time.",
    "A considerable amount was invested in my intermediate education — approximately 8 lakhs — yet I was unable to score 90%.",
    "Alongside academics, I was involved in sports — basketball and kho-kho. Not even a single win to my name — but those experiences instilled in me the discipline to keep going despite setbacks.",
    "My family had expectations from me, and I often felt like I wasn't meeting them. But things started to change when I qualified EAMCET with very limited preparation.",
    "Getting selected as an intern at EvolveX meant a lot — after all the failures, it felt like a step forward.",
    "There was one moment that stayed with me. My mother once said that instead of spending so much on me, the same could have helped a hardworking child who needed it more.",
    "I didn't take it as discouragement — I took it as responsibility.",
    "Over time, I started reflecting on myself and decided to change. I'm now working on becoming more focused, disciplined, and consistent.",
  ];
  const staticQuote = "Today, my goals are clear: improve my skills, prepare for GATE, work towards opportunities like DRDO, build Velora into something real, and give back through that non-profit. Most importantly, I want to make my mother proud.";
  const paragraphs = dbJourney.length > 0 ? dbJourney.filter(j => j.type === "paragraph").map(j => j.content) : staticParagraphs;
  const quote = dbJourney.length > 0 ? (dbJourney.find(j => j.type === "quote")?.content || staticQuote) : staticQuote;
  return (
    <section id="journey" style={{ padding: "5rem 1.5rem", position: "relative" }}>
      <div className="reveal" style={{ maxWidth: "720px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <p className="label-upper" style={{ textAlign: "center", marginBottom: "1.5rem" }}>Personal Narrative</p>
        <h2 className="section-title" style={{ textAlign: "center", marginBottom: "0.75rem" }}>My Journey</h2>
        <p style={{ textAlign: "center", fontStyle: "italic", color: "var(--muted-fg)", fontSize: "0.88rem", marginBottom: "3rem", opacity: 0.75 }}>"A story of failure."</p>
        <div className="card" style={{ display: "flex", flexDirection: "column", gap: "1.125rem" }}>
          {paragraphs.map((para, i) => (
            <p key={i} style={{ color: "var(--foreground)", fontSize: "0.9rem", lineHeight: 1.85, margin: 0 }}>{para}</p>
          ))}
          <blockquote style={{ margin: "0.5rem 0 0", padding: "1.125rem 1.5rem", borderLeft: "3px solid var(--primary)", background: "var(--surface)", borderRadius: "0 6px 6px 0" }}>
            <p style={{ fontFamily: "var(--app-font-serif)", fontStyle: "italic", fontSize: "0.975rem", lineHeight: 1.85, color: "var(--foreground)", margin: 0 }}>{quote}</p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await import("@emailjs/browser").then(({ send }) =>
        send("service_2wuux2h", "template_au3tdn9", { from_name: form.name, from_email: form.email, message: form.message }, "bV0sHD8MKjCOTpr1v")
      );
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };
  const links = [
    { icon: <Github size={18} />,   label: "GitHub",   href: "https://github.com/laharixx908-star",                          display: "laharixx908-star" },
    { icon: <Linkedin size={18} />, label: "LinkedIn", href: "https://www.linkedin.com/in/sai-lahari-reddy-b-799818396",     display: "sai-lahari-reddy-b" },
    { icon: <Mail size={18} />,     label: "Email",    href: "https://mail.google.com/mail/?view=cm&to=laharicareer.19@gmail.com", display: "laharicareer.19@gmail.com" },
  ];
  return (
    <section id="contact" style={{ padding: "5rem 1.5rem", background: "var(--surface)", position: "relative" }}>
      <div className="reveal" style={{ maxWidth: "1000px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ marginBottom: "3rem" }}>
          <h2 style={{ fontFamily: "var(--app-font-serif)", fontWeight: 400, fontSize: "clamp(2rem, 5vw, 3.2rem)", lineHeight: 1.1, color: "var(--foreground)", margin: "0 0 0.25rem" }}>wanna build something</h2>
          <h2 style={{ fontFamily: "var(--app-font-serif)", fontWeight: 400, fontStyle: "italic", fontSize: "clamp(2rem, 5vw, 3.2rem)", lineHeight: 1.1, color: "var(--primary)", margin: "0 0 1.25rem" }}>new & crazy?</h2>
          <p style={{ color: "var(--muted-fg)", fontSize: "0.92rem", lineHeight: 1.75, maxWidth: "420px" }}>open to ideas, collabs, wild projects, or just a random convo. drop a text — i'll get back to you, no cap.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem", alignItems: "start" }}>
          <div className="card" style={{ background: "var(--background)" }}>
            <p className="label-upper" style={{ marginBottom: "1.5rem", color: "var(--primary)" }}>Find Me Here</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {links.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "0.875rem", padding: "0.75rem 0.875rem", borderRadius: "10px", textDecoration: "none", color: "inherit", transition: "background 0.2s" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--surface)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}>
                  <span style={{ color: "var(--primary)", background: "var(--surface)", padding: "0.5rem", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{link.icon}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="label-upper" style={{ fontSize: "0.65rem", marginBottom: "0.1rem" }}>{link.label}</div>
                    <div style={{ fontSize: "0.83rem", color: "var(--foreground)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{link.display}</div>
                  </div>
                  <span style={{ color: "var(--muted-fg)", fontSize: "0.8rem" }}>›</span>
                </a>
              ))}
            </div>
          </div>
          <div className="card" style={{ background: "var(--background)" }}>
            <p className="label-upper" style={{ marginBottom: "1.5rem", color: "var(--primary)" }}>Slide Into My Inbox</p>
            <form onSubmit={handleSend} style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.68rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted-fg)", marginBottom: "0.4rem" }}>Your Name</label>
                  <input className="contact-input" type="text" placeholder="your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required style={{}} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.68rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted-fg)", marginBottom: "0.4rem" }}>Email</label>
                  <input className="contact-input" type="email" placeholder="your@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required style={{}} />
                </div>
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.68rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted-fg)", marginBottom: "0.4rem" }}>Message</label>
                <textarea className="contact-input" placeholder="spill it, don't hold back..." rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required style={{ resize: "vertical", minHeight: "110px" }} />
              </div>
              <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: "0.25rem", display: "flex", alignItems: "center", gap: "0.5rem" }} disabled={status === "sending"}>
                {status === "sending" ? "Sending..." : status === "sent" ? "Message Sent! ✓" : status === "error" ? "Failed, Try Again" : <>Send <span style={{ fontSize: "1rem" }}>›</span></>}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ dark }: { dark: boolean }) {
  return (
    <footer style={{ padding: "2.5rem 1.5rem", borderTop: "0.5px solid var(--border-color)", background: dark ? "var(--background)" : "var(--surface)", position: "relative" }}>
      <div style={{ maxWidth: "1180px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <p style={{ color: "var(--muted-fg)", fontSize: "0.75rem", letterSpacing: "0.08em", opacity: 0.65, margin: 0 }}>© 2025 Sai Lahari Reddy</p>
      </div>
    </footer>
  );
}

// ── Root wrapper that holds the bear float layer ──────────────────────────────

function BelowHeroWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ position: "relative" }}>
      <SectionFloatingLayer />
      {children}
    </div>
  );
}

function Gallery() {
  const [images, setImages] = useState<{id:string; title:string; category:string; image_url:string}[]>([]);

  useEffect(() => {
    import("@/lib/supabase").then(({ supabase }) => {
      supabase.from("gallery").select("*").order("order_index")
        .then(({ data }) => { if (data && data.length > 0) setImages(data); });
    });
  }, []);

  if (images.length === 0) return null;

  return (
    <section id="gallery" style={{ padding: "5rem 1.5rem" }}>
      <div className="reveal" style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <p className="label-upper" style={{ textAlign: "center", marginBottom: "1.5rem" }}>Captured Moments</p>
        <h2 className="section-title" style={{ textAlign: "center", marginBottom: "3rem" }}>Gallery</h2>
        <div style={{ columns: "3 200px", gap: "1rem" }}>
          {images.map(img => (
            <div key={img.id} style={{ breakInside: "avoid", marginBottom: "1rem", borderRadius: "12px", overflow: "hidden", border: "0.5px solid var(--border-color)" }}>
              <img src={img.image_url} alt={img.title} style={{ width: "100%", display: "block" }} />
              {img.title && (
                <div style={{ padding: "0.625rem 0.875rem", background: "var(--surface)" }}>
                  <p style={{ margin: 0, fontSize: "0.78rem", color: "var(--muted-fg)" }}>{img.title}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Portfolio() {
  const [dark, setDark] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [heroVisible, setHeroVisible] = useState(false);
  useScrollReveal(!showSplash);
  return (
    <div className={dark ? "dark-mode" : ""} style={{ minHeight: "100vh", background: "var(--background)", transition: "background 0.3s ease", position: "relative" }}>
      {/* Hero-only floating icons — kept exactly as original */}
      <FloatingIcons />

      {showSplash && <SplashScreen onDismiss={() => { setShowSplash(false); setTimeout(() => setHeroVisible(true), 100); }} />}
      <Navbar dark={dark} toggleDark={() => setDark((d) => !d)} />

      {/* Hero section — untouched, no bears */}
      <Hero visible={heroVisible} />

      {/* Everything from About onwards gets the bear/boba/paw float layer */}
      <BelowHeroWrapper>
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Gallery /> 
        <Hobbies />
        <FutureGoals />
        <Journey />
        <Contact />
        <Footer dark={dark} />
      </BelowHeroWrapper>
    </div>
  );
}