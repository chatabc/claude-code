# 入口系统练习

## 练习 1: 添加新子命令

### 目标
为 CLI 添加一个 `hello` 子命令，输出问候信息

### 步骤

1. **修改 main.tsx**
   - 在 Commander 命令定义中添加新子命令
   - 实现命令处理函数

2. **测试命令**
   - 运行 `bun run dev hello`
   - 验证输出问候信息

### 参考代码

```typescript
// 在 main.tsx 中添加
program
  .command('hello')
  .description('Say hello')
  .action(() => {
    console.log('Hello, Claude Code learner!');
  });
```

## 练习 2: 实现快速路径

### 目标
为 `--help` 命令实现快速路径优化

### 步骤

1. **修改 cli.tsx**
   - 在快速路径检测中添加 `--help` 检查
   - 直接输出帮助信息

2. **测试性能**
   - 运行 `bun run dev --help`
   - 观察启动速度

### 参考代码

```typescript
// 在 cli.tsx 中添加
if (
  args.length === 1 &&
  (args[0] === '--help' || args[0] === '-h')
) {
  console.log('Claude Code CLI help...');
  return;
}
```

## 练习 3: 添加 Feature Flag

### 目标
添加一个新的 Feature Flag 控制调试模式

### 步骤

1. **修改 cli.tsx**
   - 添加 feature 检查
   - 根据 Flag 控制调试日志

2. **测试不同值**
   - 设置环境变量测试不同行为

### 参考代码

```typescript
// 在 cli.tsx 中添加
if (feature('DEBUG_MODE')) {
  console.log('Debug mode enabled');
}
```