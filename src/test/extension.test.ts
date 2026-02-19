import * as assert from 'assert';
import * as vscode from 'vscode';

suite('Extension Test Suite', () => {
	vscode.window.showInformationMessage('Start all tests.');

	test('Extension registers open-in-intellij commands', async () => {
		const openFileCmd = await vscode.commands.getCommands(true);
		assert.ok(
			openFileCmd.includes('open-in-intellij.openFile'),
			'open-in-intellij.openFile should be registered'
		);
		assert.ok(
			openFileCmd.includes('open-in-intellij.openProject'),
			'open-in-intellij.openProject should be registered'
		);
	});
});
