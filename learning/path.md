# Claude Code 详细学习路径

## 阶段 1: 项目入口系统

### 学习目标
- 理解 CLI 应用的启动流程
- 掌握工程化最佳实践
- 学习快速路径优化

### 核心文件分析

#### 1.1 入口文件 (src/entrypoints/cli.tsx)
- **快速路径设计**: `--version` 等简单命令零模块加载
- **并行初始化**: MDM/Keychain 预取与模块加载并行
- **Feature Flag 系统**: `feature()` 函数控制功能开关
- **命令路由**: 不同命令的处理分支

#### 1.2 主 CLI 逻辑 (src/main.tsx)
- **Commander.js 集成**: 命令行参数解析
- **配置管理**: 环境变量和配置文件
- **会话管理**: 会话创建和恢复
- **权限设置**: 权限模式初始化

#### 1.3 初始化流程 (src/setup.ts)
- **工作目录设置**: `setCwd()` 调用时机
- **Hook 配置**: 钩子配置快照
- **文件变更监听**: `initializeFileChangedWatcher()`
- **工作树处理**: Git worktree 支持

### 实践练习

#### 练习 1: 添加新子命令
**目标**: 为 CLI 添加一个 `hello` 子命令，输出问候信息

**步骤**:
1. 在 `main.tsx` 中添加命令定义
2. 实现命令处理函数
3. 测试命令执行

**验证**: 运行 `bun run dev hello` 应该输出问候信息

#### 练习 2: 实现快速路径
**目标**: 为 `--help` 命令实现快速路径优化

**步骤**:
1. 在 `cli.tsx` 中添加快速路径检测
2. 直接输出帮助信息，不加载其他模块
3. 测试启动速度

**验证**: 运行 `bun run dev --help` 应该立即显示帮助信息

#### 练习 3: 添加 Feature Flag
**目标**: 添加一个新的 Feature Flag 控制调试模式

**步骤**:
1. 在 `cli.tsx` 中添加 feature 检查
2. 根据 Flag 控制调试日志输出
3. 测试不同 Flag 值的行为

**验证**: 设置不同的环境变量，观察调试输出

## 阶段 2: 核心查询引擎

### 学习目标
- 掌握复杂异步流程控制
- 理解流式处理架构
- 学习自动压缩机制

### 核心文件分析

#### 2.1 查询循环 (src/query.ts)
- **Async Generator 模式**: `queryLoop()` 函数
- **消息预处理**: 工具结果预算、微压缩
- **自动压缩**: `autocompact()` 调用
- **API 调用**: `callModel()` 流式处理
- **工具执行**: `runTools()` 处理工具调用

#### 2.2 查询引擎 (src/QueryEngine.ts)
- **会话状态管理**: `mutableMessages` 维护
- **文件历史**: `fileHistoryMakeSnapshot()`
- **归因跟踪**: `attributionState` 管理
- **任务预算**: `taskBudget` 处理

### 实践练习

#### 练习 1: 实现简单查询循环
**目标**: 创建一个简化版的查询循环

**步骤**:
1. 实现基本的消息处理
2. 添加简单的压缩逻辑
3. 模拟 API 响应

**验证**: 运行查询循环，观察消息处理流程

#### 练习 2: 添加自定义压缩策略
**目标**: 实现基于消息长度的压缩策略

**步骤**:
1. 分析现有压缩逻辑
2. 实现新的压缩策略
3. 集成到查询循环

**验证**: 测试压缩效果，观察消息长度变化

#### 练习 3: 实现工具调用处理
**目标**: 处理工具调用和结果

**步骤**:
1. 模拟工具调用事件
2. 实现工具执行逻辑
3. 处理工具结果

**验证**: 测试工具调用流程，观察结果处理

## 阶段 3: 工具系统

### 学习目标
- 理解工具定义和注册
- 掌握权限验证系统
- 学习工具执行流程

### 核心文件分析

#### 3.1 工具定义 (src/Tool.ts)
- **Tool 类型**: 工具接口定义
- **buildTool 函数**: 工具创建工厂
- **默认值**: `TOOL_DEFAULTS` 配置
- **权限检查**: `checkPermissions` 方法

#### 3.2 工具注册 (src/tools.ts)
- **工具集合**: `getAllBaseTools()` 函数
- **权限过滤**: `filterToolsByDenyRules()`
- **工具池**: `assembleToolPool()` 组合内置和 MCP 工具

#### 3.3 工具实现 (src/tools/FileEditTool/FileEditTool.ts)
- **输入验证**: `validateInput()` 方法
- **权限检查**: `checkPermissions()` 实现
- **执行逻辑**: `call()` 方法
- **UI 渲染**: 结果展示组件

### 实践练习

#### 练习 1: 创建自定义工具
**目标**: 实现一个简单的 `EchoTool`

**步骤**:
1. 定义工具结构
2. 实现 `call()` 方法
3. 注册到工具集合

**验证**: 测试工具调用，观察输出结果

#### 练习 2: 实现工具权限验证
**目标**: 为自定义工具添加权限检查

**步骤**:
1. 实现 `checkPermissions()` 方法
2. 添加权限规则
3. 测试权限验证

**验证**: 测试不同权限模式下的工具调用

#### 练习 3: 添加工具结果渲染
**目标**: 实现工具结果的 UI 渲染

