
import express from 'express';
import { getGeminiResponse } from '../gemini.js';

const router = express.Router();

router.post('/', async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "Prompt is required" });
  }

  try {
    const text = await getGeminiResponse(prompt);
    res.json({ response: text });
  } catch (error) {
    res.status(500).json({ error: "Failed to process AI request" });
  }
});

export default router;
