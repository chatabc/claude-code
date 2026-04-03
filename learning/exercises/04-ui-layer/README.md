# UI 层练习

## 练习 1: 创建简单终端组件

### 目标
实现一个显示计数器的终端组件

### 步骤

1. **创建组件文件**
   - 创建 `Counter.tsx` 文件
   - 使用 Ink 组件

2. **实现状态管理**
   - 添加计数器状态
   - 实现更新逻辑

3. **测试组件**
   - 运行组件
   - 观察计数器更新

### 参考代码

```tsx
import React, { useState } from 'react';
import { Box, Text, useInput } from '../../ink.js';

export function Counter() {
  const [count, setCount] = useState(0);
  
  useInput((input, key) => {
    if (key.return) {
      setCount(count + 1);
    } else if (key.escape) {
      process.exit();
    }
  });
  
  return (
    <Box flexDirection="column" padding={2}>
      <Text>Counter: {count}</Text>
      <Text dim>Press Enter to increment, Escape to exit</Text>
    </Box>
  );
}

// 运行组件
import { render } from '../../ink.js';
render(<Counter />);
```

## 练习 2: 实现键盘快捷键

### 目标
为组件添加键盘事件处理

### 步骤

1. **使用 useInput Hook**
   - 实现键盘事件监听
   - 添加快捷键逻辑

2. **测试按键响应**
   - 按下不同按键
   - 观察组件行为

### 参考代码

```tsx
useInput((input, key) => {
  if (key.return) {
    setCount(count + 1);
  } else if (key.backspace) {
    setCount(count - 1);
  } else if (key.escape) {
    process.exit();
  } else if (key.ctrl && key.key === 'c') {
    process.exit();
  }
});
```

## 练习 3: 添加状态管理

### 目标
集成 Zustand 风格的状态管理

### 步骤

1. **创建状态存储**
   - 实现简单的 Store
   - 添加计数器状态

2. **连接组件**
   - 使用 useAppState Hook
   - 测试状态更新

### 参考代码

```tsx
// 创建 Store
import { createStore } from '../../state/store.js';

const counterStore = createStore({
  count: 0,
  increment: () => counterStore.setState(s => ({ count: s.count + 1 })),
  decrement: () => counterStore.setState(s => ({ count: s.count - 1 }))
});

// 组件中使用
function CounterWithStore() {
  const count = counterStore.getState().count;
  
  useInput((input, key) => {
    if (key.return) {
      counterStore.getState().increment();
    } else if (key.backspace) {
      counterStore.getState().decrement();
    }
  });
  
  return (
    <Box>
      <Text>Count: {count}</Text>
    </Box>
  );
}
```