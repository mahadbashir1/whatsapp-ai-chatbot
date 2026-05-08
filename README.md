# 🤖 WhatsApp AI Chatbot

A smart WhatsApp chatbot powered by **Google Gemini 2.5 Flash** and **Twilio**, capable of understanding and responding in both **English** and **Roman Urdu**. The bot delivers warm, conversational replies tailored to the language the user speaks in.

---

## ✨ Features

- **Bilingual Support** — Automatically detects whether the user is chatting in English or Roman Urdu and responds in the same language.
- **AI-Powered Responses** — Uses Google's Gemini 2.5 Flash model for intelligent, context-aware replies.
- **Conversational Tone** — Configured with a custom system prompt to keep responses friendly, concise, and WhatsApp-appropriate (minimal markdown).
- **WhatsApp Integration** — Seamlessly integrates with WhatsApp via the Twilio API using webhook-based messaging.
- **Graceful Error Handling** — Provides a bilingual fallback message if the AI service is temporarily unavailable.
- **Easy Configuration** — All credentials and settings managed through environment variables.

---

## 🏗️ Architecture

```
User sends WhatsApp message
        │
        ▼
   Twilio Cloud
        │  (forwards to webhook)
        ▼
   Express Server (/webhook)
        │
        ▼
   Google Gemini 2.5 Flash
        │  (generates AI response)
        ▼
   TwiML Response → Twilio → WhatsApp
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **Node.js** | Runtime environment |
| **Express.js** | HTTP server & webhook handler |
| **Twilio SDK** | WhatsApp messaging integration |
| **Google Generative AI SDK** | Gemini 2.5 Flash for AI responses |
| **dotenv** | Environment variable management |
| **body-parser** | Request body parsing middleware |

---

## 📋 Prerequisites

Before you begin, ensure you have the following:

- [Node.js](https://nodejs.org/) (v18 or later)
- A [Twilio Account](https://www.twilio.com/) with WhatsApp Sandbox enabled
- A [Google AI Studio](https://aistudio.google.com/) API key (for Gemini)
- [ngrok](https://ngrok.com/) or a similar tunneling tool (for local development)

---

## 🚀 Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/mahadbashir1/whatsapp-ai-chatbot.git
cd whatsapp-ai-chatbot
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root (use `.env.example` as a reference):

```bash
cp .env.example .env
```

Then fill in your credentials:

```env
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
GEMINI_API_KEY=your_gemini_api_key
PORT=3000
```

### 4. Start the Server

```bash
node server.js
```

You should see:

```
WhatsApp bot server is running on port 3000
```

### 5. Expose Your Local Server

Use ngrok to create a public URL for your local server:

```bash
ngrok http 3000
```

### 6. Configure the Twilio Webhook

1. Go to the [Twilio Console](https://console.twilio.com/)
2. Navigate to **Messaging** → **Try it out** → **Send a WhatsApp message**
3. In the Sandbox settings, set the **"When a message comes in"** webhook URL to:
   ```
   https://your-ngrok-url.ngrok.io/webhook
   ```
4. Set the HTTP method to **POST**

### 7. Start Chatting!

Send a message to your Twilio WhatsApp Sandbox number and the bot will respond using AI.

---

## 📁 Project Structure

```
whatsapp-ai-chatbot/
├── server.js          # Main application — Express server, Twilio webhook, Gemini integration
├── package.json       # Project metadata and dependencies
├── .env.example       # Template for environment variables
├── .gitignore         # Files excluded from version control
└── README.md          # Project documentation
```

---

## 💬 How It Works

1. **User sends a WhatsApp message** to the Twilio Sandbox number.
2. **Twilio forwards** the message to the `/webhook` endpoint on the Express server.
3. The server extracts the message body and passes it to the **Gemini 2.5 Flash** model.
4. Gemini generates a response based on the system instruction (bilingual, friendly, concise).
5. The response is wrapped in **TwiML** (Twilio Markup Language) and sent back to the user on WhatsApp.
6. If the AI call fails, a **bilingual fallback message** is returned instead.

---

## 🔧 Configuration

The bot's personality and behavior are defined by the system instruction in `server.js`:

> *"You are a friendly and helpful WhatsApp bot. You understand both English and Roman Urdu. Always respond in a warm, conversational, and polite tone. If the user speaks in Roman Urdu, reply in Roman Urdu. If they speak in English, reply in English. Keep answers concise as it is a WhatsApp chat. Don't use heavy markdown since WhatsApp formatting is limited."*

You can customize this prompt to change the bot's tone, language support, or behavior.

---

## 📝 License

This project is licensed under the [ISC License](https://opensource.org/licenses/ISC).

---

## 🙋‍♂️ Author

**Mahad Bashir** — [@mahadbashir1](https://github.com/mahadbashir1)
