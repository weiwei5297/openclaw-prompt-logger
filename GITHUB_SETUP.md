# GitHub 仓库设置指南

## 1. 创建 GitHub 仓库

1. 访问 [https://github.com/new](https://github.com/new)
2. 输入仓库名称：`openclaw-prompt-logger`
3. 选择公开（Public）
4. 勾选 "Add a README file"
5. 点击 "Create repository"

## 2. 本地仓库设置

运行以下命令初始化 Git 仓库：

```bash
cd /Users/ywp/work/openclaw/extensions/prompt-logger
chmod +x setup-git.sh
./setup-git.sh
```

或者手动执行：

```bash
# 初始化 Git 仓库
git init

# 添加所有文件
git add .

# 创建初始提交
git commit -m "Initial commit: Add OpenClaw prompt logger plugin"

# 添加远程仓库（替换为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/openclaw-prompt-logger.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

## 3. 更新配置文件

在提交之前，记得更新以下文件中的占位符：

### package.json
- 将 `"author": "Your GitHub Username"` 改为你的 GitHub 用户名
- 将 `"url": "https://github.com/YOUR_USERNAME/openclaw-prompt-logger.git"` 改为你的仓库地址

### README.md 和 README_EN.md
- 将 `YOUR_USERNAME` 替换为你的 GitHub 用户名
- 将 `https://github.com/YOUR_USERNAME/openclaw-prompt-logger` 替换为你的完整仓库地址

## 4. 提交更新

```bash
# 更新配置文件后，提交更改
git add .
git commit -m "Update configuration with GitHub username"
git push
```

## 5. 完成！

现在你的插件已经上传到 GitHub，其他人可以通过以下方式安装：

```bash
cd /path/to/openclaw/extensions
git clone https://github.com/YOUR_USERNAME/openclaw-prompt-logger.git
```
