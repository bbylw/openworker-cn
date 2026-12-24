export interface NavItem {
  label: string;
  href: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  badge: string;
  summary: string;
  description: string;
  icon: string;
  details: string[];
  tags: string[];
}

export interface ModelProvider {
  id: string;
  name: string;
  category: "international" | "domestic" | "local" | "opensource";
  iconName: string;
  popularModels: string[];
  toolCallingVerified: boolean;
  notes: string;
}

export interface WorkflowStep {
  step: number;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
  type: "input" | "decompose" | "confirm" | "deliver";
}

export interface ScenarioDemo {
  id: string;
  title: string;
  prompt: string;
  category: string;
  status: string;
  steps: {
    title: string;
    tool: string;
    detail: string;
    requiresApproval?: boolean;
    approvalDetails?: {
      action: string;
      target: string;
      payload: string;
    };
  }[];
  finalOutput: {
    filename: string;
    filetype: string;
    summary: string;
    previewLines: string[];
  };
}

export const NAV_ITEMS: NavItem[] = [
  { label: "核心特性", href: "#features" },
  { label: "工作原理", href: "#how-it-works" },
  { label: "治理与沙箱", href: "#governance" },
  { label: "模型生态", href: "#models" },
  { label: "开发者 SDK", href: "#sdk" },
  { label: "源码开发", href: "#developers" },
  { label: "下载客户端", href: "#download" },
];

export const HERO_DATA = {
  title: "能帮你完成日常工作的",
  titleHighlight: "开源 AI 同事",
  tagline:
    "OpenWorker 是一款开源 AI 同事桌面应用，交付的是**已完成的工作**而非仅仅聊天；你也可以用 OpenWorker harness SDK，把同一套智能体能力接入自己的应用。",
  betaNotice: "公开测试版开放下载：自动更新、本地优先，桌面应用与 SDK 同步迭代",
  stats: [
    { label: "支持工具连接器", value: "25+" },
    { label: "可接入模型服务", value: "20+" },
    { label: "智能体循环", value: "本地运行" },
    { label: "开源许可", value: "MIT 协议" },
  ],
  downloads: {
    mac: {
      url: "https://download.openworker.com/mac",
      version: "Apple 芯片 (macOS 12+)",
      note: "已签名并公证 · 自动更新",
      arch: "macOS (Apple Silicon)",
    },
    windows: {
      url: "https://download.openworker.com/windows",
      version: "Windows 10 / 11 (x64)",
      note: "尚未代码签名 · SmartScreen 会提示，选择“仍要运行”",
      arch: "Windows 10/11 x64",
    },
  },
  githubUrl: "https://github.com/andrewyng/openworker",
  issuesUrl: "https://github.com/andrewyng/openworker/issues",
  sdkUrl: "https://github.com/andrewyng/openworker/blob/main/harness/README.md",
  teamsUrl: "https://github.com/andrewyng/openworker/blob/main/workerbots/README.md",
};

