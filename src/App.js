import React, { useState, useEffect, useCallback } from "react";
import { createClient } from "@supabase/supabase-js";
import {
  Sparkles,
  PenLine,
  FolderOpen,
  ExternalLink,
  Plus,
  X,
  Upload,
  Check,
  Clock,
  Search,
} from "lucide-react";

// ---- Supabase setup ----
const SUPABASE_URL = "https://gpvtrehprkdjmmelesvr.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_41bJpVC2nLxt_--bhLUBbQ_hEMdOKp5";
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@600;700;800&family=Inter:wght@400;500;600&display=swap');`;

const PALETTE = {
  ink: "#161A2E",
  bg: "#F7F6F1",
  teal: "#0FB5A3",
  amber: "#F5A524",
  card: "#FFFFFF",
  line: "#E6E3D8",
};

const SEED_TOOLS = [
  {
    id: "t1",
    name: "ChatGPT (Free)",
    tier: "free",
    cat: "Content & Writing",
    desc: "General-purpose AI chat for drafting emails, blog outlines, and business plans.",
    url: "https://chat.openai.com",
  },
  {
    id: "t2",
    name: "Google Gemini",
    tier: "free",
    cat: "Content & Writing",
    desc: "Free AI assistant, good for research summaries and quick market notes.",
    url: "https://gemini.google.com",
  },
  {
    id: "t3",
    name: "Canva Free",
    tier: "free",
    cat: "Design",
    desc: "AI-assisted design for social posts, brochures, and pitch decks.",
    url: "https://canva.com",
  },
  {
    id: "t4",
    name: "Notion AI (Free tier)",
    tier: "free",
    cat: "Productivity",
    desc: "Notes, docs, and light project tracking with built-in AI writing help.",
    url: "https://notion.so",
  },
  {
    id: "t5",
    name: "HubSpot Free CRM",
    tier: "free",
    cat: "Sales & CRM",
    desc: "Track leads and follow-ups for B2B outreach at zero cost to start.",
    url: "https://hubspot.com",
  },
  {
    id: "t6",
    name: "ChatGPT Plus",
    tier: "paid",
    cat: "Content & Writing",
    desc: "Faster, higher-quality drafts with longer memory — useful for ongoing supplier communication.",
    url: "https://openai.com/chatgpt/pricing",
  },
  {
    id: "t7",
    name: "Canva Pro",
    tier: "paid",
    cat: "Design",
    desc: "Brand kits, background remover, and bulk design for consistent marketing material.",
    url: "https://canva.com/pro",
  },
  {
    id: "t8",
    name: "Jasper AI",
    tier: "paid",
    cat: "Marketing",
    desc: "AI copywriting built for ongoing blog and ad campaigns at scale.",
    url: "https://jasper.ai",
  },
  {
    id: "t9",
    name: "Zapier",
    tier: "paid",
    cat: "Automation",
    desc: "Connect forms, CRM, and messaging so leads move without manual work.",
    url: "https://zapier.com",
  },
  {
    id: "t10",
    name: "Semrush",
    tier: "paid",
    cat: "SEO",
    desc: "Keyword and competitor research for blog content that actually ranks.",
    url: "https://semrush.com",
  },
];

function TabButton({ active, onClick, icon: Icon, label }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "10px 16px",
        borderRadius: 999,
        border: "none",
        cursor: "pointer",
        background: active ? PALETTE.ink : "transparent",
        color: active ? "#fff" : PALETTE.ink,
        fontFamily: "Inter, sans-serif",
        fontWeight: 600,
        fontSize: 14,
        transition: "background .15s ease",
      }}
    >
      <Icon size={16} /> {label}
    </button>
  );
}

