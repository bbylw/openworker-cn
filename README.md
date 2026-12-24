# OpenWorker

**日常工作用的桌面应用**，以及**把智能体能力带进你自己产品的 OpenWorker harness SDK**。

**[openworker.com](https://openworker.com)** · [桌面应用](#使用-openworker-桌面应用) · [harness SDK](#用-openworker-harness-sdk-构建智能体应用) · [问题反馈](https://github.com/andrewyng/openworker/issues)

<a href="https://trendshift.io/repositories/91434?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-91434" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/91434/daily" alt="andrewyng%2Fopenworker | Trendshift" width="250" height="55"/></a>

用 **OpenWorker 桌面应用**做调研、写作、代码审查，以及在你已有的工具之间把事情做完；也可以用 **OpenWorker harness SDK** 构建自己的桌面应用与 Web 应用。

模型随你选，云端的或本地的都行。为 Agent 设定权限，决定哪些动作需要你批准。

> 这份 README 主要讲 **OpenWorker 桌面应用**。SDK 的安装、示例与架构说明，请看 [**OpenWorker harness SDK README**](harness/README.md)。

## WorkerBots 终端团队

用 `owteams` 拉起一支项目团队，或用 `owteams solo` 直接和单个 Agent 对话。相关命令见 [WorkerBots 安装与命令说明](workerbots/README.md)。

## 使用 OpenWorker 桌面应用

一位替你处理日常工作的 AI 同事。从一个需求出发，拿到一份准备好的简报、一个整理好的文件夹，或一个已审查的拉取请求。

它运行在你的机器上：带上你自己的模型 Key，或用 Ollama 在本地跑；由你决定它能访问哪些集成。命令可以放在 [NVIDIA OpenShell](docs/openshell.md) 沙箱里执行。审批与安全控制见[内建治理](#内建治理)。

[![OpenWorker 桌面应用是如何工作的](https://raw.githubusercontent.com/andrewyng/openworker/main/docs/assets/how-it-works.png)](https://openworker.com)

<a id="download"></a>

[macOS（Apple 芯片）](https://download.openworker.com/mac)
<sub>macOS 12+ · 已签名并公证 · 自动更新</sub>

[Windows 10/11（x64）](https://download.openworker.com/windows)
<sub>安装包尚未代码签名，因此 SmartScreen 会发出警告；签名工作正在进行中</sub>

打开应用，添加一个模型 Key（或指向 Ollama），然后提出一个真实的需求。

桌面应用处于公开测试阶段，支持自动更新。打磨过程中欢迎提交[问题](https://github.com/andrewyng/openworker/issues)。

<a id="build-with-the-openworker-harness-sdk"></a>

## 用 OpenWorker harness SDK 构建智能体应用

把智能体能力带进你自己的桌面应用、Web 应用或本地工具。产品体验由你来做，OpenWorker 负责智能体循环、工具调用、审批、流式输出与持久会话。

用来自 npm 的 TypeScript SDK，或把 Rust 引擎嵌入你的应用。先跑通一个 Agent，随着应用成长，再逐步加入子智能体、团队、OpenShell 沙箱与可观测性。

```sh
npm install @openworkerai/harness-sdk
```

[**了解 OpenWorker harness SDK**](harness/README.md) ·
[桌面应用指南](docs/harness/guides/desktop.md) ·
[Web 应用指南](docs/harness/guides/server.md) ·
[配合你的编码 Agent 使用](skills/README.md)

README 余下的部分聚焦 OpenWorker 桌面应用。SDK 相关文档请继续阅读 [OpenWorker harness SDK README](harness/README.md)。

<a id="use-cases"></a>

## 用桌面应用能做什么

| 你的工作 | OpenWorker 怎么帮上忙 |
|---|---|
| **调研与创作** | 把笔记、文件与调研材料整理成简报、文档、表格与报告。 |
| **审查安全风险** | 扫描代码与依赖、检查云上配置、排查事件。提出的代码修复会重新扫描并审查后才批准。 |
| **跨工具协同** | 把 GitHub、Slack、邮件、日历等已连接的应用串起来，也可以通过 MCP 扩展工具。 |
| **从 Slack 派活** | 在频道里 @OpenWorker，任务在你的桌面执行，回复回到线程。 |
| **自动化重复工作** | 安排晨间简报、周报与其它周期性任务，并保留完整记录以便复盘。 |
| **选择你的模型** | 接入云端提供商，或通过 Ollama 及其它兼容服务使用本地模型。 |
| **控制 Agent 的动作** | 审阅审批请求、查看已记录的动作，并用 OpenShell 或平台沙箱隔离受支持的命令。 |

专家型 Agent 自带面向特定岗位的工具与指令，其中安全方向的 Agent 会最先发布。

<a id="how-it-works"></a>

## 试试第一个任务

从一文件夹的会议记录开始，这个例子不需要连接任何应用。

1. **选一个模型。** 打开 **设置 · 模型与密钥**，接入一个提供商或本地模型。
2. **选一个工作目录。** 让会话访问一个放着几份文本或 Markdown 笔记的文件夹。
3. **要一份简报。** 粘贴下面的请求，观察工具活动，并在继续之前审阅所有审批请求。

> 读一下这个文件夹里的会议记录，整理成一页简报，包含关键决策、待解决问题与下一步计划，保存为 `brief.md`。原始笔记保持不动，写简报前先问我。

![示例工作流：审阅写入请求之后，会议记录变成一份简报](docs/assets/first-task.svg)

打开工作目录里的 `brief.md` 查看结果。在同一个会话里继续：“把下一步计划写得更具体一些，没有负责人的地方标出来。”

## 内建治理

桌面应用把审批、工具活动记录与可选沙箱结合起来。你可以审阅将要执行的动作，并决定给 Agent 多少自主权。

<details>
<summary>审批、审计轨迹与沙箱如何协同</summary>

治理是架构，不是插件：Agent 没法给自己发新权限，任何提示词也绕不过审批闸门。四层机制，全部在这个仓库里：

1. **硬性底线。** 一组危险且不可逆的操作永远只由人执行。任何模式，包括全自动批准，都不能降低这条底线，它们总会升级到你这里。
2. **逐级获得的自主权。** 操作默认需要审批；一次批准可以升级为常设规则，再升级为配置白名单，每一步都显式可见、可撤销。自动批准模式下，由审查模型放行常规操作，遇到不确定的情况交回给你；连续拒绝会触发熔断，暂停审查模型并把控制权交还给你。审查模型的判断只是判断，真正兜底的是硬性底线与审计轨迹。
3. **能回答“谁做的、为什么”的审计轨迹。** 每次工具调用都会记录审批来源（自动批准、用户批准或拒绝），并附上审查模型的判断理由，随对话一起持久保存。
4. **为执行准备沙箱。** 会话中的命令与文件工具可以运行在 [NVIDIA OpenShell](https://github.com/NVIDIA/OpenShell) 沙箱里：每个 Agent 一个 Linux 容器，只挂载该会话的文件夹，别的一概没有——没有 Key、没有其它文件，网络只允许白名单主机。智能体循环、模型 Key 与连接器留在墙外，因此即使提示注入抵达了命令行，落到的也是一个几乎什么都不装的盒子。macOS 上可用系统内置沙箱，无需额外安装；Windows 上可用一个看不到你用户目录的隐藏本地账户。详见 [docs/openshell.md](docs/openshell.md)、[docs/macos-sandbox.md](docs/macos-sandbox.md) 与 [docs/windows-sandbox.md](docs/windows-sandbox.md)。

无人值守运行不会自我批准：它们的请求会暂存在收件箱里，直到有人回答。发现漏洞请参考 [SECURITY.md](SECURITY.md)。

</details>

## 自带模型

接入 OpenAI、Anthropic、Google Gemini、OpenRouter 等提供商，或通过 Ollama、LM Studio、llama.cpp、vLLM 使用本地模型。在 **设置 · 模型与密钥** 中选择与切换模型。

提供商选项、账号连接与自定义端点见[桌面应用模型设置](docs/desktop-models.md)；SDK 开发者可参考独立的[模型与凭据指南](docs/harness/guides/providers.md)。

<a id="privacy"></a>

## 桌面应用的隐私

OpenWorker 桌面应用优先本地（local-first）。一切都存在你的机器上：智能体循环、你的对话、连接器令牌与模型 Key，全部放在应用的本地密钥库中。唯一的云端部分是用于为连接器代转 OAuth 握手的一个小型服务。你始终可以不登录直接使用应用，通过手动创建的凭据或 API Key 使用连接器。

## 文档

| 从这里开始 | 你会看到 |
|---|---|
| [桌面应用模型设置](docs/desktop-models.md) | 云端提供商、OpenRouter 账号与自定义端点。 |
| [本地模型](docs/local-servers.md) | 接入跑在你自己硬件上的模型。 |
| [审批与安全](#内建治理) | 桌面应用如何处理权限并记录动作。 |
| [NVIDIA OpenShell](docs/openshell.md) | 为桌面应用配置沙箱化的命令与文件执行。 |
| [OpenWorker harness SDK](harness/README.md) | SDK 安装、架构与示例。 |
| [构建桌面应用](docs/harness/guides/desktop.md) 与 [构建 Web 应用](docs/harness/guides/server.md) | 通过可运行的应用学习 SDK。 |
| [应用构建技能](skills/README.md) | 配合 OpenWorker、Claude Code、Codex、Cursor、GitHub Copilot、Gemini CLI、OpenCode 或 Windsurf 使用。 |
| [SDK 故障排查](docs/harness/guides/troubleshooting.md) | 诊断 SDK 的安装与运行时问题。 |

<a id="run-from-source"></a>

## 从源码运行桌面应用

<details>
<summary>开发环境与架构</summary>

桌面应用使用 Python 智能体引擎。你构建自己的应用时，OpenWorker harness SDK 提供独立的 Rust 引擎。

底层结构：

```text
┌────────────────────────────────────────────────┐
│              OpenWorker 桌面应用               │  原生外壳 + 界面
├────────────────────────────────────────────────┤
│           本地智能体服务端（Python）           │  引擎 · 工具 · 连接器 —— 基于 aisuite
├───────────────┬────────────────┬───────────────┤
│   你的文件    │   你的工具     │   你的模型    │  一切都在你的机器上，
│   与终端      │ 25+ 个连接器   │  任意提供商   │  使用你的密钥运行
└───────────────┴────────────────┴───────────────┘
```

前置条件：Python 3.10+、Node 20+，以及（用于桌面外壳）通过 [rustup](https://rustup.rs/) 安装的 Rust 工具链。

```shell
git clone https://github.com/andrewyng/openworker
cd openworker

# 1. 一次性引导 —— 在 .venv 创建 Python 虚拟环境
#    （在 Windows 上，从 Git Bash 或 WSL 运行）
bash packaging/setup_dev_env.sh

# 2. 启动本地智能体服务端
.venv/bin/python -m coworker.server.run --cwd ~/some/project --port 8765
#    （Windows：.venv\Scripts\python -m coworker.server.run ...）

# 3. 在另一个终端启动界面
cd surfaces/gui
npm install
npm run dev        # 浏览器界面运行在 Vite 开发端口
```

独立服务端会在 `<state-dir>/sidecar-8765.token` 处生成一个每次启动的令牌；Vite 启动时会读取这个仅用户可访问的文件。对于直接的 API 调用，请将该值放在 `X-OpenWorker-Token` 请求头中发送。桌面应用则使用内存中的启动令牌，从不将其写入磁盘。

若要运行完整的桌面应用而非浏览器界面，请将第 3 步替换为 `npm run tauri dev`（在 `surfaces/gui/` 目录下执行）：Tauri 外壳会启动窗口并自行监管服务端。

测试：`.venv/bin/pytest`（服务端），`surfaces/gui` 目录下的 `npm test` 与 `npm run e2e`（界面单元测试与封闭端到端测试）。桌面安装包通过 `packaging/build_dmg.sh` 与 `packaging/build_windows.ps1` 构建。

</details>

## 仓库结构

| 目录 | 内容 |
|---|---|
| `coworker/` | Python 后端 —— 智能体引擎、模型提供商、连接器、MCP 客户端、记忆、自动化 |
| `harness/` | Rust 智能体运行时、Rust 与 TypeScript SDK、服务端与 SDK 示例 |
| `surfaces/gui/` | 桌面应用 —— 监管服务端的 React 界面 + Tauri 外壳 |
| `stt/` | 用于语音输入的语音转文字侧车程序（Rust） |
| `packaging/` | 安装包构建（macOS DMG、Windows）、自动更新清单、开发引导 |
| `docs/` | 设计规范与决策日志 |
| `tests/` | 后端测试套件 |

## 基于 aisuite 构建

OpenWorker 桌面应用的引擎基于 [**aisuite**](https://github.com/andrewyng/aisuite) 构建。aisuite 是一个轻量级 Python 库，提供跨 LLM 提供商的统一聊天补全 API，以及带工具、工具集与 MCP 支持的智能体层。如果你想构建自己的智能体框架而非使用我们的，可以从那里入手；本仓库也是 aisuite 能力的一个可运行参考实例。

OpenWorker 最初是在 aisuite 仓库内部开发的，之后才迁移到如今独立的家；感谢 aisuite 的贡献者们，OpenWorker 构建在他们的成果之上。

## 贡献

欢迎提交贡献与 bug 报告：请提交[问题](https://github.com/andrewyng/openworker/issues)或拉取请求。应用会自我更新，因此修复能快速触达已安装的用户。
对于任何 PR，请附上「之前出了什么问题」以及「现在如何修复」的截图。我们很快会加入可供你贡献的功能。
请注意，我们正基于一份内部清单和目标积极开发中，因此可能无法批准那些添加了已在开发中的功能、或偏离我们愿景的 PR。

## 许可证

MIT —— 详见 [LICENSE](https://github.com/andrewyng/openworker/blob/main/LICENSE)。
