# 序号生成

一个简单而实用的 VS Code 扩展，用于在多列选择时快速生成递增的数字序列。

## 功能特点

- **多光标支持**：兼容多光标/多列选择模式
- **自动递增**：输入起始数字后，自动按顺序生成递增序列
- **文本替换**：支持替换已选中的文本内容
- **快捷键触发**：一键唤起，快速插入

## 使用方法

### 快捷键（推荐）

1. 在编辑器中使用 `Alt + 鼠标点击` 或 `Ctrl + Alt + 方向键` 创建多个光标
2. 按下 `Ctrl + Shift + N`（Mac: `Cmd + Shift + N`）
3. 输入起始数字，按 Enter
4. 每个光标位置将依次填充递增的数字

### 命令面板

1. 创建多个光标选择
2. 按 `Ctrl + Shift + P` 打开命令面板
3. 输入并选择 `序号生成: 插入数字序列`
4. 输入起始数字，按 Enter

## 示例

### 插入行号

**操作前：**
```
line_
line_
line_
```

**输入起始数字 `1` 后：**
```
line_1
line_2
line_3
```

### 从指定数字开始

**操作前：**
```
item_
item_
item_
```

**输入起始数字 `10` 后：**
```
item_10
item_11
item_12
```

### 替换已有文本

**操作前：**
```
aaa
bbb
ccc
```

**输入起始数字 `5` 后：**
```
5
6
7
```

## 快捷键

| 命令 | Windows/Linux | macOS |
|------|--------------|-------|
| 插入数字序列 | `Ctrl + Shift + N` | `Cmd + Shift + N` |

## 安装

### 从 VS Code 市场安装

在 VS Code 中搜索 "序号生成" 并安装。

### 本地安装（VSIX）

```bash
code --install-extension number-sequence-1.0.0.vsix
```

## 开发

### 前置要求

- Node.js 18.x 或更高版本
- VS Code 1.80.0 或更高版本

### 安装与编译

```bash
npm install
npm run compile
```

### 调试

在 VS Code 中按 `F5` 启动调试，将在新窗口中加载扩展。

### 打包

```bash
npm install -g @vscode/vsce
vsce package
```

## 发布日志

详见 [CHANGELOG.md](./CHANGELOG.md)

## 许可证

[MIT](./LICENSE)