function ToolCard({ tool }) {
  return (
    <div
      style={{
        background: PALETTE.card,
        border: `1px solid ${PALETTE.line}`,
        borderRadius: 14,
        padding: 18,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <span
          style={{
            fontFamily: "Poppins, sans-serif",
            fontWeight: 700,
            fontSize: 16,
            color: PALETTE.ink,
          }}
        >
          {tool.name}
        </span>
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            padding: "3px 9px",
            borderRadius: 999,
            background:
              tool.tier === "free"
                ? "rgba(15,181,163,0.12)"
                : "rgba(245,165,36,0.15)",
            color: tool.tier === "free" ? PALETTE.teal : "#B9760A",
            fontFamily: "Inter, sans-serif",
          }}
        >
          {tool.tier === "free" ? "FREE" : "PAID"}
        </span>
      </div>
      <span
        style={{
          fontSize: 12,
          color: "#8A8676",
          fontFamily: "Inter, sans-serif",
          fontWeight: 500,
        }}
      >
        {tool.cat}
      </span>
      <p
        style={{
          fontSize: 14,
          color: "#43412F",
          lineHeight: 1.5,
          fontFamily: "Inter, sans-serif",
          margin: 0,
        }}
      >
        {tool.desc}
      </p>
      <a
        href={tool.url}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          fontSize: 13,
          fontWeight: 600,
          color: PALETTE.ink,
          textDecoration: "none",
          marginTop: 4,
          fontFamily: "Inter, sans-serif",
        }}
      >
        Visit site <ExternalLink size={13} />
      </a>
    </div>
  );
}

function ToolsTab() {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = SEED_TOOLS.filter(
    (t) =>
      (filter === "all" || t.tier === filter) &&
      (t.name.toLowerCase().includes(query.toLowerCase()) ||
        t.cat.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div>
      <div
        style={{
          display: "flex",
          gap: 10,
          marginBottom: 18,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        {["all", "free", "paid"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: "7px 14px",
              borderRadius: 999,
              border: `1px solid ${PALETTE.line}`,
              cursor: "pointer",
              background: filter === f ? PALETTE.ink : "#fff",
              color: filter === f ? "#fff" : PALETTE.ink,
              fontFamily: "Inter, sans-serif",
              fontWeight: 600,
              fontSize: 13,
              textTransform: "capitalize",
            }}
          >
            {f}
          </button>
        ))}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            marginLeft: "auto",
            background: "#fff",
            border: `1px solid ${PALETTE.line}`,
            borderRadius: 999,
            padding: "6px 12px",
          }}
        >
          <Search size={14} color="#8A8676" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools"
            style={{
              border: "none",
              outline: "none",
              fontFamily: "Inter, sans-serif",
              fontSize: 13,
              width: 120,
            }}
          />
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: 14,
        }}
      >
        {filtered.map((t) => (
          <ToolCard key={t.id} tool={t} />
        ))}
      </div>
      {filtered.length === 0 && (
        <p style={{ color: "#8A8676", fontFamily: "Inter, sans-serif" }}>
          No tools match. Try a different search.
        </p>
      )}
    </div>
  );
}

