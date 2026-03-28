import * as vscode from 'vscode';

export class SidebarProvider implements vscode.WebviewViewProvider {
  _view?: vscode.WebviewView;

  constructor(private readonly _extensionUri: vscode.Uri) {}

  public resolveWebviewView(webviewView: vscode.WebviewView) {
    this._view = webviewView;

    webviewView.webview.options = {
      enableScripts: true,
      localResourceRoots: [this._extensionUri],
    };

    webviewView.webview.html = this._getHtmlForWebview(webviewView.webview);
  }

  private _getHtmlForWebview(webview: vscode.Webview) {
    return `<!DOCTYPE html>
			<html lang="en">
			<head>
				<meta charset="UTF-8">
				<meta name="viewport" content="width=device-width, initial-scale=1.0">
				<style>
					body { font-family: sans-serif; text-align: center; padding: 20px; }
					.mai-face { font-size: 50px; margin-bottom: 10px; }
				</style>
			</head>
			<body>
				<div class="mai-face"> ( •⌄• ) </div>
				<h3>MAI is Watching</h3>
				<p>Ready to crush some code, Ace?</p>
			</body>
			</html>`;
  }
}