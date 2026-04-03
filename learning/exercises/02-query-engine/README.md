# 查询引擎练习

## 练习 1: 实现简单查询循环

### 目标
创建一个简化版的查询循环

### 步骤

1. **创建练习文件**
   - 创建 `simple-query-loop.ts`
   - 实现基本的消息处理逻辑

2. **实现核心功能**
   - 消息预处理
   - 简单压缩逻辑
   - 模拟 API 响应

3. **测试运行**
   - 执行查询循环
   - 观察消息处理流程

### 参考代码

```typescript
async function* simpleQueryLoop(messages: any[]) {
  while (true) {
    // 消息预处理
    console.log('Processing messages:', messages.length);
    
    // 简单压缩
    if (messages.length > 5) {
      console.log('Compacting messages...');
      messages = messages.slice(-3); // 保留最近3条消息
    }
    
    // 模拟 API 响应
    const response = {
      type: 'assistant',
      content: `Response to: ${messages[messages.length - 1].content}`
    };
    
    yield response;
    
    // 模拟工具调用
    if (Math.random() > 0.5) {
      console.log('Tool call detected');
      // 模拟工具结果
      messages.push({
        type: 'tool_result',
        content: 'Tool result'
      });
    } else {
      break; // 结束循环
    }
  }
}

// 测试
async function testQueryLoop() {
  const messages = [
    { type: 'user', content: 'Hello' },
    { type: 'user', content: 'How are you?' },
    { type: 'user', content: 'What can you do?' },
  ];
  
  for await (const event of simpleQueryLoop(messages)) {
    console.log('Received:', event);
  }
}

testQueryLoop();
```

## 练习 2: 添加自定义压缩策略

### 目标
实现基于消息长度的压缩策略

### 步骤

1. **分析现有逻辑**
   - 研究 `autocompact()` 函数
   - 理解压缩触发条件

2. **实现新策略**
   - 创建基于消息长度的压缩函数
   - 集成到查询循环

3. **测试效果**
   - 测试不同长度的消息
   - 观察压缩行为

### 参考代码

```typescript
function shouldCompact(messages: any[], maxLength: number = 1000) {
  const totalLength = messages.reduce((sum, msg) => {
    return sum + (msg.content?.length || 0);
  }, 0);
  return totalLength > maxLength;
}

function compactMessages(messages: any[]) {
  // 保留最近的消息，压缩早期消息
  return [
    { type: 'system', content: 'Previous messages compacted' },
    ...messages.slice(-3)
  ];
}
```

## 练习 3: 实现工具调用处理

### 目标
处理工具调用和结果

### 步骤

1. **模拟工具调用**
   - 创建工具调用事件
   - 实现工具执行逻辑

2. **处理结果**
   - 模拟工具执行结果
   - 处理结果集成

3. **测试流程**
   - 测试工具调用完整流程
   - 观察结果处理

### 参考代码

```typescript
async function handleToolCall(toolCall: any) {
  console.log('Executing tool:', toolCall.name);
  
  // 模拟工具执行
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // 返回工具结果
  return {
    tool_use_id: toolCall.id,
    content: `Result from ${toolCall.name}`,
    is_error: false
  };
}

// 集成到查询循环
async function* queryWithToolHandling(messages: any[]) {
  for await (const event of simpleQueryLoop(messages)) {
    yield event;
    
    if (event.tool_calls) {
      for (const toolCall of event.tool_calls) {
        const result = await handleToolCall(toolCall);
        messages.push({
          type: 'tool_result',
          tool_result: result
        });
      }
    }
  }
}
```