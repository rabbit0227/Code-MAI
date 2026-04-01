// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';
import { SidebarProvider } from './SidebarProvider';


let lastErrorCount = 0;

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export async function activate(context: vscode.ExtensionContext) {
	console.log('MAI: is now active!');

	const config = vscode.workspace.getConfiguration('code-mai');
		let nickname = config.get<string>('nickname');
	

		if (!nickname || nickname === 'Developer') {
			const inputName = await vscode.window.showInputBox({
				placeHolder: "What should I call you, Dude?",
				prompt: "MAI needs to know who she's talking to.",
				ignoreFocusOut: true
			});

			if (inputName) {
				nickname = inputName;
				await config.update('nickname', nickname, vscode.ConfigurationTarget.Global);
				vscode.window.showInformationMessage(`MAI: Nice to meet you, ${nickname}! Let's crush those errors together!`);
			}
		}

	let idleTimer: NodeJS.Timeout | undefined;
	const diagnosticListener = vscode.languages.onDidChangeDiagnostics((e) => {
		
		const activeEditor = vscode.window.activeTextEditor;
		if (!activeEditor) return;

		if (idleTimer) {
			clearTimeout(idleTimer);
		}

		const content = activeEditor.document.getText().trim();
		const diagnostics = vscode.languages.getDiagnostics(activeEditor.document.uri);
		const errors = diagnostics.filter(d => d.severity === vscode.DiagnosticSeverity.Error);

		let state = 'idle'; // Default: just watching

		if (errors.length > 0) {
			state = 'error';
		} else if (content.length > 0) {
			state = 'success';

			idleTimer = setTimeout(() => {
				sidebarProvider._view?.webview.postMessage({ 
					type: 'updateState', 
					value: 'idle' 
				});
			}, 10000); // 10000ms = 10 seconds
		}

		sidebarProvider._view?.webview.postMessage({ 
			type: 'updateState', 
			value: state 
		});


		
		for (const uri of e.uris) {
			const diagnostics = vscode.languages.getDiagnostics(uri);

			const currentErrors = diagnostics.filter(d => d.severity === vscode.DiagnosticSeverity.Error).length;

			if (currentErrors > lastErrorCount) {
				vscode.window.setStatusBarMessage(
					`MAI: ${nickname}, another one? Fix it.`,
					3000
				);
			}
			else if (currentErrors === 0 && lastErrorCount > 0) {
				vscode.window.setStatusBarMessage(
					`🎉 MAI: CLUTCH! Nice fix, ${nickname}! Keep that streak going!`,
					3000
				);
				// Trigger a confetti animation
			}
			lastErrorCount = currentErrors;
		}
	});

	context.subscriptions.push(diagnosticListener);
	// The command has been defined in the package.json file
	// Now provide the implementation of the command with registerCommand
	// The commandId parameter must match the command field in package.json
	const disposable = vscode.commands.registerCommand('code-mai.statusCheck', () => {
		// The code you place here will be executed every time your command is executed
		// Display a message box to the user
		const config = vscode.workspace.getConfiguration('code-mai');
		const nickname = config.get<string>('nickname') || 'Developer';

		// Ask MAI to give you a vibe check
		if (lastErrorCount === 0) {
			vscode.window.showInformationMessage(`MAI: You're doing okay, ${nickname}. No red squiggles... for now.`);
		} else {
			vscode.window.showInformationMessage(`MAI: ${lastErrorCount} errors, ${nickname}. Stop slacking and fix them.`);
		}
	});

	const sidebarProvider = new SidebarProvider(context.extensionUri);
	context.subscriptions.push(
		vscode.window.registerWebviewViewProvider('code-mai.view', sidebarProvider)
	);

	
}

// This method is called when your extension is deactivated
export function deactivate() {}
