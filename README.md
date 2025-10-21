# You Can Do It - VS Code Extension

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://marketplace.visualstudio.com/items?itemName=YOUR_PUBLISHER.you-can-do-it)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A simple and fun VS Code extension that displays motivational messages in a custom tree view panel with flexible positioning.

## Table of Contents

- [Features](#features)
- [Requirements](#requirements)
- [Installation](#installation)
- [Usage](#usage)
- [Development](#development)
- [Extension Structure](#extension-structure)
- [Contributing](#contributing)
- [Change Log](#change-log)
- [License](#license)

## Features

- **📍 Flexible View Positioning**: Display messages anywhere in VS Code's UI layout
- **💬 Motivational Messages**: Displays encouraging messages like:
  - "You can do it! 💪"
  - "Keep going! 🚀"
  - "Believe in yourself! ⭐"
- **❤️ Heart Icon**: Persistent heart icon in the Activity Bar
- **🔄 Move View Button**: One-click access to reposition your view
- **🎯 Custom Tree View**: Clean, organized display in its own panel

## Requirements

- [Visual Studio Code](https://code.visualstudio.com/) ^1.74.0 or higher

## Installation

### Option 1: Install from Marketplace (Recommended for Users)

*(Note: This extension is not yet published to the marketplace. For now, install as a developer.)*

1. Open VS Code
2. Go to Extensions (`Ctrl+Shift+X` or `Cmd+Shift+X` on Mac)
3. Search for "You Can Do It" by YOUR_PUBLISHER
4. Click Install

### Option 2: Install from Source (Developer Mode)

1. Clone or download this repository
2. Open the folder in VS Code
3. Install dependencies:
   ```bash
   npm install
   ```
4. Press `F5` to launch Extension Development Host window
5. The extension will be loaded automatically in the new window

## Usage

1. **Open the Panel**: Look for the heart icon (♥️) in the Activity Bar
2. **View Messages**: Click on "You Can Do It" to reveal the motivational messages panel
3. **Reposition if Needed**: 
   - Click the arrow button (→) in the view's title bar
   - Choose your preferred location from the dialog
4. **Enjoy**: Your motivational messages are now displayed wherever you placed them!

### Available Positions

You can move the view to:
- **Primary Sidebar**: Along with Explorer, Search, Source Control, etc.
- **Secondary Sidebar**: As a new dedicated panel
- **Bottom Panel**: With Terminal, Output, Problems, etc.

## Development

### Prerequisites

- Node.js (version 14 or higher recommended)
- npm (comes with Node.js)

### Setup

```bash
# Install dependencies
npm install
```

### Building

```bash
# Compile TypeScript
npm run compile
```

### Development Mode

```bash
# Watch mode for automatic compilation on file changes
npm run watch
```

### Testing

1. Press `F5` in VS Code to open Extension Development Host
2. The extension loads automatically in the new window
3. Test functionality in the development environment

## Extension Structure

```
you-can-do-it/
├── package.json          # Extension manifest and configuration
├── src/
│   └── extension.ts      # Main extension code with TreeDataProvider
├── tsconfig.json         # TypeScript compiler configuration
├── CHANGELOG.md          # Version history
└── README.md            # This file
```

### Key Files

- **`package.json`**: Defines commands, views, and menus for the extension
- **`src/extension.ts`**: Implements the tree view provider and move functionality
- **`tsconfig.json`**: TypeScript configuration for compilation

## Contributing

Contributions are welcome! This is a simple demonstration extension showing VS Code extension fundamentals.

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly (pay special attention to view positioning)
5. Submit a pull request

### Development Tips

- Use `F5` for quick testing during development
- Check the Developer Console for any errors
- Test view positioning in multiple VS Code layouts

## Change Log

See [CHANGELOG.md](CHANGELOG.md) for detailed version history.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with ❤️ using the VS Code Extension API
- Icons provided by VS Code's built-in icon set

---

**Need Help?** If you encounter any issues or need assistance, please open an issue on GitHub.
