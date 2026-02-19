// The module 'vscode' contains the VS Code extensibility API
import * as vscode from 'vscode';
import { spawn } from 'child_process';

const IDEA_EXECUTABLE_KEY = 'openInIntellij.executablePath';
const DEFAULT_IDEA_CMD = 'idea';

function getIdeaExecutable(): string {
	const config = vscode.workspace.getConfiguration();
	const configured = config.get<string>(IDEA_EXECUTABLE_KEY);
	if (configured && configured.trim().length > 0) {
		return configured.trim();
	}
	return DEFAULT_IDEA_CMD;
}

function openInIntellij(args: string[]): Thenable<void> {
	const ideaCmd = getIdeaExecutable();
	return new Promise((resolve, reject) => {
		const child = spawn(ideaCmd, args, {
			detached: true,
			stdio: 'ignore',
		});
		child.on('error', (err) => {
			vscode.window.showErrorMessage(
				`Open in IntelliJ: failed to run "${ideaCmd}". Install the command-line launcher in IntelliJ (Tools > Create Command-line Launcher) or set "${IDEA_EXECUTABLE_KEY}".`
			);
			reject(err);
		});
		child.unref();
		resolve();
	});
}

export function activate(context: vscode.ExtensionContext) {
	const openFileDisposable = vscode.commands.registerCommand(
		'open-in-intellij.openFile',
		async () => {
			const editor = vscode.window.activeTextEditor;
			if (!editor) {
				vscode.window.showWarningMessage('Open in IntelliJ: No active editor.');
				return;
			}
			const filePath = editor.document.uri.fsPath;
			const line = editor.selection.active.line + 1;
			const args = line > 0 ? ['--line', String(line), filePath] : [filePath];
			await openInIntellij(args);
		}
	);

	const openProjectDisposable = vscode.commands.registerCommand(
		'open-in-intellij.openProject',
		async () => {
			const folder = vscode.workspace.workspaceFolders?.[0];
			if (!folder) {
				vscode.window.showWarningMessage('Open in IntelliJ: No workspace folder open.');
				return;
			}
			const projectPath = folder.uri.fsPath;
			await openInIntellij([projectPath]);
		}
	);

	context.subscriptions.push(openFileDisposable, openProjectDisposable);
}

export function deactivate() {}
