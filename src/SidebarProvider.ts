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
        const config = vscode.workspace.getConfiguration('code-mai');
        const nickname = config.get<string>('nickname') || 'Developer';
        const imageUri = webview.asWebviewUri(vscode.Uri.joinPath(this._extensionUri, 'media', 'icon', 'MAI.svg'));
        const nonce = getNonce();

        return `<!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
                body { 
                    font-family: var(--vscode-font-family); 
                    text-align: center; 
                    padding: 20px; 
                    color: var(--vscode-foreground);
                    display: flex; flex-direction: column; align-items: center;
                }

                @keyframes bounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-15px); }
                }

                .mai-img { 
                    width: 180px; height: auto; margin-top: 20px;
                    animation: bounce 3s ease-in-out infinite; /* THIS ENABLES THE BOUNCE */
                }

                .message-container { margin-top: 20px; min-height: 100px; }
                .emoji { font-size: 50px; display: block; margin-bottom: 10px; }
                .status-text { font-style: italic; font-size: 1.1em; }
            </style>
        </head>
        <body>
            <img src="${imageUri}" class="mai-img" />
            
            <div class="message-container">
                <span id="emoji" class="emoji"></span>
                <div id="status-text" class="status-text">"Ready to crush some code, ${nickname}?"</div>
            </div>

            <script nonce="${nonce}">
                const statusText = document.getElementById('status-text');
                const emojiDisplay = document.getElementById('emoji');

                window.addEventListener('message', event => {
                    const message = event.data;
                    if (message.type === 'updateState') {
                        if (message.value === 'error') {
							emojiDisplay.innerText = "💢😡";
							statusText.innerText = "FIX IT NOW!";
						} else if (message.value === 'success') {
							emojiDisplay.innerText = "👏✨";
							statusText.innerText = "Much better, ${nickname}.";
						} else {
							// IDLE MODE (Empty file)
							emojiDisplay.innerText = "😴"; 
							statusText.innerText = "Write something, ${nickname}... I'm bored.";
						}
                    }
                });
            </script>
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