# 🎯 Code-MAI: Your AI Hype-Man

Code-MAI is a proactive VS Code companion designed to keep developers locked in. Built specifically with **Python DSA** in mind, MAI doesn't just sit there—she watches your diagnostics, roasts your nested loops, and celebrates your "Clutch" moments with confetti and memes.

**Status:** 🚧 Phase 1 Alpha: Gemini API Integration & Python Diagnostics

## 🚀 Core Features

* **Proactive Roasting:** Intercepts VS Code "red squiggles" to give you instant feedback.
* **Hype Engine:** Visual rewards (Confetti/GIFs) when you clear errors or pass tests.
* **DSA Guide:** Specialized logic to detect $O(n^2)$ complexity and suggest optimizations.

## 🛠️ Prerequisites

To run Code-MAI in development mode, you'll need:
* **Node.js** (v24.14.1+)
* **VS Code** (1.90.0+)
* **Python 3.10+** (for real-time code analysis)
* **Gemini API Key** (Get one at [Google AI Studio](https://aistudio.google.com/))

## 🛠️ Installation (Alpha)
1. Clone the repo: `git clone https://github.com/your-user/code-mai.git`
2. Install dependencies: `npm install` and `pip install -r requirements.txt`
3. Set up your `.env` file with `GEMINI_API_KEY`.
4. Press `F5` in VS Code to launch the Extension Development Host.

## ⚙️ Extension Settings
* `code-mai.enable`: Enable/disable MAI's roasting features.
* `code-mai.apiKey`: Your Gemini API Key for AI-powered feedback.

## 🚧 Known Issues
* This is a **Beta** version. Currently optimized for Python; support for other languages coming soon.

## 📝 Release Notes
### 1.0.0
* Initial birth of MAI.
* Added basic diagnostic listener for Python.

---

Developed & Maintained by Anthony Barrameda Tsangarides 