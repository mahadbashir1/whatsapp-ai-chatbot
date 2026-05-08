require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const twilio = require('twilio');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

// Initialize Twilio Client
const twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

// Initialize Gemini Client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: 'gemini-2.5-flash',
  systemInstruction: "You are a friendly and helpful WhatsApp bot. You understand both English and Roman Urdu. Always respond in a warm, conversational, and polite tone. If the user speaks in Roman Urdu, reply in Roman Urdu. If they speak in English, reply in English. Keep answers concise as it is a WhatsApp chat. Don't use heavy markdown since WhatsApp formatting is limited."
});

app.post('/webhook', async (req, res) => {
  const incomingMsg = req.body.Body;
  const senderId = req.body.From; // e.g., 'whatsapp:+1234567890'

  console.log(`Received message from ${senderId}: ${incomingMsg}`);

  try {
    // Get response from Gemini
    const result = await model.generateContent(incomingMsg);
    const aiResponse = result.response.text();

    console.log(`AI Response: ${aiResponse}`);

    // Send the response back via Twilio using the MessagingResponse TwiML
    // Alternatively, we could use the twilioClient.messages.create, but TwiML is easiest for webhooks
    const twiml = new twilio.twiml.MessagingResponse();
    twiml.message(aiResponse);

    res.writeHead(200, { 'Content-Type': 'text/xml' });
    res.end(twiml.toString());

  } catch (error) {
    console.error('Error generating AI response:', error);
    
    // Fallback response if AI fails
    const twiml = new twilio.twiml.MessagingResponse();
    twiml.message("Oops, mujhe samajh nahi aaya! (I couldn't process that right now). Please try again later.");
    res.writeHead(200, { 'Content-Type': 'text/xml' });
    res.end(twiml.toString());
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`WhatsApp bot server is running on port ${PORT}`);
});
