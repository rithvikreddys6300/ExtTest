# You Can Do It - VS Code Extension

A simple VS Code extension that displays motivational messages "You can do it" in a tree view panel with flexible positioning.

## Features

- Displays encouraging messages in a dedicated tree view panel
- Shows multiple motivational messages like "You can do it! 💪", "Keep going! 🚀", and "Believe in yourself! ⭐"
- Persistent heart icon (♥️) in the Activity Bar
- **Move View Button**: Simple one-click access to VS Code's view positioning dialog
- **Flexible Positioning**: Move your view to any location you prefer

## How to Use

1. **Default Location**: Extension appears with heart icon (♥️) in the Activity Bar in its own panel
2. **Move View**: Click the right arrow button (→) in the view title
3. **Choose Location**: Select from VS Code's move dialog:
   - **Primary sidebar locations** (Explorer, Search, Source Control, etc.)
   - **Secondary sidebar** (New Secondary Side Bar Entry)
   - **Panel locations** (Problems, Output, Terminal, etc.)
4. **Enjoy**: View your motivational messages wherever you positioned them!

## Installation

1. Open this folder in VS Code
2. Install dependencies: `npm install`
3. Press `F5` to open a new Extension Development Host window
4. In the new window, look for "You Can Do It" panel in the Explorer view

## Development

### Setup
```bash
npm install
```

### Compile
```bash
npm run compile
```

### Watch mode
```bash
npm run watch
```

### Testing
Press `F5` in VS Code to launch the extension in a new Extension Development Host window.

## Extension Structure

- `package.json` - Extension manifest with view contributions
- `src/extension.ts` - Main extension code with tree view provider
- `tsconfig.json` - TypeScript configuration

## Contributing

This is a simple demonstration extension showing how to create custom views in VS Code.

## License

MIT