export const CORE_FEATURES: FeatureItem[] = [
  {
    id: "deliverables",
    title: "产出真实交付物",
    badge: "真实结果",
    summary: "调研、写作、代码审查与日常事务，最后落到一份可打开的文件。",
    description:
      "从笔记、文件与调研材料出发，OpenWorker 直接把结果写成一份简报、一张表格、一份报告或一次已审查的代码改动，文件落在你的工作目录里，随时打开、编辑与分享。",
    icon: "FileCheck2",
    details: [
      "把散落的笔记与资料整理成结构化简报",
      "跨工具抓取数据并生成可直接交付的表格与报告",
      "审查代码与依赖变更，修复方案重新扫描后再交付",
    ],
    tags: ["文件落地", "数据整理", "代码审查"],
  },
  {
    id: "slack-collab",
    title: "从 Slack 中派活",
    badge: "团队协作",
    summary: "在 Slack 频道 @OpenWorker，任务在你的桌面执行，答案回到线程。",
    description:
      "在频道里 @OpenWorker 提出需求，它会在你的桌面上开启一个会话，借助你机器上的工具完成工作，再以线程回复的形式把结果带回 Slack。",
    icon: "MessageSquareCode",
    details: [
      "频道 @ 触发，任务在桌面后台异步执行",
      "使用本机工具与凭据读取上下文",
      "以线程回复方式交付结论与附件",
    ],
    tags: ["Slack", "异步执行", "线程回复"],
  },
  {
    id: "tools-mcp",
    title: "连接 25+ 工具与 MCP",
    badge: "广泛集成",
    summary: "GitHub、Slack、Jira、Notion、Linear、邮件、日历，外接 MCP 工具。",
    description:
      "内置主流研发与办公工具连接器，并完整支持 Model Context Protocol (MCP)。任何可通过 MCP 访问的工具都能接入，且支持按工具进行权限控制。",
    icon: "Boxes",
    details: [
      "覆盖 GitHub、Slack、Jira、Notion、Linear、HubSpot、Outlook、Gmail、日历等",
      "支持 Model Context Protocol (MCP) 标准扩展",
      "按工具粒度授权，随时启用或禁用某个连接器",
    ],
    tags: ["25+ 连接器", "MCP", "细粒度权限"],
  },
  {
    id: "automation",
    title: "按计划周期运行",
    badge: "无人值守",
    summary: "晨间简报、每周汇总、频道持续监控，运行结果带完整记录。",
    description:
      "把重复性的工作交给定时任务：晨间简报、周报汇总、对某个频道的持续监控。每次运行都会带着完整记录沉淀在本地应用里，随时回溯。",
    icon: "Clock8",
    details: [
      "每日晨间自动汇总 PR 与 Issue 进展",
      "每周五定时生成周报草稿",
      "持续监控指定频道并提炼需要处理的事项",
    ],
    tags: ["定时任务", "周期运行", "运行记录"],
  },
  {
    id: "human-in-loop",
    title: "行动前先询问",
    badge: "可控可审计",
    summary: "写入、发送与命令执行都要经你批准，记录审批来源。",
    description:
      "写入、发送与 shell 命令默认都需要你批准。无人值守的运行不会自我批准：请求会暂存在收件箱里，等有人来处理。每一次工具调用都会记录审批来源，随对话一起保存。",
    icon: "ShieldAlert",
    details: [
      "危险与不可逆操作永远只由人执行",
      "一次批准可以升级为常设规则，也可随时撤销",
      "工具调用记录包含自动批准、用户批准或拒绝，以及判断理由",
    ],
    tags: ["审批", "审计轨迹", "安全兜底"],
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: 1,
    title: "明确目标",
    subtitle: "用自然语言说清结果",
    description: "例如：“读一下这个文件夹里的会议记录，整理成一页简报”“理顺我的日历并起草周报”。",
    detail: "不需要复杂的提示词工程，像对同事交代工作一样说清你想要的结果。",
    type: "input",
  },
  {
    step: 2,
    title: "任务拆解",
    subtitle: "多工具协同编排",
    description: "OpenWorker 把目标拆成执行链条，在你的桌面、文件与已连接的应用之间穿梭工作。",
    detail: "引擎基于 aisuite 构建，按需调用 MCP 与原生连接器读取上下文。",
    type: "decompose",
  },
  {
    step: 3,
    title: "授权确认",
    subtitle: "关键操作由你决定",
    description: "发送消息、更改日历、运行命令或覆写文件之前，它会先向你确认，由你批准或调整。",
    detail: "你可以查看命令参数、目标地址与预览内容，再决定是否放行。",
    type: "confirm",
  },
  {
    step: 4,
    title: "成果交付",
    subtitle: "拿到的是完成的工作",
    description: "你拿到的是已经做完的交付物，而不是一份还需要你自己动手的待办清单。",
    detail: "文件直接落在本地工作目录，立即可用、可分享。",
    type: "deliver",
  },
];

