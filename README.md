# Open in IntelliJ IDEA

Open the current file or workspace in [IntelliJ IDEA](https://www.jetbrains.com/idea/) from VS Code—with optional line number for the current file.

## Features

- **Open Current File in IntelliJ IDEA** – Opens the active editor file in IntelliJ at the current line (Command Palette: `Open Current File in IntelliJ IDEA`).
- **Open Project in IntelliJ IDEA** – Opens the first workspace folder as a project in IntelliJ (Command Palette: `Open Project in IntelliJ IDEA`).

## Requirements

- **IntelliJ IDEA** with the **command-line launcher** installed.

### Setting up the command-line launcher

1. Open IntelliJ IDEA.
2. Go to **Tools → Create Command-line Launcher...**
3. Accept the default (e.g. `/usr/local/bin/idea` on macOS) or choose a path that is on your `PATH`.

After this, the `idea` command will be available in the terminal and used by this extension by default.

## Extension Settings

| Setting | Description | Default |
|--------|-------------|---------|
| `openInIntellij.executablePath` | Path to the IntelliJ launcher executable. Use if `idea` is not on your `PATH` (e.g. `/usr/local/bin/idea` or `C:\Program Files\JetBrains\IntelliJ IDEA\bin\idea64.exe`). | `idea` |

## Author

**Aurobindo Mondal** – [GitHub @aurobindoc](https://github.com/aurobindoc) · aurobindoc1991@gmail.com

## Publishing

To publish to the [VS Code Marketplace](https://marketplace.visualstudio.com/):

1. **Create a publisher** (once) at [marketplace.visualstudio.com/manage](https://marketplace.visualstudio.com/manage) with ID `aurobindoc` (or your chosen ID; update `publisher` in `package.json` to match).

2. **Create a Personal Access Token** with **Marketplace (Publish)** scope in [Azure DevOps](https://dev.azure.com) and use it when publishing.

3. **Package and publish:**
   ```bash
   npm install
   npm run package   # creates .vsix
   npx vsce publish  # or: npx vsce publish -p <YOUR_PAT>
   ```

See [Publishing Extensions](https://code.visualstudio.com/api/working-with-extensions/publishing-extension) for full steps.

## License

MIT
