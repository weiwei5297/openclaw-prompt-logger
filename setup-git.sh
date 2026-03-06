#!/bin/bash

echo "=== OpenClaw Prompt Logger - GitHub Setup ==="
echo ""

# 检查是否在正确的目录
if [ ! -f "package.json" ]; then
    echo "❌ 错误: 请在插件目录中运行此脚本"
    exit 1
fi

# 初始化 Git 仓库
echo "📝 初始化 Git 仓库..."
git init

# 添加所有文件
echo "➕ 添加所有文件..."
git add .

# 创建初始提交
echo "💾 创建初始提交..."
git commit -m "Initial commit: Add OpenClaw prompt logger plugin"

echo ""
echo "✅ 初始化完成！"
echo ""
echo "接下来的步骤："
echo "1. 访问 https://github.com/new 创建新的 GitHub 仓库"
echo "2. 仓库名称: openclaw-prompt-logger"
echo "3. 创建完成后，运行以下命令："
echo ""
echo "   git remote add origin https://github.com/YOUR_USERNAME/openclaw-prompt-logger.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "详细说明请查看 GITHUB_SETUP.md 文件"