export const SCENARIO_DEMOS: ScenarioDemo[] = [
  {
    id: "release-briefing",
    title: "发布进展与客户简报",
    prompt: "整理这次 v2.4 发布的进展，整合 Jira 的燃尽情况与 GitHub 已合并的 PR，生成一份客户简报并起草邮件。",
    category: "研发管理与汇报",
    status: "执行中 (2/4 步骤需确认)",
    steps: [
      {
        title: "查询 Jira v2.4 Sprint 看板",
        tool: "Jira Connector",
        detail: "已拉取 18 个完成任务、2 个正在验证任务，计算交付率 90%",
      },
      {
        title: "获取 GitHub 仓库 Release 分支提交记录",
        tool: "GitHub MCP",
        detail: "已关联 12 个 Merged PR，提取 Changelog 核心功能亮点与修复列表",
      },
      {
        title: "生成格式化 Markdown 客户简报文档",
        tool: "Local File Writer",
        detail: "已生成文件 ./reports/v2.4_Client_Briefing.md",
      },
      {
        title: "起草邮件并等待发送批准",
        tool: "Gmail Connector",
        detail: "准备发送给 release-notice@company.com",
        requiresApproval: true,
        approvalDetails: {
          action: "发送邮件 (Send Email)",
          target: "收件人: release-notice@company.com",
          payload: "主题: 【发布通知】OpenWorker v2.4 核心进展与更新简报\n附件: v2.4_Client_Briefing.pdf",
        },
      },
    ],
    finalOutput: {
      filename: "v2.4_Client_Briefing.pdf",
      filetype: "PDF Document (已排版)",
      summary: "已完成 Jira 与 GitHub 多源数据整合，生成包含燃尽图与更新要点的客户级简报文档，邮件草稿已入箱等待最终确认。",
      previewLines: [
        "# OpenWorker v2.4 客户交付简报",
        "📊 核心指标：Sprint 目标达成率 90%，共解决 18 个用户反馈事项",
        "✨ 主要新特性：本地模型服务支持 llama.cpp 与 vLLM、MCP 工具接入",
        "🛡 安全改进：工具调用记录附带审批来源，默认动作需人工确认",
        "📁 附件报告已生成至本地: /Users/admin/reports/v2.4_Client_Briefing.pdf",
      ],
    },
  },
  {
    id: "calendar-weekly",
    title: "周历整理与工作周报",
    prompt: "理顺我这周 Google 日历的会议记录与发出的重点邮件，起草本周工作周报，并将下周重叠会议标记出来。",
    category: "行政效能与日常",
    status: "准备就绪",
    steps: [
      {
        title: "扫描 Google Calendar 本周 24 场会议日程",
        tool: "Google Calendar",
        detail: "分类整理研发评审、客户沟通与内部 1on1，提取关键议题与时长统计",
      },
      {
        title: "检索已发送邮件的关键汇报与交付确认",
        tool: "Gmail Connector",
        detail: "提取 7 封对外关键答复，关联至对应项目里程碑",
      },
      {
        title: "检测下周日程冲突",
        tool: "Smart Schedule",
        detail: "发现下周二下午 14:00-15:00 存在 2 场会议时间重叠",
      },
      {
        title: "写入本地周报并保存日程建议",
        tool: "Notion / Local Markdown",
        detail: "已生成 ~/Documents/Weekly_Reports/2026-W34_Summary.md",
      },
    ],
    finalOutput: {
      filename: "2026-W34_Weekly_Summary.md",
      filetype: "Markdown / Notion Page",
      summary: "自动整合 24 场会议与重要外发邮件，完成周报初稿，并在冲突日程处给出了最优调整建议方案。",
      previewLines: [
        "## 2026 年第 34 周工作成果总结",
        "- [研发进展] 完成本地智能体服务端内存优化与令牌鉴权升级",
        "- [会议复盘] 本周合计参会 16.5 小时，重点推动 3 项企业客户接入 PoC",
        "- [日程预警] 下周二 14:00《架构评审》与《客户签约会》冲突，建议将评审延期至周三 10:00",
      ],
    },
  },
  {
    id: "slack-monitor",
    title: "Slack 突发告警排查",
    prompt: "持续监控 #dev-alerts 频道，当出现 P0/P1 异常时，自动分析日志原因并准备回复草稿。",
    category: "运维与应急协同",
    status: "自动化运行中",
    steps: [
      {
        title: "实时监听 Slack #dev-alerts 频道消息",
        tool: "Slack Streaming",
        detail: "收到告警：[P0] 支付网关响应延迟突增 (5400ms)",
      },
      {
        title: "通过沙箱终端读取 Prometheus 与应用日志",
        tool: "OpenShell / Bash",
        detail: "执行 kubectl logs 获取最近 500 行日志，发现连接池耗尽异常",
      },
      {
        title: "生成故障排查结论与修复建议",
        tool: "Claude / aisuite",
        detail: "定位为连接池泄漏，给出临时扩容命令与修复 PR 指引",
      },
      {
        title: "在 Slack 告警线程准备回复",
        tool: "Slack Thread Reply",
        detail: "准备在线程发布排查诊断分析，等待管理员一键批准",
        requiresApproval: true,
        approvalDetails: {
          action: "发布 Slack 线程回复 (Post Thread Reply)",
          target: "频道: #dev-alerts (Thread ID: 1723948123.001)",
          payload: "🤖 OpenWorker 自动排查诊断结论：\n- 根本原因: Redis 连接池在并发激增时未正确释放\n- 临时缓解命令: kubectl scale deployment payment-api --replicas=8\n- 相关 Issue: #492 已创建",
        },
      },
    ],
    finalOutput: {
      filename: "Incident_P0_Payment_Report.md",
      filetype: "应急响应报告",
      summary: "从 Slack 接收告警、在沙箱内抓取日志、快速诊断定位，完成根因定位与修复命令草稿生成。",
      previewLines: [
        "### 突发事故响应纪要 (Incident Report)",
        "⏰ 告警发生时间: 2026-08-18 02:15:30",
        "🎯 故障等级: P0 (支付延迟异常)",
        "🔍 诊断结论: 线程连接池耗尽，排查用时 48 秒",
        "⚡ 建议处理方案已发布至 Slack 应急线程，待值班工程师确认执行",
      ],
    },
  },
];

