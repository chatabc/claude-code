#!/usr/bin/env bun

import { readdirSync, statSync } from 'fs';
import { join, relative } from 'path';

// 代码分析工具
class CodeAnalyzer {
  private projectRoot: string;
  
  constructor(projectRoot: string) {
    this.projectRoot = projectRoot;
  }
  
  // 分析项目结构
  analyzeStructure() {
    console.log('=== Project Structure ===');
    this.traverseDirectory(this.projectRoot, 0);
  }
  
  // 遍历目录
  private traverseDirectory(dir: string, level: number) {
    const indent = '  '.repeat(level);
    
    try {
      const entries = readdirSync(dir);
      
      entries.forEach(entry => {
        const entryPath = join(dir, entry);
        const stat = statSync(entryPath);
        
        if (stat.isDirectory()) {
          console.log(`${indent}📁 ${entry}/`);
          if (level < 3) { // 限制深度
            this.traverseDirectory(entryPath, level + 1);
          }
        } else if (stat.isFile() && entry.endsWith('.ts') || entry.endsWith('.tsx')) {
          console.log(`${indent}📄 ${entry}`);
        }
      });
    } catch (error) {
      console.error(`Error traversing ${dir}:`, error);
    }
  }
  
  // 查找代码模式
  findPattern(pattern: string) {
    console.log(`=== Searching for pattern: ${pattern} ===`);
    this.searchFiles(this.projectRoot, pattern);
  }
  
  // 搜索文件
  private searchFiles(dir: string, pattern: string) {
    try {
      const entries = readdirSync(dir);
      
      entries.forEach(entry => {
        const entryPath = join(dir, entry);
        const stat = statSync(entryPath);
        
        if (stat.isDirectory()) {
          this.searchFiles(entryPath, pattern);
        } else if (stat.isFile() && (entry.endsWith('.ts') || entry.endsWith('.tsx'))) {
          this.searchInFile(entryPath, pattern);
        }
      });
    } catch (error) {
      // 忽略错误
    }
  }
  
  // 在文件中搜索
  private searchInFile(filePath: string, pattern: string) {
    try {
      const content = Bun.file(filePath).text();
      const regex = new RegExp(pattern, 'g');
      const matches = content.match(regex);
      
      if (matches) {
        const relativePath = relative(this.projectRoot, filePath);
        console.log(`Found ${matches.length} matches in ${relativePath}`);
      }
    } catch (error) {
      // 忽略错误
    }
  }
}

// 主函数
async function main() {
  const args = process.argv.slice(2);
  const analyzer = new CodeAnalyzer('/workspace');
  
  if (args[0] === 'structure') {
    analyzer.analyzeStructure();
  } else if (args[0] === 'find' && args[2] === '--pattern') {
    analyzer.findPattern(args[3]);
  } else {
    console.log('Usage:');
    console.log('  bun run analyzer.ts structure');
    console.log('  bun run analyzer.ts find --pattern "queryLoop"');
  }
}

main();