**步骤**:
1. 实现 `renderToolResultMessage()` 方法
2. 添加结果展示逻辑
3. 测试渲染效果

**验证**: 观察工具结果的显示效果

## 阶段 4: 终端 UI 层

### 学习目标
- 掌握 Ink 终端渲染框架
- 理解 React 组件架构
- 学习状态管理集成

### 核心文件分析

#### 4.1 Ink 框架 (src/ink.ts)
- **主题管理**: `ThemeProvider` 集成
- **组件导出**: Box、Text 等基础组件
- **Hooks**: useInput、useTerminalSize 等

#### 4.2 REPL 屏幕 (src/screens/REPL.tsx)
- **消息渲染**: `Messages` 组件
- **输入处理**: `PromptInput` 组件
- **权限对话框**: `PermissionRequest` 组件
- **任务面板**: `TaskListV2` 组件

#### 4.3 应用包装器 (src/components/App.tsx)
- **状态管理**: `AppStateProvider`
- **性能监控**: `FpsMetricsProvider`
- **统计信息**: `StatsProvider`

### 实践练习

#### 练习 1: 创建简单终端组件
**目标**: 实现一个显示计数器的终端组件

**步骤**:
1. 使用 Ink 组件创建 UI
2. 添加状态管理
3. 实现更新逻辑

**验证**: 运行组件，观察计数器更新

#### 练习 2: 实现键盘快捷键
**目标**: 为组件添加键盘事件处理

**步骤**:
1. 使用 `useInput` Hook
2. 实现快捷键逻辑
3. 测试按键响应

**验证**: 按下快捷键，观察组件行为

#### 练习 3: 添加状态管理
**目标**: 集成 Zustand 风格的状态管理

**步骤**:
1. 创建状态存储
2. 连接组件到状态
3. 测试状态更新

**验证**: 修改状态，观察组件响应

## 阶段 5: 状态管理

### 学习目标
- 理解极简 Store 实现
- 掌握订阅机制
- 学习状态选择器优化

### 核心文件分析

#### 5.1 Store 实现 (src/state/store.ts)
- **状态管理**: `createStore()` 函数
- **订阅机制**: `subscribe()` 方法
- **状态更新**: `setState()` 方法
- **性能优化**: `Object.is()` 比较

#### 5.2 AppState (src/state/AppState.tsx)
- **Context 提供**: `AppStateProvider`
- **状态订阅**: `useAppState()` Hook
- **状态更新**: `useSetAppState()` Hook

#### 5.3 状态类型 (src/state/AppStateStore.ts)
- **状态结构**: `AppState` 类型定义
- **默认状态**: `getDefaultAppState()`
- **状态选择器**: 常用状态提取函数

### 实践练习

#### 练习 1: 实现简单 Store
**目标**: 创建一个管理计数器的 Store

**步骤**:
1. 实现 `createStore()` 函数
2. 添加状态更新方法
3. 测试状态管理

**验证**: 操作状态，观察更新效果

#### 练习 2: 添加状态订阅
**目标**: 实现状态变化订阅

**步骤**:
1. 实现 `subscribe()` 方法
2. 添加订阅回调
3. 测试订阅机制

**验证**: 状态变化时，订阅回调被调用

#### 练习 3: 实现选择器优化
**目标**: 优化状态选择器性能

**步骤**:
1. 实现选择器函数
2. 添加缓存机制
3. 测试性能改进

**验证**: 多次调用选择器，观察缓存效果

## 阶段 6: API 通信层

### 学习目标
- 掌握流式 API 调用
- 理解多提供商适配
- 学习错误处理和重试

### 核心文件分析

#### 6.1 API 客户端 (src/services/api/claude.ts)
- **流式调用**: `queryModel()` 函数
- **多提供商**: `getAPIProvider()` 支持
- **错误处理**: `withRetry()` 包装
- **高级特性**: thinking、effort、task_budget

#### 6.2 提供商管理 (src/utils/model/providers.ts)
- **提供商检测**: `getAPIProvider()` 函数
- **模型映射**: 不同提供商的模型名称映射
- **配置管理**: 提供商特定配置

### 实践练习

#### 练习 1: 实现 API 客户端
**目标**: 创建一个简化版的 API 客户端

**步骤**:
1. 实现基本 API 调用
2. 添加流式处理
3. 测试 API 响应

**验证**: 调用 API，观察流式响应

#### 练习 2: 添加错误处理
**目标**: 实现错误处理和重试机制

**步骤**:
1. 实现错误捕获
2. 添加重试逻辑
3. 测试错误处理

**验证**: 模拟错误，观察重试行为

#### 练习 3: 实现提供商切换
**目标**: 支持不同 API 提供商

**步骤**:
1. 实现提供商检测
2. 添加提供商特定逻辑
3. 测试提供商切换

**验证**: 切换提供商，观察 API 调用变化

## 学习资源

### 代码参考
- [CLI 入口](file:///workspace/src/entrypoints/cli.tsx)
- [查询引擎](file:///workspace/src/query.ts)
- [工具系统](file:///workspace/src/Tool.ts)
- [状态管理](file:///workspace/src/state/store.ts)
- [API 客户端](file:///workspace/src/services/api/claude.ts)

### 文档
- [项目 README](file:///workspace/README.md)
- [CLAUDE.md](file:///workspace/CLAUDE.md)
- [技术架构文档](file:///workspace/learning/README.md)