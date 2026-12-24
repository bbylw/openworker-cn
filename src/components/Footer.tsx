import React, { useState } from "react";
import { Bot, MessageSquare, GitPullRequest, ExternalLink, ChevronDown, Download } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { FAQS, HERO_DATA } from "../data/content";

export const Footer: React.FC = () => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  return (
    <>
      {/* FAQ */}
      <section className="section" style={{ paddingBottom: "40px" }}>
        <div className="container">
          <div className="section-head center">
            <div className="section-eyebrow">
              <MessageSquare size={14} />
              <span>常见解答</span>
            </div>
            <h2 className="section-headline">常见问题 (FAQ)</h2>
            <p className="section-subline">
              快速了解 OpenWorker 的技术原理、安全性与使用场景。
            </p>
          </div>

          <div style={{ maxWidth: "800px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "10px" }}>
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="card faq-item"
                  data-open={isOpen}
                  style={{
                    padding: "16px 20px",
                    cursor: "pointer",
                    borderColor: isOpen ? "var(--amber-border)" : "var(--border-hair)",
                  }}
                  onClick={() => toggleFaq(idx)}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontWeight: 600, fontSize: "0.95rem", color: "var(--text-primary)" }}>
                      {faq.q}
                    </div>
                    <ChevronDown
                      size={16}
                      style={{
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform var(--dur-base) var(--ease-smooth)",
                        color: isOpen ? "var(--amber)" : "var(--text-muted)",
                        flexShrink: 0,
                      }}
                    />
                  </div>
                  {isOpen && (
                    <div className="faq-answer" style={{ marginTop: "10px", fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: "1.65", borderTop: "1px solid var(--border-hair)", paddingTop: "10px" }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Community Banner */}
      <div className="container" style={{ marginBottom: "48px" }}>
        <div
          className="card"
          style={{
            padding: "36px",
            background: "linear-gradient(135deg, var(--amber-bg) 0%, var(--teal-bg) 100%)",
            border: "1px solid var(--amber-border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          <div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", marginBottom: "6px", display: "flex", alignItems: "center", gap: "10px" }}>
              <GitPullRequest size={22} color="var(--amber)" />
              <span>参与开源社区共建</span>
            </h3>
            <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", maxWidth: "640px", lineHeight: "1.6" }}>
              欢迎提交代码与 Bug 报告！提交 PR 时请附带「之前出了什么问题」与「现在如何修复」的截图说明。应用支持自动更新，修复将极速送达所有用户。
            </p>
          </div>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <a
              href={HERO_DATA.issuesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <MessageSquare size={15} />
              <span>提交反馈 Issue</span>
            </a>
            <a
              href={HERO_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-amber"
            >
              <GithubIcon size={15} />
              <span>在 GitHub 上 Star</span>
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                <div className="nav-logo-mark">
                  <Bot size={16} />
                </div>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.2rem" }}>
                  OpenWorker
                </span>
              </div>
              <p className="footer-desc">
                开源的本地优先 AI 同事桌面应用，交付已完成的工作；harness SDK 让你的应用也具备同一套智能体能力。
              </p>
              <div className="footer-badges">
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", padding: "3px 8px", borderRadius: "var(--r-xs)", background: "var(--bg-elevated)", border: "1px solid var(--border-hair)" }}>
                  MIT License
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", padding: "3px 8px", borderRadius: "var(--r-xs)", background: "var(--amber-bg)", color: "var(--amber-bright)", border: "1px solid var(--amber-border)" }}>
                  Beta Release
                </span>
              </div>

              <div className="footer-actions">
                <a href="#download" className="btn btn-amber">
                  <Download size={15} />
                  <span>下载客户端</span>
                </a>
                <a href={HERO_DATA.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <GithubIcon size={15} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Links 1 */}
            <div className="footer-group">
              <h4 className="footer-group-title">
                产品
              </h4>
              <ul className="footer-links">
                <li><a href="#features" className="footer-link">真实交付物</a></li>
                <li><a href="#features" className="footer-link">Slack 协作</a></li>
                <li><a href="#features" className="footer-link">25+ 工具集成 & MCP</a></li>
                <li><a href="#features" className="footer-link">计划任务与自动化</a></li>
                <li><a href="#simulator" className="footer-link">实战工作流演练</a></li>
              </ul>
            </div>

            {/* Links 2 */}
            <div className="footer-group">
              <h4 className="footer-group-title">
                资源
              </h4>
              <ul className="footer-links">
                <li><a href="#how-it-works" className="footer-link">分层架构图解</a></li>
                <li><a href="#governance" className="footer-link">治理、审计与沙箱</a></li>
                <li><a href="#models" className="footer-link">BYOM 模型生态</a></li>
                <li><a href="#models" className="footer-link">Ollama 与本地模型服务</a></li>
                <li><a href="#privacy" className="footer-link">本地隐私安全体系</a></li>
                <li>
                  <a href="https://github.com/andrewyng/aisuite" target="_blank" rel="noopener noreferrer" className="footer-link" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    <span>aisuite 项目</span>
                    <ExternalLink size={11} />
                  </a>
                </li>
              </ul>
            </div>

            {/* Links 3 */}
            <div className="footer-group">
              <h4 className="footer-group-title">
                开发者与社区
              </h4>
              <ul className="footer-links">
                <li><a href="#sdk" className="footer-link">开发者 harness SDK</a></li>
                <li><a href="#developers" className="footer-link">从源码运行</a></li>
                <li><a href="#download" className="footer-link">客户端安装包</a></li>
                <li><a href={HERO_DATA.githubUrl} target="_blank" rel="noopener noreferrer" className="footer-link">GitHub 仓库</a></li>
                <li><a href={HERO_DATA.issuesUrl} target="_blank" rel="noopener noreferrer" className="footer-link">问题与反馈</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-copy">
              <span className="footer-copy-full">© {new Date().getFullYear()} OpenWorker Contributors. 基于 MIT 协议开源。</span>
              <span className="footer-copy-short">© {new Date().getFullYear()} OpenWorker · MIT</span>
            </div>
            <div style={{ fontFamily: "var(--font-mono)", color: "var(--amber)" }} className="footer-powered">
              ⚡ Powered by React 19 & Bun
            </div>
            <div className="footer-social">
              <a
                href={HERO_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub 仓库"
                title="GitHub 仓库"
              >
                <GithubIcon size={16} />
              </a>
              <a
                href={HERO_DATA.issuesUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="问题与反馈"
                title="问题与反馈"
              >
                <MessageSquare size={16} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
