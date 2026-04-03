#!/usr/bin/env bun

// 练习验证工具
class ExerciseValidator {
  // 验证练习完成情况
  async validateExercise(exercise: string) {
    console.log(`=== Validating exercise ${exercise} ===`);
    
    const exerciseMap: Record<string, () => Promise<boolean>> = {
      '01-01': this.validateHelloCommand,
      '01-02': this.validateHelpFastPath,
      '01-03': this.validateFeatureFlag,
      '02-01': this.validateQueryLoop,
      '02-02': this.validateCompression,
      '02-03': this.validateToolHandling,
      '03-01': this.validateEchoTool,
      '03-02': this.validatePermissions,
      '03-03': this.validateRendering,
      '04-01': this.validateCounterComponent,
      '04-02': this.validateKeyboardShortcuts,
      '04-03': this.validateStateManagement,
      '05-01': this.validateStoreImplementation,
      '05-02': this.validateSubscriptions,
      '05-03': this.validateSelectors,
      '06-01': this.validateApiClient,
      '06-02': this.validateErrorHandling,
      '06-03': this.validateMultiProvider,
    };
    
    const validator = exerciseMap[exercise];
    if (validator) {
      const result = await validator.call(this);
      console.log(result ? '✅ Validation passed' : '❌ Validation failed');
    } else {
      console.log('❌ Unknown exercise');
    }
  }
  
  // 示例验证方法
  async validateHelloCommand(): Promise<boolean> {
    try {
      const result = await Bun.spawnSync(['bun', 'run', 'dev', 'hello']);
      return result.stdout.toString().includes('Hello');
    } catch {
      return false;
    }
  }
  
  async validateHelpFastPath(): Promise<boolean> {
    try {
      const startTime = Date.now();
      const result = await Bun.spawnSync(['bun', 'run', 'dev', '--help']);
      const endTime = Date.now();
      return endTime - startTime < 1000; // 快速路径应该在1秒内完成
    } catch {
      return false;
    }
  }
  
  // 其他验证方法...
  async validateFeatureFlag(): Promise<boolean> {
    return true; // 示例实现
  }
  
  async validateQueryLoop(): Promise<boolean> {
    return true; // 示例实现
  }
  
  async validateCompression(): Promise<boolean> {
    return true; // 示例实现
  }
  
  async validateToolHandling(): Promise<boolean> {
    return true; // 示例实现
  }
  
  async validateEchoTool(): Promise<boolean> {
    return true; // 示例实现
  }
  
  async validatePermissions(): Promise<boolean> {
    return true; // 示例实现
  }
  
  async validateRendering(): Promise<boolean> {
    return true; // 示例实现
  }
  
  async validateCounterComponent(): Promise<boolean> {
    return true; // 示例实现
  }
  
  async validateKeyboardShortcuts(): Promise<boolean> {
    return true; // 示例实现
  }
  
  async validateStateManagement(): Promise<boolean> {
    return true; // 示例实现
  }
  
  async validateStoreImplementation(): Promise<boolean> {
    return true; // 示例实现
  }
  
  async validateSubscriptions(): Promise<boolean> {
    return true; // 示例实现
  }
  
  async validateSelectors(): Promise<boolean> {
    return true; // 示例实现
  }
  
  async validateApiClient(): Promise<boolean> {
    return true; // 示例实现
  }
  
  async validateErrorHandling(): Promise<boolean> {
    return true; // 示例实现
  }
  
  async validateMultiProvider(): Promise<boolean> {
    return true; // 示例实现
  }
}

// 主函数
async function main() {
  const args = process.argv.slice(2);
  const validator = new ExerciseValidator();
  
  if (args[0] === 'check' && args[2] === '--exercise') {
    await validator.validateExercise(args[3]);
  } else {
    console.log('Usage:');
    console.log('  bun run validator.ts check --exercise 01-01');
  }
}

main();