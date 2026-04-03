# 学习辅助工具

## 代码分析工具

### 功能
- 分析项目结构
- 生成依赖图
- 查找关键代码路径

### 使用方法

```bash
# 分析项目结构
bun run learning/utils/analyzer.ts structure

# 生成依赖图
bun run learning/utils/analyzer.ts dependencies

# 查找关键代码路径
bun run learning/utils/analyzer.ts find --pattern "queryLoop"
```

## 练习验证工具

### 功能
- 验证练习完成情况
- 运行测试
- 提供反馈

### 使用方法

```bash
# 验证练习
bun run learning/utils/validator.ts check --exercise 01-01

# 运行测试
bun run learning/utils/validator.ts test --exercise 01-01

# 生成反馈
bun run learning/utils/validator.ts feedback --exercise 01-01
```

## 学习进度跟踪

### 功能
- 跟踪学习进度
- 生成学习报告
- 提供学习建议

### 使用方法

```bash
# 记录学习进度
bun run learning/utils/tracker.ts record --phase 1 --exercise 1

# 生成学习报告
bun run learning/utils/tracker.ts report

# 获取学习建议
bun run learning/utils/tracker.ts suggest
```