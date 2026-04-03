# Claude Code 学习模块

## 项目结构

```
learning/
├── README.md              # 学习模块说明
├── path.md                # 详细学习路径
├── exercises/             # 实践练习
│   ├── 01-entry-system/   # 入口系统练习
│   ├── 02-query-engine/  # 查询引擎练习
│   ├── 03-tool-system/    # 工具系统练习
│   ├── 04-ui-layer/       # UI 层练习
│   ├── 05-state-management/ # 状态管理练习
│   └── 06-api-layer/      # API 通信层练习
└── utils/                # 学习辅助工具
    ├── analyzer.ts        # 代码分析工具
    └── validator.ts       # 练习验证工具
```

## 学习路径

### 阶段 1: 项目入口系统 (2-3 天)

**学习目标：** 理解 CLI 应用的启动流程和工程化最佳实践

**核心文件：**
- [src/entrypoints/cli.tsx](file:///workspace/src/entrypoints/cli.tsx)
- [src/main.tsx](file:///workspace/src/main.tsx)
- [src/setup.ts](file:///workspace/src/setup.ts)

**学习内容：**
1. 快速路径优化设计
2. 并行初始化模式
3. Feature Flag 系统
4. Commander.js 命令行解析

**实践练习：**
- 练习 1: 为 CLI 添加一个新的子命令
- 练习 2: 实现一个快速路径优化
- 练习 3: 添加一个新的 Feature Flag

### 阶段 2: 核心查询引擎 (3-4 天)

**学习目标：** 掌握复杂异步流程控制和状态管理

**核心文件：**
- [src/query.ts](file:///workspace/src/query.ts)
- [src/QueryEngine.ts](file:///workspace/src/QueryEngine.ts)

**学习内容：**
1. Async Generator 模式
2. 流式处理架构
3. 自动压缩机制
4. 工具调用循环

**实践练习：**
- 练习 1: 实现一个简单的查询循环
- 练习 2: 添加自定义压缩策略
- 练习 3: 实现工具调用处理

### 阶段 3: 工具系统 (3-4 天)

**学习目标：** 理解插件架构和权限系统

**核心文件：**
- [src/Tool.ts](file:///workspace/src/Tool.ts)
- [src/tools.ts](file:///workspace/src/tools.ts)
- [src/tools/FileEditTool/FileEditTool.ts](file:///workspace/src/tools/FileEditTool/FileEditTool.ts)

**学习内容：**
1. 工具定义和注册
2. 权限验证系统
3. 工具执行流程
4. UI 渲染集成

**实践练习：**
- 练习 1: 创建一个自定义工具
- 练习 2: 实现工具权限验证
- 练习 3: 添加工具结果渲染

### 阶段 4: 终端 UI 层 (2-3 天)

**学习目标：** 掌握 React 在终端环境的应用

**核心文件：**
- [src/ink.ts](file:///workspace/src/ink.ts)
- [src/screens/REPL.tsx](file:///workspace/src/screens/REPL.tsx)
- [src/components/App.tsx](file:///workspace/src/components/App.tsx)

**学习内容：**
1. Ink 终端渲染框架
2. React 组件架构
3. 状态管理集成
4. 键盘事件处理

**实践练习：**
- 练习 1: 创建一个简单的终端组件
- 练习 2: 实现键盘快捷键
- 练习 3: 添加状态管理

### 阶段 5: 状态管理 (1-2 天)

**学习目标：** 理解 Zustand 风格的状态管理

**核心文件：**
- [src/state/store.ts](file:///workspace/src/state/store.ts)
- [src/state/AppState.tsx](file:///workspace/src/state/AppState.tsx)
- [src/state/AppStateStore.ts](file:///workspace/src/state/AppStateStore.ts)

**学习内容：**
1. 极简 Store 实现
2. 订阅机制
3. 状态选择器
4. 性能优化

**实践练习：**
- 练习 1: 实现一个简单的 Store
- 练习 2: 添加状态订阅
- 练习 3: 实现选择器优化

### 阶段 6: API 通信层 (2-3 天)

**学习目标：** 掌握多提供商 API 集成

**核心文件：**
- [src/services/api/claude.ts](file:///workspace/src/services/api/claude.ts)
- [src/utils/model/providers.ts](file:///workspace/src/utils/model/providers.ts)

**学习内容：**
1. 流式 API 调用
2. 多提供商适配
3. 错误处理和重试
4. 高级特性集成

**实践练习：**
- 练习 1: 实现 API 客户端
- 练习 2: 添加错误处理
- 练习 3: 实现提供商切换

## 实践练习说明

每个练习都包含：
- 练习目标
- 实现步骤
- 验证方法
- 参考代码

## 学习辅助工具

### 代码分析工具
- 分析项目结构
- 生成依赖图
- 查找关键代码路径

### 练习验证工具
- 验证练习完成情况
- 运行测试
- 提供反馈

## 学习资源

- [项目文档](file:///workspace/README.md)
- [CLAUDE.md](file:///workspace/CLAUDE.md)
- [架构深度解析](file:///workspace/learning/README.md)

## 学习计划

### 周 1: 基础阶段
- 阶段 1: 项目入口系统
- 阶段 2: 核心查询引擎

### 周 2: 进阶阶段
- 阶段 3: 工具系统
- 阶段 4: 终端 UI 层

### 周 3: 高级阶段
- 阶段 5: 状态管理
- 阶段 6: API 通信层

## 评估方式

1. 完成每个阶段的练习
2. 运行项目测试
3. 构建和运行项目
4. 编写学习总结