export const MODEL_PROVIDERS: ModelProvider[] = [
  {
    id: "openai",
    name: "OpenAI",
    category: "international",
    iconName: "Sparkles",
    popularModels: ["GPT 系列", "o 系列推理模型", "Responses API"],
    toolCallingVerified: true,
    notes: "原生支持工具调用与结构化输出，可直接粘贴 Key 接入。",
  },
  {
    id: "anthropic",
    name: "Anthropic Claude",
    category: "international",
    iconName: "Cpu",
    popularModels: ["Claude Opus", "Claude Sonnet", "Claude Haiku"],
    toolCallingVerified: true,
    notes: "长文本理解与复杂指令遵循表现稳定，适合多工具编排。",
  },
  {
    id: "gemini",
    name: "Google Gemini",
    category: "international",
    iconName: "Globe",
    popularModels: ["Gemini Pro", "Gemini Flash"],
    toolCallingVerified: true,
    notes: "超长上下文与多模态输入，响应速度快。",
  },
  {
    id: "grok",
    name: "xAI Grok",
    category: "international",
    iconName: "Terminal",
    popularModels: ["Grok 系列"],
    toolCallingVerified: true,
    notes: "推理与实时信息处理能力突出，按量计费。",
  },
  {
    id: "mistral",
    name: "Mistral",
    category: "international",
    iconName: "Flame",
    popularModels: ["Mistral Large", "Codestral"],
    toolCallingVerified: true,
    notes: "欧洲区服务商，代码与多语能力均衡。",
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    category: "domestic",
    iconName: "BrainCircuit",
    popularModels: ["DeepSeek-V 系列", "DeepSeek-R 系列"],
    toolCallingVerified: true,
    notes: "性价比高，工具调用链路稳定。",
  },
  {
    id: "kimi",
    name: "Kimi (Moonshot)",
    category: "domestic",
    iconName: "Compass",
    popularModels: ["Moonshot 系列"],
    toolCallingVerified: true,
    notes: "长文档阅读与语义解析见长。",
  },
  {
    id: "qwen",
    name: "Qwen",
    category: "domestic",
    iconName: "Zap",
    popularModels: ["Qwen-Max", "Qwen-Plus", "Qwen-Coder"],
    toolCallingVerified: true,
    notes: "云端 API 与开源权重双路径，工具调用适配良好。",
  },
  {
    id: "glm",
    name: "GLM (Z.ai)",
    category: "domestic",
    iconName: "Layers",
    popularModels: ["GLM-4 系列", "GLM-4-Flash"],
    toolCallingVerified: true,
    notes: "兼容 OpenAI 协议，接入简单。",
  },
  {
    id: "minimax",
    name: "MiniMax",
    category: "domestic",
    iconName: "Flame",
    popularModels: ["MiniMax 系列"],
    toolCallingVerified: true,
    notes: "高并发响应与长上下文处理。",
  },
  {
    id: "openrouter",
    name: "OpenRouter",
    category: "opensource",
    iconName: "Server",
    popularModels: ["聚合多家前沿模型", "订阅账号直连"],
    toolCallingVerified: true,
    notes: "粘贴 Key 或登录订阅账号两种方式，签发的 Key 只留在这台机器上。",
  },
  {
    id: "huggingface",
    name: "Hugging Face",
    category: "opensource",
    iconName: "Server",
    popularModels: ["Inference Providers", "开源权重模型"],
    toolCallingVerified: true,
    notes: "直接调用托管在 Hugging Face 上的开源权重模型。",
  },
  {
    id: "opensource",
    name: "Together / Fireworks / Cerebras / SiliconFlow",
    category: "opensource",
    iconName: "Server",
    popularModels: ["Llama", "Qwen", "Mistral 开源权重"],
    toolCallingVerified: true,
    notes: "按量使用开源权重模型，无厂商生态绑定。",
  },
  {
    id: "ollama",
    name: "Ollama",
    category: "local",
    iconName: "HardDrive",
    popularModels: ["本地 GGUF 模型", "完全离线"],
    toolCallingVerified: true,
    notes: "在本机运行，无需联网；聊天模板支持工具调用的模型才能承担智能体任务。",
  },
  {
    id: "lmstudio",
    name: "LM Studio",
    category: "local",
    iconName: "HardDrive",
    popularModels: ["OpenAI 兼容服务", "本机或局域网"],
    toolCallingVerified: true,
    notes: "填好服务地址即可接入，模型列表由服务端提供。",
  },
  {
    id: "llamacpp",
    name: "llama.cpp / vLLM",
    category: "local",
    iconName: "HardDrive",
    popularModels: ["llama-server", "高吞吐推理"],
    toolCallingVerified: true,
    notes: "自建推理服务，支持量化 GGUF 与批量并发场景。",
  },
  {
    id: "localothers",
    name: "Jan / Docker / mlx-lm",
    category: "local",
    iconName: "HardDrive",
    popularModels: ["自有硬件", "团队内共享"],
    toolCallingVerified: true,
    notes: "同属“你的硬件”分组，填地址即可作为独立提供商接入。",
  },
];

