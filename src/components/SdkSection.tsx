import React, { useState } from "react";
import { Code2, Copy, Check, ExternalLink, Users, Terminal } from "lucide-react";
import { SDK_DATA } from "../data/content";

export const SdkSection: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const copyText = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section id="sdk" className="section">
      <div className="container">
        <div className="section-head">
          <div className="section-eyebrow">
            <Code2 size={14} />
            <span>{SDK_DATA.eyebrow}</span>
          </div>
          <h2 className="section-headline">{SDK_DATA.headline}</h2>
          <p className="section-subline">{SDK_DATA.subline}</p>
        </div>

        <div className="sdk-grid">
          {/* Left: install + snippet */}
          <div>
            <div className="terminal">
              <div className="terminal-top">
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Terminal size={13} color="var(--amber)" />
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text-muted)" }}>
                    sdk // install
                  </span>
                  <span className="model-verified">v{SDK_DATA.version}</span>
                </div>
                <button
                  className="btn btn-ghost"
                  style={{ padding: "3px 10px", fontSize: "0.72rem" }}
                  onClick={() => copyText(SDK_DATA.install, "install")}
                >
                  {copied === "install" ? (
                    <>
                      <Check size={13} color="var(--teal-bright)" />
                      <span style={{ color: "var(--teal-bright)" }}>已复制</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>复制命令</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="terminal-body" style={{ padding: "16px 20px" }}>
                <code><span className="cmd" style={{ color: "var(--amber-bright)" }}>$ </span>{SDK_DATA.install}</code>
              </pre>
            </div>

            <div className="terminal" style={{ marginTop: "16px" }}>
              <div className="terminal-top">
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text-muted)" }}>
                  quickstart.ts
                </span>
              </div>
              <pre className="terminal-body" style={{ fontSize: "0.78rem", padding: "16px 20px" }}>
                <code>{SDK_DATA.snippet.join("\n")}</code>
              </pre>
            </div>

            <a
              href={SDK_DATA.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              style={{ marginTop: "16px" }}
            >
              <span>{SDK_DATA.docsLabel}</span>
              <ExternalLink size={14} />
            </a>
          </div>

          {/* Right: points */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {SDK_DATA.points.map((point, idx) => (
              <div key={idx} className="card" style={{ padding: "18px 22px" }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.02rem", marginBottom: "4px", color: "var(--text-primary)" }}>
                  {point.title}
                </h3>
                <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", lineHeight: "1.6" }}>
                  {point.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* WorkerBots */}
        <div
          className="card"
          style={{
            marginTop: "28px",
            padding: "28px",
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            background: "var(--bg-elevated)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <Users size={20} color="var(--amber)" />
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", color: "var(--text-primary)" }}>
              {SDK_DATA.teams.name}
            </h3>
            <span className="model-verified">v{SDK_DATA.teams.version}</span>
          </div>

          <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: "1.65", maxWidth: "85ch" }}>
            {SDK_DATA.teams.desc}
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <code
              className="sdk-install"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.8rem",
                background: "var(--bg-code)",
                border: "1px solid var(--border-hair)",
                padding: "10px 14px",
                borderRadius: "var(--r-xs)",
                color: "var(--amber-bright)",
                maxWidth: "100%",
                overflowX: "auto",
                whiteSpace: "nowrap",
              }}
            >
              {SDK_DATA.teams.install}
            </code>
            <button
              className="btn btn-ghost"
              style={{ padding: "6px 12px", fontSize: "0.75rem" }}
              onClick={() => copyText(SDK_DATA.teams.install, "teams-install")}
            >
              {copied === "teams-install" ? (
                <>
                  <Check size={13} color="var(--teal-bright)" />
                  <span style={{ color: "var(--teal-bright)" }}>已复制</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span>复制命令</span>
                </>
              )}
            </button>
            <a
              href={SDK_DATA.teams.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
              style={{ padding: "6px 12px", fontSize: "0.75rem" }}
            >
              <span>{SDK_DATA.teams.docsLabel}</span>
              <ExternalLink size={13} />
            </a>
          </div>

          <div className="sdk-cmds" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
            {SDK_DATA.teams.commands.map((c) => (
              <div key={c.cmd} className="arch-node" style={{ textAlign: "left", background: "var(--bg-surface)" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem", color: "var(--amber-bright)" }}>{c.cmd}</div>
                <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: "3px" }}>{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
