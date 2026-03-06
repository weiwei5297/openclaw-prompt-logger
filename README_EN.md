# OpenClaw Prompt Logger

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![OpenClaw](https://img.shields.io/badge/OpenClaw-Plugin-blue)](https://github.com/openclaw/openclaw)

A OpenClaw plugin for logging prompts and LLM outputs for debugging purposes.

## 🚀 Features

- **Before Prompt Build**: Logs context and prompt content before building the prompt
- **Agent End**: Logs run status, duration, and error information when agent finishes
- **LLM Output**: Logs model info, assistant text, and token usage when LLM responds

## 📦 Installation

### Method 1: Manual Installation

Copy the plugin to OpenClaw's `extensions` directory:

```bash
cd /path/to/openclaw/extensions
git clone https://github.com/YOUR_USERNAME/openclaw-prompt-logger.git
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

Edit `prompt-logger.ts` to customize log format or add new logging information.

## 📁 File Structure

```
extensions/prompt-logger/
├── index.ts              # Plugin entry, registers hooks
├── prompt-logger.ts      # Hook handler implementation
├── prompt-logger.test.ts # Unit tests
├── openclaw.plugin.json  # Plugin configuration
├── package.json          # NPM package configuration
└── README.md             # Project documentation
```

## 🔧 Configuration

The plugin uses default configuration out of the box. No additional setup required. To customize, modify `openclaw.plugin.json`.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [OpenClaw](https://github.com/openclaw/openclaw) - An amazing open-source LLM application framework

## 📧 Contact

- GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)
- Issues: [https://github.com/YOUR_USERNAME/openclaw-prompt-logger/issues](https://github.com/YOUR_USERNAME/openclaw-prompt-logger/issues)

---

<div align="center">
  <sub>Powered by OpenClaw & TypeScript</sub>
</div>