export const GOVERNANCE_TIERS = [
  {
    num: "01",
    title: "硬性底线",
    desc: "一组危险且不可逆的操作永远只由人执行。任何模式，包括全自动批准，都不能降低这条底线，它们总会升级到你这里。",
    icon: "ShieldAlert",
  },
  {
    num: "02",
    title: "逐级获得的自主权",
    desc: "操作默认需要审批；一次批准可以升级为常设规则，再升级为配置白名单，每一步都可见、可撤销。自动批准模式下由审查模型放行常规操作，遇到不确定的情况交回给你；连续拒绝会触发熔断，暂停审查模型并把控制权交还给你。",
    icon: "Layers",
  },
  {
    num: "03",
    title: "回答「谁做的、为什么」",
    desc: "每次工具调用都会记录审批来源：自动批准、用户批准或拒绝，并附上审查模型的判断理由，随对话一起持久保存。",
    icon: "ScrollText",
  },
  {
    num: "04",
    title: "为执行准备沙箱",
    desc: "会话中的命令与文件工具可以运行在 NVIDIA OpenShell 沙箱里：每个 Agent 一个 Linux 容器，只挂载该会话的目录，只允许访问白名单网络主机。",
    icon: "Box",
  },
];

export const SANDBOX_NOTE = {
  title: "沙箱之外，才是你的机器",
  desc: "智能体循环、模型 Key 与连接器留在沙箱之外，即使提示注入抵达了命令行，落到的也是一个几乎什么都不装的盒子。macOS 上可用系统内置沙箱，无需额外安装；Windows 上可用一个看不到你用户目录的隐藏本地账户。",
  platforms: [
    { name: "NVIDIA OpenShell", desc: "每个 Agent 一个 Linux 容器" },
    { name: "macOS 系统沙箱", desc: "开箱即用，无需安装" },
    { name: "Windows 隐藏账户", desc: "无法读取你的用户目录" },
  ],
};

