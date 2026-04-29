"use client";

import { useState } from "react";

interface JournalResult {
  source: string;
  title: string;
  authors: string;
  year: string;
  doi: string;
  pdf_links: string[];
  summary: string;
}

interface FinalResponse {
  query: string;
  status: string;
  results: JournalResult[];
  ai_summary: string;
}

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
  </svg>
);

const BookIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

const UserIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
);

const CalIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const LinkIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

const DownloadIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const SparkleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
  </svg>
);

const SUGGESTIONS = [
  "Quantum Computing", "Machine Learning in Healthcare", "CRISPR Gene Editing",
  "Climate Change Mitigation", "Neural Networks", "Blockchain Technology",
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<FinalResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [expandedCards, setExpandedCards] = useState<Set<number>>(new Set());

  const toggleCard = (idx: number) => {
    setExpandedCards(prev => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  };

  const handleSearch = async (searchQuery?: string) => {
    const q = searchQuery ?? query;
    if (!q.trim()) return;
    if (searchQuery) setQuery(searchQuery);

    setLoading(true);
    setError(null);
    setData(null);
    setExpandedCards(new Set());

    try {
      const res = await fetch("/api/searchjurnal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q }),
      });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const result = await res.json();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Search failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  const hasResults = data && data.results && data.results.length > 0;
  const isCompact = !!data || loading;

  return (
    <>
      {/* Aurora background */}
      <div className="aurora aurora-1" />
      <div className="aurora aurora-2" />

      <div style={{ position: "relative", zIndex: 1, minHeight: "100vh", display: "flex", flexDirection: "column" }}>

        {/* Navbar */}
        <nav style={{
          borderBottom: "1px solid var(--border-subtle)",
          background: "rgba(10,14,26,0.8)",
          backdropFilter: "blur(20px)",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}>
          <div style={{
            maxWidth: 1100,
            margin: "0 auto",
            padding: "0 24px",
            height: 60,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}>
            {/* Logo */}
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 32, height: 32,
                background: "linear-gradient(135deg, #d97706, #f59e0b)",
                borderRadius: 8,
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 0 16px rgba(245,158,11,0.4)",
              }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white" stroke="none">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 18,
                color: "var(--text-primary)",
                letterSpacing: "-0.02em",
              }}>
                Scholar<span style={{ color: "var(--accent-gold)" }}>Link</span>
              </span>
            </div>

            {/* Nav links */}
            <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
              {["Explore", "About"].map(l => (
                <a key={l} href="#" style={{
                  color: "var(--text-muted)",
                  fontSize: 13,
                  fontWeight: 500,
                  textDecoration: "none",
                  letterSpacing: "0.02em",
                  transition: "color 0.2s",
                }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--text-secondary)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
                >
                  {l}
                </a>
              ))}
              <div style={{
                padding: "6px 14px",
                background: "rgba(245,158,11,0.1)",
                border: "1px solid rgba(245,158,11,0.25)",
                borderRadius: 6,
                fontSize: 12,
                fontWeight: 600,
                color: "var(--accent-gold)",
                letterSpacing: "0.04em",
                fontFamily: "var(--font-mono)",
              }}>
                BETA
              </div>
            </div>
          </div>
        </nav>

        <main style={{ flex: 1, maxWidth: 1100, margin: "0 auto", width: "100%", padding: "0 24px 80px" }}>

          {/* Hero / Search Block */}
          <div style={{
            paddingTop: isCompact ? 40 : 100,
            paddingBottom: isCompact ? 32 : 72,
            transition: "padding 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
          }}>
            {!isCompact && (
              <div className="animate-fade-up" style={{ textAlign: "center", marginBottom: 40 }}>
                {/* Eyebrow */}
                <div style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "5px 14px",
                  background: "rgba(245,158,11,0.08)",
                  border: "1px solid rgba(245,158,11,0.2)",
                  borderRadius: 100,
                  marginBottom: 28,
                  fontSize: 11,
                  fontWeight: 600,
                  color: "var(--accent-gold)",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  fontFamily: "var(--font-mono)",
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent-gold)", display: "inline-block", animation: "pulse 2s infinite" }} />
                  AI-Powered Research Engine
                </div>

                <h1 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(40px, 6vw, 68px)",
                  fontWeight: 900,
                  lineHeight: 1.05,
                  letterSpacing: "-0.03em",
                  color: "var(--text-primary)",
                  maxWidth: 720,
                  margin: "0 auto 20px",
                }}>
                  Discover Academic<br />
                  <span style={{
                    background: "linear-gradient(135deg, #f59e0b 20%, #fbbf24 50%, #d97706 80%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}>Knowledge</span>
                  {" "}Instantly
                </h1>

                <p style={{
                  fontSize: 16,
                  color: "var(--text-secondary)",
                  maxWidth: 500,
                  margin: "0 auto",
                  lineHeight: 1.7,
                  fontWeight: 300,
                }}>
                  Search millions of peer-reviewed journals and research papers from OpenAlex, Google Scholar, and more — verified, summarized, and ready.
                </p>
              </div>
            )}

            {/* Search Bar */}
            <div className={isCompact ? "" : "animate-fade-up delay-2"} style={{
              maxWidth: isCompact ? "100%" : 680,
              margin: "0 auto",
              position: "relative",
            }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                background: "var(--bg-card)",
                border: "1px solid",
                borderColor: loading ? "rgba(245,158,11,0.4)" : "var(--border-subtle)",
                borderRadius: 14,
                overflow: "hidden",
                boxShadow: loading
                  ? "0 0 0 1px rgba(245,158,11,0.2), 0 8px 32px rgba(0,0,0,0.4)"
                  : "0 8px 32px rgba(0,0,0,0.3)",
                transition: "all 0.3s ease",
              }}>
                <div style={{ padding: "0 16px", color: "var(--text-muted)", flexShrink: 0 }}>
                  <SearchIcon />
                </div>
                <input
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Enter topic, keyword, author, or DOI..."
                  style={{
                    flex: 1,
                    padding: "16px 0",
                    background: "transparent",
                    border: "none",
                    outline: "none",
                    fontSize: 15,
                    color: "var(--text-primary)",
                    fontFamily: "var(--font-body)",
                    fontWeight: 400,
                    caretColor: "var(--accent-gold)",
                  }}
                />
                <button
                  onClick={() => handleSearch()}
                  disabled={loading || !query.trim()}
                  style={{
                    margin: 8,
                    padding: "10px 22px",
                    background: loading ? "rgba(245,158,11,0.3)" : "linear-gradient(135deg, #d97706, #f59e0b)",
                    border: "none",
                    borderRadius: 8,
                    color: loading ? "rgba(255,255,255,0.6)" : "#000",
                    fontSize: 13,
                    fontWeight: 700,
                    fontFamily: "var(--font-body)",
                    cursor: loading || !query.trim() ? "not-allowed" : "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    transition: "all 0.2s",
                    letterSpacing: "0.02em",
                    whiteSpace: "nowrap",
                    opacity: !query.trim() && !loading ? 0.5 : 1,
                  }}
                >
                  {loading ? <><div className="spinner" style={{ borderColor: "rgba(255,255,255,0.2)", borderTopColor: "white" }} /> Searching</> : "Search"}
                </button>
              </div>
            </div>

            {/* Suggestions (only on landing) */}
            {!isCompact && (
              <div className="animate-fade-up delay-3" style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                justifyContent: "center",
                marginTop: 20,
              }}>
                <span style={{ fontSize: 12, color: "var(--text-muted)", alignSelf: "center", marginRight: 4, letterSpacing: "0.04em" }}>
                  Try:
                </span>
                {SUGGESTIONS.map(s => (
                  <button
                    key={s}
                    onClick={() => handleSearch(s)}
                    style={{
                      padding: "5px 14px",
                      background: "var(--bg-card)",
                      border: "1px solid var(--border-subtle)",
                      borderRadius: 100,
                      fontSize: 12,
                      color: "var(--text-secondary)",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      fontFamily: "var(--font-body)",
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = "rgba(245,158,11,0.4)";
                      e.currentTarget.style.color = "var(--accent-gold)";
                      e.currentTarget.style.background = "rgba(245,158,11,0.06)";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = "var(--border-subtle)";
                      e.currentTarget.style.color = "var(--text-secondary)";
                      e.currentTarget.style.background = "var(--bg-card)";
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Loading State */}
          {loading && (
            <div className="animate-fade-in" style={{ textAlign: "center", padding: "60px 0" }}>
              <div style={{
                display: "inline-flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
              }}>
                <div style={{ position: "relative", width: 48, height: 48 }}>
                  <div style={{
                    position: "absolute", inset: 0,
                    border: "2px solid var(--border-subtle)",
                    borderRadius: "50%",
                  }} />
                  <div style={{
                    position: "absolute", inset: 0,
                    border: "2px solid transparent",
                    borderTopColor: "var(--accent-gold)",
                    borderRadius: "50%",
                    animation: "spin 0.8s linear infinite",
                  }} />
                </div>
                <div>
                  <p style={{ color: "var(--text-secondary)", fontSize: 14, fontWeight: 500 }}>
                    Searching across OpenAlex & Google...
                  </p>
                  <p style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 4 }}>
                    Verifying PDFs & generating AI summary
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="animate-fade-in" style={{
              background: "rgba(239,68,68,0.08)",
              border: "1px solid rgba(239,68,68,0.2)",
              borderRadius: 12,
              padding: "16px 20px",
              color: "#fca5a5",
              fontSize: 14,
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 24,
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {error}
            </div>
          )}

          {/* Results */}
          {hasResults && (
            <div className="animate-fade-in">
              {/* AI Summary */}
              {data.ai_summary && (
                <div style={{
                  background: "linear-gradient(135deg, rgba(245,158,11,0.06), rgba(217,119,6,0.03))",
                  border: "1px solid rgba(245,158,11,0.18)",
                  borderRadius: 16,
                  padding: "24px 28px",
                  marginBottom: 28,
                }}>
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 12,
                  }}>
                    <div style={{ color: "var(--accent-gold)" }}><SparkleIcon /></div>
                    <span style={{
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "var(--accent-gold)",
                      fontFamily: "var(--font-mono)",
                    }}>
                      AI Research Synthesis · GLM-4
                    </span>
                  </div>
                  <p style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 15,
                    fontStyle: "italic",
                    color: "#c8d4f0",
                    lineHeight: 1.75,
                  }}>
                    "{data.ai_summary}"
                  </p>
                </div>
              )}

              {/* Results header */}
              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: 16,
                marginBottom: 20,
                borderBottom: "1px solid var(--border-subtle)",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <h2 style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "var(--text-secondary)",
                    letterSpacing: "0.02em",
                  }}>
                    <span style={{ color: "var(--text-primary)", fontSize: 22, fontFamily: "var(--font-display)", fontWeight: 700, marginRight: 8 }}>
                      {data.results.length}
                    </span>
                    results for "{data.query}"
                  </h2>
                </div>
                <div style={{
                  fontSize: 11,
                  color: "var(--text-muted)",
                  fontFamily: "var(--font-mono)",
                  letterSpacing: "0.04em",
                }}>
                  SORTED BY RELEVANCE
                </div>
              </div>

              {/* Journal Cards */}
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {data.results.map((journal, idx) => {
                  const isExpanded = expandedCards.has(idx);
                  return (
                    <article
                      key={idx}
                      className="animate-fade-up card-stagger"
                      style={{
                        background: "var(--bg-card)",
                        border: "1px solid var(--border-subtle)",
                        borderRadius: 16,
                        padding: "24px 28px",
                        transition: "all 0.25s ease",
                        cursor: "default",
                      }}
                      onMouseEnter={e => {
                        (e.currentTarget as HTMLElement).style.background = "var(--bg-card-hover)";
                        (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
                        (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 40px rgba(0,0,0,0.3)";
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget as HTMLElement).style.background = "var(--bg-card)";
                        (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)";
                        (e.currentTarget as HTMLElement).style.boxShadow = "none";
                      }}
                    >
                      {/* Card Header */}
                      <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 14 }}>
                        {/* Index number */}
                        <div style={{
                          minWidth: 32, height: 32,
                          borderRadius: 8,
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid var(--border-subtle)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 11,
                          fontWeight: 700,
                          color: "var(--text-muted)",
                          fontFamily: "var(--font-mono)",
                          flexShrink: 0,
                          marginTop: 3,
                        }}>
                          {String(idx + 1).padStart(2, "0")}
                        </div>

                        <div style={{ flex: 1 }}>
                          {/* Source badge */}
                          <div style={{ marginBottom: 8 }}>
                            <span style={{
                              display: "inline-block",
                              padding: "2px 10px",
                              background: journal.source?.toLowerCase().includes("openalex")
                                ? "rgba(96,165,250,0.12)"
                                : "rgba(45,212,191,0.1)",
                              border: `1px solid ${journal.source?.toLowerCase().includes("openalex") ? "rgba(96,165,250,0.25)" : "rgba(45,212,191,0.2)"}`,
                              borderRadius: 100,
                              fontSize: 10,
                              fontWeight: 700,
                              color: journal.source?.toLowerCase().includes("openalex") ? "#93c5fd" : "#5eead4",
                              letterSpacing: "0.06em",
                              textTransform: "uppercase",
                              fontFamily: "var(--font-mono)",
                            }}>
                              {journal.source || "Journal"}
                            </span>
                          </div>

                          {/* Title */}
                          <h3 style={{
                            fontFamily: "var(--font-display)",
                            fontSize: 18,
                            fontWeight: 700,
                            color: "var(--text-primary)",
                            lineHeight: 1.3,
                            letterSpacing: "-0.01em",
                          }}>
                            {journal.title || "Untitled Publication"}
                          </h3>
                        </div>
                      </div>

                      {/* Meta row */}
                      <div style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "8px 20px",
                        marginBottom: 14,
                        paddingLeft: 48,
                      }}>
                        {journal.authors && (
                          <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: "var(--text-secondary)" }}>
                            <UserIcon /> {journal.authors}
                          </span>
                        )}
                        {journal.year && (
                          <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: "var(--text-secondary)" }}>
                            <CalIcon /> {journal.year}
                          </span>
                        )}
                        {journal.doi && (
                          <a
                            href={journal.doi.startsWith("http") ? journal.doi : `https://doi.org/${journal.doi}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: "flex", alignItems: "center", gap: 5,
                              fontSize: 12,
                              color: "var(--accent-blue)",
                              textDecoration: "none",
                              maxWidth: 240,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            <LinkIcon />
                            <span style={{ textOverflow: "ellipsis", overflow: "hidden" }}>
                              {journal.doi.length > 40 ? journal.doi.slice(0, 40) + "…" : journal.doi}
                            </span>
                          </a>
                        )}
                      </div>

                      {/* Abstract */}
                      {journal.summary && (
                        <div style={{ paddingLeft: 48, marginBottom: 16 }}>
                          <p style={{
                            fontSize: 13,
                            color: "var(--text-secondary)",
                            lineHeight: 1.75,
                            display: "-webkit-box",
                            WebkitLineClamp: isExpanded ? undefined : 3,
                            WebkitBoxOrient: "vertical",
                            overflow: isExpanded ? "visible" : "hidden",
                          }}>
                            {journal.summary}
                          </p>
                          {journal.summary.length > 200 && (
                            <button
                              onClick={() => toggleCard(idx)}
                              style={{
                                marginTop: 6,
                                fontSize: 11,
                                color: "var(--accent-gold)",
                                background: "none",
                                border: "none",
                                cursor: "pointer",
                                padding: 0,
                                fontFamily: "var(--font-body)",
                                fontWeight: 600,
                                letterSpacing: "0.02em",
                              }}
                            >
                              {isExpanded ? "Show less ↑" : "Read more ↓"}
                            </button>
                          )}
                        </div>
                      )}

                      {/* PDF Links */}
                      {journal.pdf_links && journal.pdf_links.length > 0 && (
                        <div style={{
                          paddingLeft: 48,
                          display: "flex",
                          flexWrap: "wrap",
                          gap: 8,
                        }}>
                          {journal.pdf_links.map((link, lIdx) => (
                            <a
                              key={lIdx}
                              href={link}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 6,
                                padding: "7px 14px",
                                background: "rgba(245,158,11,0.08)",
                                border: "1px solid rgba(245,158,11,0.2)",
                                borderRadius: 8,
                                fontSize: 11,
                                fontWeight: 700,
                                color: "var(--accent-gold)",
                                textDecoration: "none",
                                transition: "all 0.2s",
                                letterSpacing: "0.04em",
                                fontFamily: "var(--font-mono)",
                              }}
                              onMouseEnter={e => {
                                (e.currentTarget as HTMLElement).style.background = "rgba(245,158,11,0.15)";
                                (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,158,11,0.4)";
                              }}
                              onMouseLeave={e => {
                                (e.currentTarget as HTMLElement).style.background = "rgba(245,158,11,0.08)";
                                (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,158,11,0.2)";
                              }}
                            >
                              <DownloadIcon />
                              {link.includes("view") ? "VIEW PDF" : `PDF SOURCE ${lIdx + 1}`}
                            </a>
                          ))}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* No Results */}
          {data && (!data.results || data.results.length === 0) && !loading && (
            <div className="animate-fade-in" style={{ textAlign: "center", padding: "60px 0" }}>
              <div style={{
                display: "inline-flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
              }}>
                <div style={{ fontSize: 40 }}>📭</div>
                <p style={{ color: "var(--text-secondary)", fontSize: 15, fontWeight: 500 }}>
                  No journals found for "{data.query}"
                </p>
                <p style={{ color: "var(--text-muted)", fontSize: 13 }}>
                  Try different keywords or a broader topic
                </p>
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer style={{
          borderTop: "1px solid var(--border-subtle)",
          background: "rgba(10,14,26,0.8)",
          padding: "28px 24px",
        }}>
          <div style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
          }}>
            <div style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 15,
              color: "var(--text-muted)",
            }}>
              Scholar<span style={{ color: "var(--accent-gold-dim)" }}>Link</span>
            </div>
            <p style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
              © 2026 · Powered by OpenAlex · AI by NVIDIA GLM-4
            </p>
            <div style={{ display: "flex", gap: 16 }}>
              {["OpenAlex", "Google CSE"].map(src => (
                <span key={src} style={{
                  fontSize: 11,
                  color: "var(--text-muted)",
                  padding: "3px 10px",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: 100,
                  fontFamily: "var(--font-mono)",
                }}>
                  {src}
                </span>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
