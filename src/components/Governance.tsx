import React from "react";
import { ShieldCheck, ShieldAlert, Layers, ScrollText, Box, Boxes } from "lucide-react";
import { GOVERNANCE_TIERS, SANDBOX_NOTE } from "../data/content";

export const Governance: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case "ShieldAlert": return <ShieldAlert size={22} color="var(--coral)" />;
      case "Layers": return <Layers size={22} color="var(--amber-bright)" />;
      case "ScrollText": return <ScrollText size={22} color="var(--teal-bright)" />;
      case "Box": return <Box size={22} color="var(--steel)" />;
      default: return <ShieldAlert size={22} color="var(--amber-bright)" />;
    }
  };

  return (
    <section id="governance" className="section">
      <div className="container">
        <div className="section-head">
          <div className="section-eyebrow">
            <ShieldCheck size={14} />
            <span>治理内建 · 可审计</span>
          </div>
          <h2 className="section-headline">治理是架构，不是插件</h2>
          <p className="section-subline">
            智能体没法给自己发权限，任何提示词也绕不过审批闸门。审批、审计轨迹与沙箱四层机制，全部在同一个仓库里。
          </p>
        </div>

        <div className="gov-grid">
          {GOVERNANCE_TIERS.map((tier, idx) => (
            <div
              key={tier.num}
              className="card card-glow"
              style={{ padding: "26px", display: "flex", gap: "18px", alignItems: "flex-start", animation: "reveal-up var(--dur-slow) var(--ease-smooth) both", animationDelay: `${idx * 0.08}s` }}
            >
              <div
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "var(--r-sm)",
                  background: "var(--bg-elevated)",
                  border: "1px solid var(--border-hair)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {getIcon(tier.icon)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--amber)", letterSpacing: "0.1em", marginBottom: "4px" }}>
                  TIER {tier.num}
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBottom: "6px", color: "var(--text-primary)" }}>
                  {tier.title}
                </h3>
                <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)", lineHeight: "1.65" }}>
                  {tier.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div
          className="card"
          style={{
            marginTop: "28px",
            padding: "28px",
            background: "linear-gradient(135deg, var(--teal-bg) 0%, var(--amber-bg) 100%)",
            border: "1px solid var(--teal-border)",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Boxes size={20} color="var(--teal-bright)" />
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", color: "var(--text-primary)" }}>
              {SANDBOX_NOTE.title}
            </h3>
          </div>
          <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: "1.65", maxWidth: "80ch" }}>
            {SANDBOX_NOTE.desc}
          </p>
          <div className="platform-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
            {SANDBOX_NOTE.platforms.map((p) => (
              <div
                key={p.name}
                className="arch-node"
                style={{ textAlign: "left", background: "var(--bg-surface)" }}
              >
                <div style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--text-primary)" }}>{p.name}</div>
                <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: "3px" }}>{p.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
