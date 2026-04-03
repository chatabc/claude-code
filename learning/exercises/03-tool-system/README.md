# 工具系统练习

## 练习 1: 创建自定义工具

### 目标
实现一个简单的 `EchoTool`

### 步骤

1. **创建工具文件**
   - 创建 `EchoTool.ts` 文件
   - 定义工具结构

2. **实现核心方法**
   - `call()` 方法
   - 输入验证
   - 结果处理

3. **注册工具**
   - 在 `tools.ts` 中注册
   - 测试工具调用

### 参考代码

```typescript
import { buildTool } from '../../Tool.js';
import { z } from 'zod';

export const EchoTool = buildTool({
  name: 'Echo',
  searchHint: 'echo back input',
  maxResultSizeChars: 1000,
  
  inputSchema() {
    return {
      type: 'object',
      properties: {
        message: {
          type: 'string',
          description: 'Message to echo'
        }
      },
      required: ['message']
    };
  },
  
  async call(input: { message: string }) {
    return {
      echoed_message: input.message,
      timestamp: new Date().toISOString()
    };
  },
  
  renderToolUseMessage(input: { message?: string }) {
    return `Echo: ${input.message}`;
  },
  
  renderToolResultMessage(output: { echoed_message: string }) {
    return `Echo result: ${output.echoed_message}`;
  }
});
```

## 练习 2: 实现工具权限验证

### 目标
为自定义工具添加权限检查

### 步骤

1. **添加权限检查**
   - 实现 `checkPermissions()` 方法
   - 添加权限规则

2. **测试验证**
   - 测试不同权限模式
   - 观察权限验证行为

### 参考代码

```typescript
async checkPermissions(input: { message: string }, context) {
  const appState = context.getAppState();
  
  // 简单的权限检查
  if (input.message.includes('secret')) {
    return {
      behavior: 'deny',
      reason: 'Message contains secret content',
      updatedInput: input
    };
  }
  
  return {
    behavior: 'allow',
    updatedInput: input
  };
}
```

## 练习 3: 添加工具结果渲染

### 目标
实现工具结果的 UI 渲染

### 步骤

1. **实现渲染方法**
   - `renderToolResultMessage()` 方法
   - 结果展示逻辑

2. **测试渲染**
   - 调用工具
   - 观察结果显示

### 参考代码

```typescript
renderToolResultMessage(output: { echoed_message: string }, progressMessages, options) {
  const { theme, verbose } = options;
  
  if (verbose) {
    return (
      <>
        <Text>Original message: {output.echoed_message}</Text>
        <Text>Timestamp: {new Date().toISOString()}</Text>
      </>
    );
  }
  
  return <Text>✓ Echoed: {output.echoed_message}</Text>;
}
```