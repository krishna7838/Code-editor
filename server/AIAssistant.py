import os
from dotenv import load_dotenv
from ai21 import AI21Client
from ai21.models.chat import ChatMessage
from flask import Flask, request, jsonify
from flask_cors import CORS

# Initialize Flask and CORS once
app = Flask(__name__)
CORS(app)

# Load environment variables
load_dotenv(override=True)

# Initialize AI21 client
api_key = os.getenv("AI21_API_KEY")
client = AI21Client(api_key=api_key)

@app.route("/ai21", methods=["POST"])
def ai21_route():
    data = request.get_json()
    user_input = data.get("prompt") or data.get("user_input", "")
    user_input = user_input.strip()


    if not user_input:
        return jsonify({"error": "Prompt is required"}), 400

    system_message = (
    "You're a support engineer in a SaaS company. "
    "Use proper syntax formatting. Respond using clean markdown with proper line breaks, indentation, and code blocks "
    "when you provide code."
)


    messages = [
        ChatMessage(content=system_message, role="system"),
        ChatMessage(content=user_input, role="user")
    ]

    try:
        chat_completions = client.chat.completions.create(
            model="jamba-large-1.7",
            messages=messages,
            temperature=0.2,
            maxTokens=500
        )
        answer = chat_completions.choices[0].message.content
        return jsonify({"reply": answer})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(port=5000)
