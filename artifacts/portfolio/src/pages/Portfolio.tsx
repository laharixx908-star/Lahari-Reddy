import { useState, useEffect } from "react";
import { Github, Linkedin, Mail, X, Moon, Sun, Dribbble, Video, BookOpen, Pencil, Scissors, Globe, Film, Music as MusicIcon, BadgeCheck, Layers, Users, Cpu, Heart, ShieldCheck, ArrowLeft } from "lucide-react";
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
  { label: "Blog", href: "blog" }, // Changed from #blog to 'blog' to signal a view change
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
      <p style={{ fontFamily: "var(--app-font-serif)", fontSize: "clamp(1.2rem, 3vw, 1.6rem)", color: "#3a1f14", margin__
