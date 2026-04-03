# API 通信层练习

## 练习 1: 实现 API 客户端

### 目标
创建一个简化版的 API 客户端

### 步骤

1. **创建客户端文件**
   - 创建 `simple-api-client.ts` 文件
   - 实现基本 API 调用

2. **添加流式处理**
   - 实现流式响应处理
   - 测试 API 调用

### 参考代码

```typescript
// simple-api-client.ts
import { Readable } from 'stream';

class SimpleAPIClient {
  private baseUrl: string;
  
  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }
  
  async *streamMessages(messages: any[]) {
    // 模拟 API 响应
    console.log('Sending messages:', messages);
    
    // 模拟流式响应
    const responses = [
      { type: 'text', text: 'Hello ' },
      { type: 'text', text: 'how ' },
      { type: 'text', text: 'are ' },
      { type: 'text', text: 'you?' }
    ];
    
    for (const response of responses) {
      await new Promise(resolve => setTimeout(resolve, 500));
      yield response;
    }
  }
  
  async sendMessage(message: string) {
    const messages = [{ role: 'user', content: message }];
    let fullResponse = '';
    
    for await (const chunk of this.streamMessages(messages)) {
      if (chunk.type === 'text') {
        fullResponse += chunk.text;
        process.stdout.write(chunk.text);
      }
    }
    
    return fullResponse;
  }
}

// 测试
async function testApiClient() {
  const client = new SimpleAPIClient('https://api.anthropic.com');
  const response = await client.sendMessage('Hello, how are you?');
  console.log('\nFull response:', response);
}

testApiClient();
```

## 练习 2: 添加错误处理

### 目标
实现错误处理和重试机制

### 步骤

1. **实现错误处理**
   - 添加错误捕获
   - 实现重试逻辑

2. **测试错误处理**
   - 模拟 API 错误
   - 观察重试行为

### 参考代码

```typescript
async function withRetry<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3
): Promise<T> {
  let lastError: Error;
  
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      console.log(`Attempt ${i + 1} failed:`, lastError.message);
      if (i < maxRetries - 1) {
        await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
      }
    }
  }
  
  throw lastError!;
}

// 测试
async function testWithRetry() {
  let attempt = 0;
  
  const result = await withRetry(async () => {
    attempt++;
    console.log(`Attempt ${attempt}`);
    
    if (attempt < 3) {
      throw new Error('API error');
    }
    
    return 'Success!';
  });
  
  console.log('Result:', result);
}

testWithRetry();
```

## 练习 3: 实现提供商切换

### 目标
支持不同 API 提供商

### 步骤

1. **实现提供商检测**
   - 添加提供商配置
   - 实现提供商切换

2. **测试提供商**
   - 切换不同提供商
   - 观察 API 调用变化

### 参考代码

```typescript
type APIProvider = 'anthropic' | 'bedrock' | 'vertex';

class MultiProviderClient {
  private providers: Record<APIProvider, SimpleAPIClient>;
  private currentProvider: APIProvider;
  
  constructor() {
    this.providers = {
      anthropic: new SimpleAPIClient('https://api.anthropic.com'),
      bedrock: new SimpleAPIClient('https://bedrock.amazonaws.com'),
      vertex: new SimpleAPIClient('https://vertex.googleapis.com')
    };
    this.currentProvider = 'anthropic';
  }
  
  setProvider(provider: APIProvider) {
    this.currentProvider = provider;
    console.log(`Switched to provider: ${provider}`);
  }
  
  async sendMessage(message: string) {
    const client = this.providers[this.currentProvider];
    return client.sendMessage(message);
  }
}

// 测试
async function testMultiProvider() {
  const client = new MultiProviderClient();
  
  console.log('Testing Anthropic:');
  await client.sendMessage('Hello from Anthropic');
  
  console.log('\nTesting Bedrock:');
  client.setProvider('bedrock');
  await client.sendMessage('Hello from Bedrock');
  
  console.log('\nTesting Vertex:');
  client.setProvider('vertex');
  await client.sendMessage('Hello from Vertex');
}

testMultiProvider();
```