export const SDK_DATA = {
  eyebrow: "开发者能力",
  headline: "用 harness SDK 构建你自己的智能体应用",
  subline:
    "把智能体能力接入自己的桌面应用、Web 应用或本地工具：产品体验由你定义，OpenWorker 负责智能体循环、工具调用、审批、流式输出与持久会话。",
  install: "npm install @openworkerai/harness-sdk",
  version: "0.1.0-beta.10",
  points: [
    { title: "两种语言，一个引擎", desc: "TypeScript SDK 以子进程托管 Rust 引擎，Rust SDK 可以把引擎直接嵌入进程。" },
    { title: "从一个 Agent 起步", desc: "先跑通单个 Agent，再按需加入子智能体、团队、OpenShell 沙箱与可观测性。" },
    { title: "模型与工具由你决定", desc: "云模型或本地模型自行选择，工具可以是应用自有的，也可以隔离在沙箱里执行。" },
    { title: "执行边界清晰", desc: "OpenShell 隔离配置好的 shell 与文件执行；应用回调仍以你的应用权限运行。" },
  ],
  snippet: [
    "import { Harness } from '@openworkerai/harness-sdk';",
    "",
    "const harness = await Harness.start({",
    "  stateDir: resolve('.openworker-state'),",
    "  sandbox: 'off',",
    "});",
    "",
    "await harness.setModelProvider({",
    "  name: 'OpenAI',",
    "  api: 'responses',",
    "});",
  ],
  docsUrl: "https://github.com/andrewyng/openworker/blob/main/harness/README.md",
  docsLabel: "查看 harness SDK 文档",
  teams: {
    name: "WorkerBots 智能体团队",
    version: "0.1.0-beta.11",
    desc: "在终端里带一支编码团队：把想做的事告诉 Lead，它就拆成工单、并行派给多个 Agent，并把改动汇总到本地 Git 分支。打开工作台就能看到每个工单由谁在做、哪些等待评审、哪里需要你决策。",
    install: "npm install -g @openworkerai/agent-teams-cli@beta",
    commands: [
      { cmd: "owteams", desc: "启动 Lead 与工作台" },
      { cmd: "owteams solo", desc: "单 Agent 直接对话" },
      { cmd: "owteams serve", desc: "远端托管，用浏览器看看板" },
    ],
    docsUrl: "https://github.com/andrewyng/openworker/blob/main/workerbots/README.md",
    docsLabel: "查看 WorkerBots 文档",
  },
};

export const PRIVACY_HIGHLIGHTS = [
  {
    title: "Local-First 架构设计",
    desc: "智能体循环、对话历史与配置策略都保存在本地，不上传到中心化服务器。",
    icon: "ShieldCheck",
  },
  {
    title: "本地密钥库存储",
    desc: "模型 Key 与连接器令牌存放在操作系统的安全密钥库里，不离开这台机器。",
    icon: "KeyRound",
  },
  {
    title: "零强制云端账号依赖",
    desc: "你可以完全不注册云端账号直接使用，通过手动配置凭据或指向本机模型服务。",
    icon: "UserX",
  },
  {
    title: "极小化的 OAuth 握手服务",
    desc: "唯一涉及外部网络的只有为连接器代转 OAuth 握手的小型服务，也可以用纯手动凭据替代。",
    icon: "Lock",
  },
];

