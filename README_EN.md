# 📦 OpenClaw Prompt Logger (English)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![OpenClaw](https://img.shields.io/badge/OpenClaw-Plugin-blue)](https://github.com/openclaw/openclaw)

An OpenClaw plugin for logging prompts and LLM outputs before and after calls, for debugging purposes.

## 🚀 Features

- **Before Prompt Build**: Log context and prompt content before building the prompt
- **Agent End**: Log execution status, duration, and error information when agent finishes
- **LLM Output**: Log model info, assistant text, and token usage when LLM responds

## 📦 Installation

### Method 1: Manual Installation

Copy the plugin to OpenClaw's `extensions` directory:

```bash
cd /path/to/openclaw/extensions
git clone https://github.com/weiwei5297/openclaw-prompt-logger.git
```

Then enable the plugin in OpenClaw:

```bash
cd /path/to/openclaw
pnpm openclaw plugins enable prompt-logger
pnpm openclaw gateway restart
```

### Method 2: Using Package Manager

```bash
cd /path/to/openclaw/extensions
pnpm add openclaw-prompt-logger
```

## 🛠️ Development

### Run Tests

```bash
pnpm test
```

### Run Tests (Watch Mode)

```bash
pnpm test:watch
```

### Modify Hook Logic

Edit `prompt-logger.ts` to change log format or add new logging features.

## 📁 File Structure

```
extensions/prompt-logger/
├── index.ts              # Plugin entry point, registers hooks
├── prompt-logger.ts      # Hook handler implementations
├── prompt-logger.test.ts # Unit tests
├── openclaw.plugin.json  # Plugin configuration
├── package.json          # NPM package configuration
└── README.md             # Project documentation
```

## 🔧 Configuration

The plugin uses default configuration and requires no additional setup. To customize, modify `openclaw.plugin.json`.

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [OpenClaw](https://github.com/openclaw/openclaw) - An excellent open-source LLM application framework

## 📧 Contact

- GitHub: [@weiwei5297](https://github.com/weiwei5297)
- Issue: [https://github.com/weiwei5297/openclaw-prompt-logger/issues](https://github.com/weiwei5297/openclaw-prompt-logger/issues)

---

<div align="center">
  <sub>Powered by OpenClaw & TypeScript</sub>
</div>
