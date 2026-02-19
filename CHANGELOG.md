# Changelog

All notable changes to the "Open in IntelliJ IDEA" extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [0.0.1] - 2025-02-19

### Added

- **Open Current File in IntelliJ IDEA** – Command to open the active editor file in IntelliJ at the current line (`idea --line <n> <file>`).
- **Open Project in IntelliJ IDEA** – Command to open the workspace folder in IntelliJ (`idea <folder>`).
- Setting `openInIntellij.executablePath` to customize the path to the IntelliJ launcher (default: `idea`).
- On-demand activation: extension activates only when one of its commands is run.
