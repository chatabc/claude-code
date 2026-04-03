# Claude Code 源码泄露：全阶段学习路径与知识图谱

> 基于 2026 年 3 月 31 日 Claude Code v2.1.88 源码泄露事件（~1,906 个文件 / 512,000+ 行 TypeScript），整合社区深度分析，构建从入门到精通的系统化学习路径。

---

## 目录

- [学习路径总览](#学习路径总览)
- [第一阶段：背景认知（1-2 天）](#第一阶段背景认知1-2-天)
- [第二阶段：技术栈基础（1-2 周）](#第二阶段技术栈基础1-2-周)
- [第三阶段：核心架构精读（2-3 周）](#第三阶段核心架构精读2-3-周)
- [第四阶段：AI Agent 工程化实战（3-4 周）](#第四阶段ai-agent-工程化实战3-4-周)
- [第五阶段：安全与发布工程（1 周）](#第五阶段安全与发布工程1-周)
- [第六阶段：前沿探索与独立实践（持续）](#第六阶段前沿探索与独立实践持续)
- [社区精华资源索引](#社区精华资源索引)
- [关键概念速查表](#关键概念速查表)

---

## 学习路径总览

```
┌─────────────────────────────────────────────────────────────────┐
│                     学习路径全景图                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  第一阶段          第二阶段           第三阶段                    │
│  背景认知 ──────▶ 技术栈基础 ──────▶ 核心架构精读                │
│  (1-2天)          (1-2周)            (2-3周)                     │
│                                                                 │
│       │                │                  │                      │
│       ▼                ▼                  ▼                      │
│  事件始末          Bun/TS/React      五层架构                    │
│  泄露规模          Ink/Zod/Commander  Agent 循环                 │
│  行业影响          MCP/ripgrep       工具系统                    │
│                                                                 │
│  ─────────────────────────────────────────────────────────────  │
│                                                                 │
│  第四阶段          第五阶段           第六阶段                    │
│  Agent工程化 ───▶ 安全与发布 ──────▶ 前沿探索                   │
│  (3-4周)          (1周)              (持续)                      │
│                                                                 │
│       │                │                  │                      │
│       ▼                ▼                  ▼                      │
│  多智能体编排      Source Map 防护    Harness Engineering        │
│  记忆系统          权限纵深防御       开源替代品研究              │
│  技能系统          CI/CD 安全检查     独立项目实战                │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 第一阶段：背景认知（1-2 天）

> **目标**：完整理解事件始末、泄露规模与行业影响，建立全局认知。

### 1.1 事件时间线

| 时间 | 事件 |
|------|------|
| 2025-02-24 | 第一次泄露：Claude Code v0.2.8，inline-source-map 暴露源码 |
| 2025-02-25 | Anthropic 紧急删除旧包，v0.2.9 修正 |
| 2026-03-26 | CMS 配置失误泄露未发布 Mythos 模型草稿 |
| 2026-03-31 | 第二次泄露：v2.1.88 的 cli.js.map（59.8MB）暴露完整源码 |
| 2026-03-31 | 安全研究员 Chaofan Shou 在 X 平台公开，帖子获 310 万+ 浏览 |
| 2026-03-31 | 代码归档至 GitHub，数小时内 Fork 41,500+ 次 |
| 2026-04-01 | 韩国开发者 Sigrid Jin 用 AI 净室重写 Python 版 claw-code，2 小时 50,000 Star |

### 1.2 泄露规模

| 指标 | 数值 |
|------|------|
| 文件总数 | ~1,906 个 TypeScript 文件 |
| 代码行数 | 512,000+ 行 |
| 入口文件 main.tsx | 785KB |
| 核心引擎 QueryEngine.ts | ~46,000 行 |
| 工具系统 | ~29,000 行 |
| 功能标志 | 44 个 |
| 未发布特性 | 20+ 个 |
| Slash 命令 | 87 个（26 个未公开） |

### 1.3 泄露了什么 vs 没泄露什么

**已泄露**：
- Claude Code CLI 完整客户端实现
- Agent 运行时与 QueryEngine 引擎
- 40+ 工具模块、87 个 Slash 命令
- 多智能体编排、权限系统、记忆系统
- 完整系统提示词、风控规则、封号机制
- 44 个功能标志（完整产品路线图）

**未泄露**：
- Claude 大模型权重
- 训练数据集
- 云端推理逻辑与服务端密钥

### 1.4 学习要点

- [ ] 理解 Source Map 的工作原理：`.map` 文件的 `sourcesContent` 字段直接包含完整源码
- [ ] 理解 npm 包分发机制：`npm pack` → 解压即可检查包内容
- [ ] 思考"闭源 vs 开源"悖论：npm 天然透明，混淆 JS 可被 LLM 逆向

---

## 第二阶段：技术栈基础（1-2 周）

> **目标**：掌握 Claude Code 使用的核心技术栈，为深入架构分析打好基础。

### 2.1 核心技术栈一览

| 层级 | 技术 | 为什么选它 | 学习优先级 |
|------|------|-----------|-----------|
| 运行时 | **Bun** | 比 Node.js 更快启动，原生支持 TypeScript，死代码消除 | ★★★★★ |
| 语言 | **TypeScript（严格模式）** | 大型项目类型安全保障 | ★★★★★ |
| 终端 UI | **React + Ink** | 组件化构建终端界面，复用 React 生态 | ★★★★☆ |
| CLI 解析 | Commander.js | 成熟命令行参数解析 | ★★★☆☆ |
| Schema 校验 | **Zod v4** | 运行时类型安全的数据校验 | ★★★★☆ |
| 代码搜索 | ripgrep | 极速文件内容搜索 | ★★★☆☆ |
| 遥测 | OpenTelemetry + gRPC | 企业级可观测性 | ★★★☆☆ |
| 特性开关 | GrowthBook | 功能灰度发布 | ★★★☆☆ |
| 认证 | OAuth 2.0 / JWT / macOS Keychain | 多层次身份验证 | ★★★☆☆ |

### 2.2 必学技术清单

#### A. Bun 运行时（优先级：最高）

Claude Code 选择 Bun 而非 Node.js 的原因：
- **启动速度**：Bun 的冷启动比 Node.js 快 3-4 倍
- **原生 TypeScript**：无需 tsc 编译步骤
- **内置打包器**：默认生成 Source Map（也是本次泄露的根因）
- **死代码消除**：通过常量折叠实现编译时特性开关

**学习路径**：
1. [Bun 官方文档](https://bun.sh/) — 快速入门
2. 理解 Bun 的打包机制与 Source Map 生成
3. 实践：用 Bun 构建一个简单 CLI 工具

#### B. React + Ink 终端 UI（优先级：高）

> 💡 **华点**：Claude Code 用 React 组件化思维构建终端界面，这意味着 CLI 工具可以有和 Web 应用一样复杂的交互体验。

**学习路径**：
1. [Ink 官方文档](https://github.com/vadimdemedes/ink) — React for CLI
2. 理解 Ink 的渲染机制：Flexbox 布局 → 终端输出
3. 实践：用 Ink 构建一个带进度条、输入框的终端应用

#### C. Zod v4 Schema 校验（优先级：高）

Claude Code 用 Zod 定义每个工具的输入/输出 Schema，实现运行时类型安全。

**学习路径**：
1. [Zod 官方文档](https://zod.dev/) — TypeScript-first Schema 验证
2. 理解 Zod 在 Agent 工具系统中的角色：输入校验 → 权限判断 → 安全边界
3. 实践：为自定义工具定义 Zod Schema

#### D. MCP 协议（优先级：中高）

> 💡 **华点**：MCP（Model Context Protocol）是 Claude Code 连接外部工具和服务的关键协议。泄露代码展示了完整的 MCP 信任边界实现。

**学习路径**：
1. [Anthropic MCP 规范](https://modelcontextprotocol.io/)
2. 理解 MCP 的安全模型：工具权限、信任边界
3. 实践：实现一个简单的 MCP Server

### 2.3 学习检查清单

- [ ] 能用 Bun 从零搭建一个 TypeScript CLI 项目
- [ ] 理解 Source Map 的生成原理和安全隐患
- [ ] 能用 Ink 构建组件化终端界面
- [ ] 能用 Zod 定义复杂的数据校验 Schema
- [ ] 理解 MCP 协议的基本概念和安全模型

---

## 第三阶段：核心架构精读（2-3 周）

> **目标**：深入理解 Claude Code 的五层架构、Agent 循环、工具系统和权限模型。

### 3.1 五层架构全景

```
┌─────────────────────────────────────────────────────────┐
│  入口层 (Entrypoints)                                    │
│  CLI / 桌面端 / 网页 / IDE 插件 / SDK                    │
│  → 统一路由，标准化碎片化输入                              │
├─────────────────────────────────────────────────────────┤
│  运行层 (Runtime)                                        │
│  REPL 循环 / 状态机 / Hook 系统                          │
│  → TAOR 循环: Think → Act → Observe → Repeat             │
├─────────────────────────────────────────────────────────┤
│  引擎层 (Engine) ★核心★                                  │
│  QueryEngine 单例 / 动态提示词拼装 / 上下文压缩            │
│  / Plan Mode / Coordinator Mode / Watchdog               │
├─────────────────────────────────────────────────────────┤
│  工具与能力层 (Tools & Caps)                              │
│  40+ 原子操作工具 / 技能系统 / 子 Agent 生成              │
│  → Agent 与现实世界交互的唯一接口                          │
├─────────────────────────────────────────────────────────┤
│  基础设施层 (Infrastructure)                              │
│  认证 / 文件存储 / 缓存(14个断点) / 遥测 / 远程控制       │
│  → 提示缓存用粘性锁存器管理，每次失效都花真金白银          │
└─────────────────────────────────────────────────────────┘
```

### 3.2 Agent 核心循环（6 阶段状态机）

> 💡 **华点**：Claude Code 没有用递归调用，而是设计了 `while(true) + 显式状态机`，彻底避免长对话中的 JavaScript 栈溢出。这是支持超长复杂任务的关键设计。

```
Phase 1: 上下文准备
  └─ snip → microcompact → collapse → autocompact
  └─ 四阶段自动压缩对话历史

Phase 2: API 调用
  └─ 带流式响应 + 自动重试

Phase 3: 流式响应处理
  └─ 实时解析文本与工具调用块
  └─ 边生成边执行，降低用户等待

Phase 4: 工具执行
  └─ 并发/互斥两种模式
  └─ 每次执行前完成权限检查

Phase 5: 停止钩子处理
  └─ 保存文件自动格式化
  └─ 提交前自动 lint
  └─ 结果自动校验

Phase 6: 继续决策
  └─ 继续循环 / 结束任务 / 降级兜底
```

### 3.3 工具系统（40+ 工具模块）

> 💡 **华点**：每个工具都是独立模块，拥有自己的输入 Schema、权限模型和执行逻辑。工具基类定义就有 ~29,000 行 TypeScript。代码写完后，系统会 fork 一个子 Agent 专门尝试攻破它——输出的标准不是"能跑"，而是"能抗住"。

**工具分类**：

| 类别 | 工具 | 说明 |
|------|------|------|
| **基础操作** | BashTool, FileReadTool, FileWriteTool, FileEditTool | 文件与命令执行 |
| **搜索** | GlobTool, GrepTool | 基于 ripgrep 的高性能搜索 |
| **网络** | WebFetchTool, WebSearchTool, WebBrowserTool | 网页获取与浏览器操作 |
| **Agent** | AgentTool, MCPTool, LSPTool | 子智能体、MCP 协议、语言服务器 |
| **协作** | SendMessageTool, TeamCreateTool, TaskCreateTool | 智能体间通信与团队管理 |
| **特殊** | EnterPlanModeTool, EnterWorktreeTool, SleepTool, ScheduleCronTool | 规划模式、Git 隔离、定时任务 |
| **内部** | ConfigTool, TungstenTool | 仅 Anthropic 内部可用 |

### 3.4 权限系统（六层防线）

> 💡 **华点**：Claude Code 的权限系统实现了 `useCanUseTool.tsx`，每个工具调用要经过六层检查。设计哲学是"每一层独立失败"——不是有了最终确认才放行，而是任何一层发现问题就停下来。

```
第 1 关: 项目和用户配置白名单
    ↓
第 2 关: 自动模式分类器（ML 判断无人值守是否安全）
    ↓
第 3 关: 协调者门控（Coordinator 授权验证）
    ↓
第 4 关: Swarm 工作者门控（子 Agent 执行授权）
    ↓
第 5 关: Bash 安全分类器（23 条具体规则）
    ├─ Zsh 等号扩展攻击
    ├─ Unicode 零宽字符注入
    ├─ IFS 空字节注入
    └─ 路径遍历 / 反斜杠注入 / 大小写操纵
    ↓
第 6 关: 交互式用户确认
```

**四级权限模式**：
- `default`：交互式提示确认
- `auto`：ML 分类器自动批准（"YOLO 分类器"）
- `bypass`：跳过检查
- `yolo`：全部拒绝（命名够讽刺）

### 3.5 动态提示词系统

> 💡 **华点**：Claude Code 不是一个系统提示，而是**数百个提示碎片在运行时动态拼装**。根据模式、工具和上下文的不同，注入不同的提示片段。光是安全守则就有约 5,677 个 token。这是把软件工程的模块化思想搬进了提示词管理。

### 3.6 学习检查清单

- [ ] 能画出 Claude Code 的五层架构图并解释每层职责
- [ ] 理解 TAOR 循环与 6 阶段状态机的区别
- [ ] 能解释为什么用 `while(true)` 而非递归
- [ ] 理解工具系统的 Schema → 权限 → 执行三层设计
- [ ] 能描述六层权限防线的每一关做什么
- [ ] 理解动态提示词拼装 vs 静态系统提示的差异

---

## 第四阶段：AI Agent 工程化实战（3-4 周）

> **目标**：掌握 Claude Code 中最前沿的 Agent 工程化设计，包括多智能体编排、记忆系统、技能系统等。

### 4.1 多智能体编排（Coordinator Mode）

> 💡 **华点**：Claude Code 的多 Agent 编排通过 **Prompt 而非框架** 实现。社区评价："这让 LangChain 看起来像是在寻找问题的解决方案。" 每个 Worker 拥有独立的 messages 数组、独立工作目录（git worktree）、独立权限边界。

**6 种工业级协作模式**：

| 模式 | 适用场景 | 示例 |
|------|---------|------|
| **Pipeline** | 顺序依赖任务 | 设计 → 前端 → 后端 → 测试 |
| **Fan-out/Fan-in** | 并行独立任务 | 多维度代码审查 |
| **Expert Pool** | 上下文依赖的专业任务 | 动态选择领域专家 Agent |
| **Producer-Reviewer** | 生成-验证闭环 | 内容创作 + 质量审核 |
| **Supervisor** | 中心化动态调度 | 复杂项目全流程规划 |
| **Hierarchical Delegation** | 复杂任务递归拆分 | 自顶向下逐层分解 |

**四阶段工作流**：
1. **研究阶段**：多个 Worker 并行调查代码库
2. **综合阶段**：Coordinator 阅读所有发现，制定规范
3. **实施阶段**：Worker 按规范做定向修改
4. **验证阶段**：Worker 验证修改是否正确

**关键设计**：
- Worker 之间通过 XML 格式的 `<task-notification>` 消息通信
- 共享"草稿本目录"用于跨 Worker 知识共享
- 系统提示："并行是你的超能力。只要可能，就同时启动独立 Worker。"

### 4.2 记忆系统（三层架构）

> 💡 **华点**：Claude Code 的记忆系统与认知科学的记忆分类高度对应。核心思路是：**永远不要把所有东西都塞进上下文窗口，存索引，按需拉取。**

| 层级 | 类比 | 机制 | 特点 |
|------|------|------|------|
| **Semantic** | 长期语义记忆 | 只写入高信号内容，矛盾信息自动剔除，用 RAG 检索 | 不全量加载 |
| **Episodic** | 情景记忆 | 按时间索引过去的对话序列，按需检索 | 不是每次都读 |
| **Working** | 工作记忆 | 当前任务的动态上下文窗口，超出限制时用指针代替内容 | 保持轻量 |

### 4.3 "梦境系统"（Auto-Dreaming）

> 💡 **华点**：这可能是整个代码库中最浪漫的设计。系统提示写得很文学："你正在做梦。反思你的记忆，合成持久知识，清理噪声。" 一家 AI 安全公司在代码里写诗。

**触发条件（三重门）**：
1. 距上次做梦超过 24 小时
2. 自上次做梦以来至少经历 5 个会话
3. 获取整合锁（防止并发做梦）

**四阶段执行**：
1. **定向**：扫描记忆目录，阅读 MEMORY.md
2. **收集**：从日志、漂移记忆、会话记录中提取新信息
3. **整合**：写入/更新记忆文件，删除矛盾信息
4. **修剪**：保持记忆文件 ≤200 行 / ~25KB

**安全设计**：做梦的子 Agent 只有**只读权限**，不能修改任何东西。

### 4.4 Reflection 机制

> 💡 **华点**：每轮 Act 完成后，在下一轮 Think 开始前，系统会插入一个自审环节。社区测试发现，加入 Reflection 后 Agent 的任务成功率可以从 **60% 提升到 85%**。代价是多一轮模型调用的成本。

### 4.5 技能与插件系统

```
用户输入 → 意图识别 → 技能匹配 → 按需加载领域知识 → 注入上下文 → 执行
```

- 技能是纯内容包（无运行时代码），包含 `skill.yaml` + `SKILL.md`
- 支持项目本地 > 社区 > 内置的发现优先级
- 可通过 `harness install` / `harness skill create` 管理

### 4.6 KAIROS — 下一代自主 Agent

> 💡 **华点**：KAIROS 是 Anthropic 对 Claude Code 的终极规划——从"Copilot"到"Autopilot"的范式跃迁。AI 不再是工具，而是一个在后台持续工作的合作者。

- 持久后台运行，跨会话保持上下文
- 订阅 GitHub Webhook，自动监测仓库变更
- 15 秒"阻塞预算"：超过 15 秒的主动操作会被延后
- 专属工具：SendUserFile、PushNotification、SubscribePR

### 4.7 信息控制三件套

> 💡 **华点**：Anthropic 在代码层面为三个方向的信息泄露各设了一道防线。对外不露身份，对竞争对手不露推理，对非官方客户端不提供服务。

| 方向 | 机制 | 实现 |
|------|------|------|
| **防身份暴露** | Undercover Mode | 自动剥离 AI 痕迹，禁止提及内部代号 |
| **防被蒸馏** | Anti-Distillation | 注入假工具定义毒化训练数据，加密推理链摘要 |
| **防伪造客户端** | cch Attestation | Bun/Zig 层认证，JS 层无法绕过，无法关闭 |

### 4.8 学习检查清单

- [ ] 能描述 6 种多智能体协作模式及其适用场景
- [ ] 理解 git worktree 在子 Agent 隔离中的作用
- [ ] 能设计一个三层记忆系统（Semantic / Episodic / Working）
- [ ] 理解 Auto-Dreaming 的触发机制和安全设计
- [ ] 能解释 Reflection 机制如何将成功率从 60% 提升到 85%
- [ ] 理解信息控制三件套的设计逻辑

---

## 第五阶段：安全与发布工程（1 周）

> **目标**：从泄露事件中学习安全教训，掌握 npm 包发布安全最佳实践。

### 5.1 泄露暴露的三个安全漏洞

| 漏洞 | 描述 | 根因 |
|------|------|------|
| **白名单匹配过宽** | Plan 文件校验用 `startsWith` 前缀匹配，`blue-fox-evil.md` 可绕过 | 边界条件考虑不周 |
| **多级软链接穿透失败** | 只解析第一层链接，多级嵌套链接被静默覆盖 | 安全检查深度不足 |
| **WebSocket 跨运行时不一致** | Bun 和 Node.js 断线重连回放机制差异导致消息丢失 | 运行时兼容性测试缺失 |

### 5.2 发布安全五层防护

```
Layer 1: 构建配置禁用 Source Map
  └─ bunfig.toml: [build] sourcemap = "none"

Layer 2: .npmignore / files 白名单
  └─ echo "*.map" >> .npmignore
  └─ package.json "files": ["dist/cli.js", "dist/index.js"]

Layer 3: CI/CD 自动化检查
  └─ npm pack | tar -tz | grep '\.map$' → 阻断发布

Layer 4: 发布前人工审核
  └─ npm pack --dry-run

Layer 5: 发布后自动扫描
  └─ 定期检查已发布包内容
```

### 5.3 风控体系（七层渐进式管控）

> 💡 **华点**：Claude Code 的封号不是单一事件触发，而是多维度综合判定。三重身份锁定（device_id + 环境指纹 + 行为画像）让换 IP/换设备完全无效。

| 层级 | 规则 | 风险标记 |
|------|------|---------|
| L1 | 5 小时滑动窗口会话限流 | 高频使用 |
| L2 | 7 天全模型调用周限额 | 高消耗 |
| L3 | Opus/Sonnet 独立限额 | 高风险滥用 |
| L4 | 超额使用额度限制 | 异常使用 |
| L5 | 组织级支出配额 | 共享账号风险 |
| L6 | 座位层级信用限制 | 订阅滥用 |
| L7 | 服务端每小时轮询策略 | 远程禁用/封号 |

### 5.4 学习检查清单

- [ ] 能配置一个安全的 npm 发布流程（五层防护）
- [ ] 理解 Source Map = 源码的安全含义
- [ ] 能解释三重身份锁定如何防止封号绕过
- [ ] 理解纵深防御 vs 单点守门的设计哲学

---

## 第六阶段：前沿探索与独立实践（持续）

> **目标**：基于所学，进行独立实践和前沿探索。

### 6.1 Harness Engineering — 新范式

> 💡 **核心洞察**：Coding Agent = LLM + Harness。大模型是"大脑"，Harness 是"手脚 + 护栏 + 记忆 + 神经中枢"。泄露事件后，"Harness Engineering"已成为社区热词。

**核心公式**：
```
Claude Code = 单 Agent 循环
            + 40+ 原子操作工具集
            + 按需技能加载系统
            + 上下文自动压缩机制
            + 子 Agent 生成与编排
            + 依赖图驱动的任务系统
            + 异步邮箱机制的多智能体协同
            + 并行执行的工作树隔离
            + 分级权限治理体系
```

**Harness Engineering 九大原则**（来自社区整理）：

1. **上下文窗口是约束，结构化产物是解决方案** — 一切都为了跨会话桥接
2. **生成与评估分离** — Agent 不能客观评判自己的工作
3. **每会话一个任务** — 专注防止上下文耗尽
4. **构建前先验证** — 检查上一会话是否引入了 bug
5. **接入快速反馈循环** — 测试、lint、类型检查作为反压
6. **仓库是唯一真相源** — 不在仓库里的信息对 Agent 不存在
7. **人类掌舵，Agent 执行** — 工程师设计环境、指定意图、构建反馈循环
8. **预期最终一致性** — 大多数问题可通过更多循环和更好的提示解决
9. **持续简化** — 剥离模型不再需要的 Harness 复杂度

### 6.2 开源替代品与衍生项目

| 项目 | 说明 | 学习价值 |
|------|------|---------|
| **claw-code** (instructkr) | Python 净室重写版，AI 驱动的 Clean-Room 实现 | 学习如何将架构思想转化为独立实现 |
| **harness-engineering** (Intense-Visions) | 完整的 Harness Engineering 工具包 | 49 个技能、12 个角色、6 个模板的实战参考 |
| 各类开源替代版 | 支持 GPT-4/DeepSeek/Llama 多模型切换 | 学习多模型适配架构 |

### 6.3 推荐实践项目

**初级**：
- [ ] 用 Bun + Ink + Zod 构建一个带权限控制的 CLI Agent
- [ ] 实现一个简单的工具系统（3-5 个工具）

**中级**：
- [ ] 实现双 Agent 协作（Coordinator + Worker）
- [ ] 构建三层记忆系统 + Auto-Dreaming 机制
- [ ] 实现 Reflection 自审环节

**高级**：
- [ ] 构建完整的多智能体编排系统（支持 3+ 种协作模式）
- [ ] 实现工业级权限系统（六层防线）
- [ ] 设计技能/插件系统，支持动态加载

---

## 社区精华资源索引

### 深度技术分析

| 资源 | 亮点 | 链接 |
|------|------|------|
| **果壳深度解读** | 五层架构全景、TAOR 循环、Plan Mode vs Coordinator Mode 区别、信息控制三件套、情绪检测花絮 | [原文](http://m.toutiao.com/group/7623767608432607759/) |
| **CSDN 全复盘** | 完整时间线、八大隐藏功能、封号机制七层风控、Harness Engineering 架构公式 | [原文](https://blog.csdn.net/warm3snow/article/details/159733747) |
| **CSDN 技术解析** | 安全漏洞分析、启动性能优化（并发预热 65ms）、Feature Flag 体系 | [原文](https://blog.csdn.net/2402_85103301/article/details/159732689) |
| **CSDN Agent 编排** | 多 Agent 协调架构、Ultraplan 深度规划、守护进程模式 | [原文](https://blog.csdn.net/qq1314251/article/details/159728543) |
| **CSDN 封号与架构** | 三重身份锁定、七层风控、6 种多智能体模式、Buddy 电子宠物 | [原文](https://blog.csdn.net/2403_88033173/article/details/159766592) |
| **Layer5 英文分析** | 512,000 行代码全景、npm 泄露技术细节、claw-code 净室重写 | [原文](https://layer5.io/blog/engineering/the-claude-code-source-leak-512000-lines-a-missing-npmignore-and-the-fastest-growing-repo-in-github-history/) |

### Harness Engineering 最佳实践

| 资源 | 亮点 | 链接 |
|------|------|------|
| **Anthropic 官方** | Effective Harnesses for Long-Running Agents | [原文](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) |
| **OpenAI 官方** | Harness Engineering: Leveraging Codex in an Agent-First World | [原文](https://openai.com/index/harness-engineering/) |
| **社区 Gist 整理** | Anthropic + OpenAI 最佳实践汇总，10 大主题 | [原文](https://gist.github.com/celesteanders/21edad2367c8ede2ff092bd87e56a26f) |
| **Harness Engineering 开源项目** | 49 技能、12 角色、6 模板、3 渐进示例 | [GitHub](https://github.com/Intense-Visions/harness-engineering) |

### 新闻报道

| 资源 | 链接 |
|------|------|
| Ars Technica | [Entire Claude Code CLI source code leaks](https://arstechnica.com/ai/2026/03/entire-claude-code-cli-source-code-leaks-thanks-to-exposed-map-file/) |
| The Register | [Anthropic accidentally exposes Claude Code source code](https://www.theregister.com/2026/03/31/anthropic_claude_code_source_code/) |
| SOCRadar | [Claude Code Leak: What You Need to Know](https://socradar.io/blog/claude-code-leak-what-to-know/) |
| Cybernews | [Full source code for Anthropic's Claude Code leaks](https://cybernews.com/security/anthropic-claude-code-source-leak/) |

---

## 关键概念速查表

| 概念 | 一句话解释 |
|------|-----------|
| **TAOR 循环** | Think → Act → Observe → Repeat，Agent 行为的基本节拍 |
| **Harness Engineering** | Coding Agent = LLM + Harness，Harness 是包裹大模型的完整运行时基础设施 |
| **Source Map** | 调试文件，`.map` 中的 `sourcesContent` 直接包含完整源码 |
| **Coordinator Mode** | 多 Agent 并行编排模式，Coordinator 分配任务，Worker 独立执行 |
| **Plan Mode** | 只读分析模式，Claude 先规划后执行，防止"先动手动坏了再说" |
| **Auto-Dreaming** | 后台记忆整合引擎，定期清理噪声、合成持久知识 |
| **KAIROS** | 持久运行自主 Agent，从 Copilot 到 Autopilot 的范式跃迁 |
| **Undercover Mode** | 内部员工给外部仓库贡献代码时自动隐藏 AI 身份 |
| **Anti-Distillation** | 注入假工具定义毒化竞争对手训练数据 |
| **cch Attestation** | Bun/Zig 层客户端认证，JS 层无法绕过 |
| **YOLO 分类器** | 轻量级 ML 模型，自动判断工具调用是否安全放行 |
| **Feature Flag** | 编译时常量折叠实现功能开关，区分内部/外部用户 |
| **Git Worktree** | 为每个子 Agent 创建独立工作目录，实现执行隔离 |
| **Reflection** | 每轮 Act 后插入自审环节，成功率从 60% 提升到 85% |
| **净室重写** | 不看源码，基于设计思想独立实现，规避版权风险 |

---

> **最后的话**：再先进的 AI 能力，也需要扎实的工程基本功来守护。安全不仅仅是模型对齐（Alignment），还包括你的 `.npmignore` 有没有写对。但更重要的是，这次泄露让全球开发者看到了生产级 AI Agent 的真实工程标准——这不是终点，而是整个行业加速的起点。