export const DEV_GUIDE = {
  requirements: [
    { name: "Python", version: "3.10+" },
    { name: "Node.js", version: "20+" },
    { name: "Rust 工具链", version: "通过 rustup 安装（用于 Tauri 桌面外壳）" },
  ],
  commands: {
    clone: "git clone https://github.com/andrewyng/openworker\ncd openworker",
    setupDev: {
      mac: "bash packaging/setup_dev_env.sh",
      windows: "bash packaging/setup_dev_env.sh  # 推荐在 Git Bash / WSL 中运行",
    },
    runServer: {
      mac: ".venv/bin/python -m coworker.server.run --cwd ~/some/project --port 8765",
      windows: ".venv\\Scripts\\python -m coworker.server.run --cwd C:\\some\\project --port 8765",
    },
    runGui: {
      browser: "cd surfaces/gui\nnpm install\nnpm run dev        # 浏览器界面，连接本地服务端",
      tauri: "cd surfaces/gui\nnpm run tauri dev # 完整 Tauri 桌面窗口，自带服务端监管",
    },
    tests: {
      server: ".venv/bin/pytest",
      gui: "cd surfaces/gui && npm test && npm run e2e",
    },
    sdk: "npm install @openworkerai/harness-sdk",
  },
  repoStructure: [
    {
      dir: "coworker/",
      desc: "Python 后端 —— 智能体引擎、模型服务商适配、25+ 连接器、MCP 客户端、长期记忆与定时自动化",
    },
    {
      dir: "harness/",
      desc: "Rust 智能体运行时、Rust 与 TypeScript SDK，以及服务端与 SDK 示例",
    },
    {
      dir: "surfaces/gui/",
      desc: "桌面客户端 —— 负责监管服务端的 React 界面 + Tauri 原生外壳",
    },
    {
      dir: "stt/",
      desc: "语音输入侧车程序 (Rust) —— 低延迟语音转文字",
    },
    {
      dir: "packaging/",
      desc: "跨平台安装包构建脚本 (macOS DMG、Windows 安装包)、自动更新清单与开发环境引导",
    },
    {
      dir: "docs/",
      desc: "设计规范、架构决策记录与模型、沙箱相关文档",
    },
    {
      dir: "tests/",
      desc: "后端测试套件与端到端验证",
    },
  ],
};

export const FAQS = [
  {
    q: "OpenWorker 与传统的 AI 对话助手（如 ChatGPT、Claude Web）有什么本质区别？",
    a: "传统对话工具停留在浏览器窗口里，只能给出文字建议，之后仍需要你自己复制、排版、查工具、写命令。OpenWorker 驻留在你的桌面，连接你机器上的文件、终端与 25+ 工具，交付的是已经落实的文件：一份排好版的简报、一条已更新的日历、一个排查完毕的 Slack 线程回复。",
  },
  {
    q: "它会未经我同意在电脑上执行危险命令或发消息吗？",
    a: "危险与不可逆的操作有一组硬性底线，永远只由人执行，任何模式都无法降低。其余操作默认需要审批，一次批准可以升级为常设规则或白名单，也可以随时撤销；无人值守的运行不会自我批准，请求会暂存在收件箱等你处理。受支持的命令还可以运行在 NVIDIA OpenShell 沙箱里，只挂载该会话的目录。",
  },
  {
    q: "完全没有网络连接时，我可以使用它吗？",
    a: "可以。把 OpenWorker 指向本机运行的 Ollama、llama.cpp、LM Studio 或 vLLM，模型推理、文件读取与命令执行都在本机完成，数据不出机器。",
  },
  {
    q: "harness SDK 和桌面应用是什么关系？",
    a: "桌面应用使用独立的 Python 引擎；harness SDK 提供同一个 Rust 智能体运行时，供你构建自己的应用。TypeScript SDK 以子进程方式托管引擎，Rust SDK 可以嵌入进程，两者共享同一套工具、审批与会话能力。",
  },
  {
    q: "WorkerBots 是什么？",
    a: "它是 OpenWorker 的智能体团队命令行工具：把需求交给 Lead，它拆分工单、并行派发给多个编码 Agent，并把改动汇总到本地 Git 分支，工作台会显示每个工单的进度与需要你决策的地方。",
  },
  {
    q: "什么是 aisuite？OpenWorker 和 aisuite 是什么关系？",
    a: "aisuite 是由 Andrew Ng 团队开源的轻量级 Python 智能体框架，提供跨 LLM 的统一补全接口与带工具、工具集、MCP 支持的智能体层。OpenWorker 最初在 aisuite 仓库内孵化，现在独立发展，桌面应用的引擎构建在 aisuite 之上。",
  },
];
