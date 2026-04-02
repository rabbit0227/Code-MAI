import os
import sys
import json
from dotenv import load_dotenv
from google import genai

# Load environment variables from .env
load_dotenv()

def get_mai_response(error_type, error_msg, api_key=None):
    # 1. Determine the Key (Priority: Argument > .env)
    final_key = api_key or os.getenv("GEMINI_API_KEY")

    # 2. OFFLINE MODE (No Key found)
    if not final_key or final_key == "undefined":
        local_reactions = {
            "IndentationError": "📐 Fix your tabs! MAI is losing her mind. 😤",
            "SyntaxError": "❌ That's not even Python... it's a disaster. 💀",
            "NameError": "🔍 Who is this variable? MAI doesn't know her. 🤨"
        }
        return {
            "mode": "offline",
            "text": local_reactions.get(error_type, "MAI is speechless. Just... fix it. 😐")
        }

    # 3. ONLINE MODE (AI Roast)
    try:
        # Initialize the 2026 GenAI Client
        client = genai.Client(api_key=final_key)
        prompt = f"The user has a {error_type}: {error_msg}. Give a 1-sentence anime-style roast."
        
        response = client.models.generate_content(
            model="gemini-3.1-flash-lite-preview", 
            contents=prompt
        )
        return {"mode": "online", "text": response.text}
    except Exception as e:
        if "429" in str(e):
            return {
                "mode": "error",
                "text": "MAI is tired of your mistakes (Rate Limit). Fix this youself: 😤"
            }
        return {"mode": "error", "text": f"MAI is sleepy... (API Error: {str(e)})"}

if __name__ == "__main__":
    # Test call: python bridge.py "SyntaxError" "invalid syntax"
    err_type = sys.argv[1] if len(sys.argv) > 1 else "Unknown"
    err_msg = sys.argv[2] if len(sys.argv) > 2 else ""
    user_key = sys.argv[3] if len(sys.argv) > 3 else None
    
    result = get_mai_response(err_type, err_msg, user_key)
    print(json.dumps(result))