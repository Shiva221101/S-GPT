import OpenAI from 'openai';

// Initialize Groq for text generation
const groq = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_BASE_URL || 'https://api.groq.com/openai/v1',
});

// Text generation using Groq (Free)
export async function generateTextResponse(messages) {
  try {
    console.log('Generating text response with Groq...');
    
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile", // Groq's best free model
      messages: messages,
      temperature: 0.7,
      max_tokens: 1024,
    });
    
    console.log('Response generated successfully');
    return completion.choices[0].message.content;
  } catch (error) {
    console.error('Text Generation Error:', error);
    
    if (error.status === 401) {
      throw new Error('Invalid API key. Please check your Groq API key.');
    } else if (error.status === 429) {
      throw new Error('Rate limit exceeded. Please try again later.');
    } else {
      throw new Error('Failed to generate response: ' + error.message);
    }
  }
}

// Image generation using Pollinations.ai (Completely Free, No API Key)
export async function generateImage(prompt) {
  try {
    console.log('Generating image for prompt:', prompt);
    
    // Option 1: Pollinations.ai - Free, no API key needed
    const encodedPrompt = encodeURIComponent(prompt);
    const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&nologo=true&seed=${Date.now()}`;
    
    // Return the image URL
    return imageUrl;
    
    // Option 2: If you want to download and return as base64 (uncomment if needed)
    /*
    const response = await fetch(imageUrl);
    const buffer = await response.arrayBuffer();
    const base64 = Buffer.from(buffer).toString('base64');
    return `data:image/png;base64,${base64}`;
    */
    
  } catch (error) {
    console.error('Image Generation Error:', error);
    throw new Error('Failed to generate image: ' + error.message);
  }
}