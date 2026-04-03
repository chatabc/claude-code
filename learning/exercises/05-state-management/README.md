# 状态管理练习

## 练习 1: 实现简单 Store

### 目标
创建一个管理计数器的 Store

### 步骤

1. **实现 Store**
   - 创建 `simple-store.ts` 文件
   - 实现 `createStore` 函数

2. **测试状态管理**
   - 创建计数器 Store
   - 测试状态更新

### 参考代码

```typescript
// simple-store.ts
type Listener = () => void;

export function createStore<T>(initialState: T) {
  let state = initialState;
  const listeners = new Set<Listener>();
  
  return {
    getState: () => state,
    setState: (updater: (prev: T) => T) => {
      const prev = state;
      const next = updater(prev);
      if (!Object.is(next, prev)) {
        state = next;
        listeners.forEach(listener => listener());
      }
    },
    subscribe: (listener: Listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }
  };
}

// 测试
const counterStore = createStore({
  count: 0
});

// 订阅状态变化
const unsubscribe = counterStore.subscribe(() => {
  console.log('State changed:', counterStore.getState());
});

// 更新状态
counterStore.setState(s => ({ count: s.count + 1 }));
counterStore.setState(s => ({ count: s.count + 1 }));

// 取消订阅
unsubscribe();
```

## 练习 2: 添加状态订阅

### 目标
实现状态变化订阅

### 步骤

1. **实现订阅机制**
   - 添加订阅方法
   - 处理订阅回调

2. **测试订阅**
   - 添加多个订阅者
   - 测试状态变化

### 参考代码

```typescript
// 扩展 Store 实现
function createStoreWithSubscriptions<T>(initialState: T) {
  let state = initialState;
  const listeners = new Set<(state: T) => void>();
  
  return {
    getState: () => state,
    setState: (updater: (prev: T) => T) => {
      const prev = state;
      const next = updater(prev);
      if (!Object.is(next, prev)) {
        state = next;
        listeners.forEach(listener => listener(next));
      }
    },
    subscribe: (listener: (state: T) => void) => {
      listeners.add(listener);
      // 立即调用一次获取当前状态
      listener(state);
      return () => listeners.delete(listener);
    }
  };
}

// 测试
const userStore = createStoreWithSubscriptions({
  name: 'Alice',
  age: 30
});

// 添加订阅者
userStore.subscribe(state => {
  console.log('User name:', state.name);
});

userStore.subscribe(state => {
  console.log('User age:', state.age);
});

// 更新状态
userStore.setState(s => ({ ...s, name: 'Bob' }));
userStore.setState(s => ({ ...s, age: 31 }));
```

## 练习 3: 实现选择器优化

### 目标
优化状态选择器性能

### 步骤

1. **实现选择器**
   - 创建选择器函数
   - 添加缓存机制

2. **测试性能**
   - 多次调用选择器
   - 观察缓存效果

### 参考代码

```typescript
function createSelector<T, R>(
  store: ReturnType<typeof createStore<T>>,
  selector: (state: T) => R
) {
  let lastState: T | undefined;
  let lastResult: R | undefined;
  
  return () => {
    const currentState = store.getState();
    
    // 检查状态是否变化
    if (currentState !== lastState) {
      lastResult = selector(currentState);
      lastState = currentState;
    }
    
    return lastResult;
  };
}

// 测试
const store = createStore({
  user: {
    name: 'Alice',
    age: 30
  },
  posts: [
    { id: 1, title: 'Post 1' },
    { id: 2, title: 'Post 2' }
  ]
});

// 创建选择器
const getUserName = createSelector(store, state => state.user.name);
const getPostCount = createSelector(store, state => state.posts.length);

// 多次调用
console.log(getUserName()); // Alice
console.log(getUserName()); // 从缓存返回
console.log(getPostCount()); // 2

// 更新不相关的状态
store.setState(s => ({ 
  ...s, 
  user: { ...s.user, age: 31 } 
}));

// 选择器应该返回缓存值
console.log(getUserName()); // 从缓存返回 Alice
console.log(getPostCount()); // 从缓存返回 2
```