function BlogTab() {
  const [posts, setPosts] = useState(null);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [open, setOpen] = useState(null);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) setError(error.message);
    else setPosts(data);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const publish = async () => {
    if (!title.trim() || !body.trim()) return;
    const post = {
      id: Date.now().toString(),
      title,
      body,
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };
    const { error } = await supabase.from("blog_posts").insert(post);
    if (error) {
      setError(error.message);
      return;
    }
    setTitle("");
    setBody("");
    setShowForm(false);
    load();
  };

  const remove = async (id) => {
    const { error } = await supabase.from("blog_posts").delete().eq("id", id);
    if (error) {
      setError(error.message);
      return;
    }
    if (open === id) setOpen(null);
    load();
  };

  if (posts === null)
    return (
      <p style={{ fontFamily: "Inter, sans-serif", color: "#8A8676" }}>
        Loading posts…
      </p>
    );

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 13,
            color: "#8A8676",
            margin: 0,
          }}
        >
          Posts are saved to your Supabase database — visible to anyone who
          opens this site.
        </p>
        <button
          onClick={() => setShowForm((s) => !s)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            background: PALETTE.teal,
            color: "#fff",
            border: "none",
            borderRadius: 10,
            padding: "9px 16px",
            fontFamily: "Inter, sans-serif",
            fontWeight: 600,
            fontSize: 13,
            cursor: "pointer",
          }}
        >
          {showForm ? <X size={15} /> : <Plus size={15} />}{" "}
          {showForm ? "Cancel" : "Write post"}
        </button>
      </div>

      {error && (
        <p
          style={{
            color: "#C0392B",
            fontFamily: "Inter, sans-serif",
            fontSize: 13,
          }}
        >
          {error}
        </p>
      )}

      {showForm && (
        <div
          style={{
            background: "#fff",
            border: `1px solid ${PALETTE.line}`,
            borderRadius: 14,
            padding: 18,
            marginBottom: 20,
          }}
        >
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Post title"
            style={{
              width: "100%",
              border: `1px solid ${PALETTE.line}`,
              borderRadius: 8,
              padding: "10px 12px",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 600,
              fontSize: 15,
              marginBottom: 10,
              boxSizing: "border-box",
            }}
          />
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write your post…"
            rows={6}
            style={{
              width: "100%",
              border: `1px solid ${PALETTE.line}`,
              borderRadius: 8,
              padding: "10px 12px",
              fontFamily: "Inter, sans-serif",
              fontSize: 14,
              marginBottom: 10,
              boxSizing: "border-box",
              resize: "vertical",
            }}
          />
          <button
            onClick={publish}
            style={{
              background: PALETTE.ink,
              color: "#fff",
              border: "none",
              borderRadius: 8,
              padding: "9px 18px",
              fontFamily: "Inter, sans-serif",
              fontWeight: 600,
              fontSize: 13,
              cursor: "pointer",
            }}
          >
            Publish
          </button>
        </div>
      )}

      {(posts || []).length === 0 && !showForm && (
        <p style={{ color: "#8A8676", fontFamily: "Inter, sans-serif" }}>
          No posts yet. Click "Write post" to publish your first one.
        </p>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {(posts || []).map((p) => (
          <div
            key={p.id}
            style={{
              background: "#fff",
              border: `1px solid ${PALETTE.line}`,
              borderRadius: 14,
              padding: 18,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <div>
                <h3
                  style={{
                    margin: "0 0 4px",
                    fontFamily: "Poppins, sans-serif",
                    fontSize: 17,
                    color: PALETTE.ink,
                  }}
                >
                  {p.title}
                </h3>
                <span
                  style={{
                    fontSize: 12,
                    color: "#8A8676",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {p.date}
                </span>
              </div>
              <button
                onClick={() => remove(p.id)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#B9760A",
                }}
              >
                <X size={16} />
              </button>
            </div>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 14,
                color: "#43412F",
                lineHeight: 1.6,
                marginTop: 10,
                display: "-webkit-box",
                WebkitLineClamp: open === p.id ? "unset" : 3,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {p.body}
            </p>
            <button
              onClick={() => setOpen(open === p.id ? null : p.id)}
              style={{
                background: "none",
                border: "none",
                color: PALETTE.teal,
                fontFamily: "Inter, sans-serif",
                fontWeight: 600,
                fontSize: 13,
                cursor: "pointer",
                padding: 0,
                marginTop: 6,
              }}
            >
              {open === p.id ? "Show less" : "Read more"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function DocsTab() {
  const [docs, setDocs] = useState(null);
  const [error, setError] = useState(null);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("doc_requests")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) setError(error.message);
    else setDocs(data);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const addRequest = async () => {
    if (!name.trim()) return;
    const doc = { id: Date.now().toString(), name, note, status: "pending" };
    const { error } = await supabase.from("doc_requests").insert(doc);
    if (error) {
      setError(error.message);
      return;
    }
    setName("");
    setNote("");
    load();
  };

  const toggleStatus = async (id, current) => {
    const { error } = await supabase
      .from("doc_requests")
      .update({ status: current === "pending" ? "received" : "pending" })
      .eq("id", id);
    if (error) {
      setError(error.message);
      return;
    }
    load();
  };

  const remove = async (id) => {
    const { error } = await supabase.from("doc_requests").delete().eq("id", id);
    if (error) {
      setError(error.message);
      return;
    }
    load();
  };

  if (docs === null)
    return (
      <p style={{ fontFamily: "Inter, sans-serif", color: "#8A8676" }}>
        Loading…
      </p>
    );

  return (
    <div>
      <div
        style={{
          background: "#fff",
          border: `1px solid ${PALETTE.line}`,
          borderRadius: 14,
          padding: 18,
          marginBottom: 20,
        }}
      >
        <p
          style={{
            margin: "0 0 12px",
            fontFamily: "Inter, sans-serif",
            fontSize: 13,
            color: "#8A8676",
          }}
        >
          This tracks document requests and status. Actual file uploads need
          Supabase Storage — ask if you want that added.
        </p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Document name (e.g. GST certificate)"
            style={{
              flex: "1 1 220px",
              border: `1px solid ${PALETTE.line}`,
              borderRadius: 8,
              padding: "9px 12px",
              fontFamily: "Inter, sans-serif",
              fontSize: 14,
            }}
          />
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Note (optional)"
            style={{
              flex: "1 1 180px",
              border: `1px solid ${PALETTE.line}`,
              borderRadius: 8,
              padding: "9px 12px",
              fontFamily: "Inter, sans-serif",
              fontSize: 14,
            }}
          />
          <button
            onClick={addRequest}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              background: PALETTE.ink,
              color: "#fff",
              border: "none",
              borderRadius: 8,
              padding: "9px 16px",
              fontFamily: "Inter, sans-serif",
              fontWeight: 600,
              fontSize: 13,
              cursor: "pointer",
            }}
          >
            <Upload size={14} /> Add
          </button>
        </div>
        {error && (
          <p
            style={{
              color: "#C0392B",
              fontFamily: "Inter, sans-serif",
              fontSize: 13,
              marginTop: 8,
            }}
          >
            {error}
          </p>
        )}
      </div>

      {(docs || []).length === 0 && (
        <p style={{ color: "#8A8676", fontFamily: "Inter, sans-serif" }}>
          No document requests tracked yet.
        </p>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {(docs || []).map((d) => (
          <div
            key={d.id}
            style={{
              background: "#fff",
              border: `1px solid ${PALETTE.line}`,
              borderRadius: 12,
              padding: "12px 16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 600,
                  fontSize: 14,
                  color: PALETTE.ink,
                }}
              >
                {d.name}
              </div>
              {d.note && (
                <div
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 12,
                    color: "#8A8676",
                  }}
                >
                  {d.note}
                </div>
              )}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <button
                onClick={() => toggleStatus(d.id, d.status)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  border: "none",
                  cursor: "pointer",
                  background:
                    d.status === "received"
                      ? "rgba(15,181,163,0.12)"
                      : "rgba(245,165,36,0.15)",
                  color: d.status === "received" ? PALETTE.teal : "#B9760A",
                  padding: "5px 10px",
                  borderRadius: 999,
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 600,
                  fontSize: 12,
                }}
              >
                {d.status === "received" ? (
                  <Check size={13} />
                ) : (
                  <Clock size={13} />
                )}{" "}
                {d.status}
              </button>
              <button
                onClick={() => remove(d.id)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#8A8676",
                }}
              >
                <X size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("tools");

  return (
    <div
      style={{
        minHeight: "100vh",
        background: PALETTE.bg,
        fontFamily: "Inter, sans-serif",
      }}
    >
      <style>{FONT_IMPORT}</style>

      <header
        style={{ padding: "36px 24px 24px", maxWidth: 980, margin: "0 auto" }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 14,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: PALETTE.ink,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Sparkles size={18} color={PALETTE.amber} />
          </div>
          <span
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 800,
              fontSize: 18,
              color: PALETTE.ink,
            }}
          >
            Growth Stack
          </span>
        </div>
        <h1
          style={{
            fontFamily: "Poppins, sans-serif",
            fontWeight: 800,
            fontSize: "clamp(28px, 5vw, 42px)",
            color: PALETTE.ink,
            margin: "0 0 10px",
            lineHeight: 1.15,
          }}
        >
          AI tools, blog & document hub
          <br />
          for growing your business.
        </h1>
        <p
          style={{
            fontSize: 15,
            color: "#5C5A48",
            maxWidth: 560,
            lineHeight: 1.6,
          }}
        >
          Curated free and paid AI platforms, business-growth blog posts, and a
          place to track documents you need to collect from clients or partners.
        </p>

        <div
          style={{
            display: "flex",
            gap: 8,
            marginTop: 28,
            background: "#fff",
            padding: 6,
            borderRadius: 999,
            width: "fit-content",
            border: `1px solid ${PALETTE.line}`,
          }}
        >
          <TabButton
            active={tab === "tools"}
            onClick={() => setTab("tools")}
            icon={Sparkles}
            label="AI Tools"
          />
          <TabButton
            active={tab === "blog"}
            onClick={() => setTab("blog")}
            icon={PenLine}
            label="Blog"
          />
          <TabButton
            active={tab === "docs"}
            onClick={() => setTab("docs")}
            icon={FolderOpen}
            label="Documents"
          />
        </div>
      </header>

      <main style={{ maxWidth: 980, margin: "0 auto", padding: "0 24px 60px" }}>
        {tab === "tools" && <ToolsTab />}
        {tab === "blog" && <BlogTab />}
        {tab === "docs" && <DocsTab />}
      </main>
    </div>
  );
}
