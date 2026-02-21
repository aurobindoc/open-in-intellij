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

## Publishing to the VS Code Marketplace

To publish so everyone can install your extension from the Marketplace:

### 1. Create a publisher (one-time)

- Go to **[marketplace.visualstudio.com/manage](https://marketplace.visualstudio.com/manage)**.
- Sign in with the same Microsoft account you use for VS Code / Azure.
- Click **Create Publisher**, then fill in:

| Field | What to enter |
|-------|----------------|
| **Publisher ID** | `aurobindoc` *(must match `publisher` in `package.json`; cannot be changed later)* |
| **Name** | `Aurobindo Mondal` *(displayed on the Marketplace)* |
| **Logo** | *(optional)* A square image (e.g. 128×128 or 256×256) for your publisher profile |
| **Short description** | *(optional)* e.g. `Open source VS Code extensions by Aurobindo Mondal` |
| **Website** | *(optional)* e.g. `https://github.com/aurobindoc` |
| **Contact** | *(optional)* `aurobindoc1991@gmail.com` *(for Marketplace notifications)* |

- Save. You only need to do this once.

### 2. Get a Personal Access Token (PAT)

- Go to **[dev.azure.com](https://dev.azure.com)** and sign in with the same Microsoft account.
- Click your user icon (top right) → **Personal access tokens** → **+ New Token**.
- Name it (e.g. "VS Code Publish"), set expiration if you want.
- Under **Scopes**, choose **Custom defined** and enable **Marketplace (Publish)**.
- Create the token and **copy it** (you won’t see it again).

### 3. Publish the extension

From the extension folder:

```bash
npm install
npm run package          # builds and creates .vsix (optional, to test)
npx vsce publish -p YOUR_PAT
```

Replace `YOUR_PAT` with the token from step 2. On first run, `vsce` may prompt for the token if you omit `-p`.

### 4. After publishing

- The extension will appear at  
  `https://marketplace.visualstudio.com/items?itemName=aurobindoc.open-in-intellij`
- Users can install it from the Extensions view by searching **Open in IntelliJ IDEA** or **aurobindoc.open-in-intellij**.

To release updates: bump `version` in `package.json`, then run `npx vsce publish -p YOUR_PAT` again.

## License

MIT
