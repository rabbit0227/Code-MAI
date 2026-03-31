import * as vscode from 'vscode';

export class SidebarProvider implements vscode.WebviewViewProvider {
  _view?: vscode.WebviewView;

  constructor(private readonly _extensionUri: vscode.Uri) {}

	public resolveWebviewView(webviewView: vscode.WebviewView) {
		this._view = webviewView;

		webviewView.webview.options = {
		enableScripts: true,
		localResourceRoots: [
			this._extensionUri,
			vscode.Uri.joinPath(this._extensionUri, 'media'),
			vscode.Uri.joinPath(this._extensionUri, 'media', 'icon')
			],
		};

    	webviewView.webview.html = this._getHtmlForWebview(webviewView.webview);
	}

	private _getHtmlForWebview(webview: vscode.Webview) {
	// 1. Point to the PNG instead of the SVG
		const imageUri = webview.asWebviewUri(
			vscode.Uri.joinPath(this._extensionUri, 'media', 'icon', 'MAI.svg')
		);

		const nonce = getNonce();

		return `<!DOCTYPE html>
		<html lang="en">
		<head>
			<meta charset="UTF-8">
			<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src ${webview.cspSource} https:; style-src ${webview.cspSource}; script-src 'nonce-${nonce}';">
			<meta name="viewport" content="width=device-width, initial-scale=1.0">
			<style>
				body { 
					font-family: var(--vscode-font-family); 
					text-align: center; 
					padding: 20px; 
					color: var(--vscode-foreground);
					background-color: transparent;
				}
				.mai-img { 
					width: 180px; 
					height: auto; 
					border-radius: 10px;
					margin-top: 20px;
				}
			</style>
		</head>
		<body>
			<img src="${imageUri}" class="mai-img" alt="MAI Face" />
			<h3>MAI is Watching</h3>
			<p>"Ready to crush some code, Ace?"</p>
		</body>
		</html>`;
	}
}
function getNonce() {
    let text = '';
    const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    for (let i = 0; i < 32; i++) {
        text += possible.charAt(Math.floor(Math.random() * possible.length));
    }
    return text;
}