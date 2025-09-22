import { GoogleGenerativeAI } from '@google/generative-ai'
import { promises as fs } from 'fs'
import path from 'path'

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY!)

export async function generateImage(prompt: string): Promise<string> {
  try {
    // For now, let's use a placeholder image generation approach
    // until Google AI Studio's Imagen 3 is directly accessible

    // Generate a more detailed description using Gemini
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" })

    const result = await model.generateContent(`
      Create a detailed, professional image description for this concept: "${prompt}"

      The image should be:
      - Professional and business-appropriate
      - Clean, minimalist design
      - Soft, friendly colors
      - Suitable for communication about setting boundaries
      - Modern and approachable style

      Return only the detailed visual description, no other text.
    `)

    const response = await result.response
    const imageDescription = response.text()

    // For now, return a placeholder that includes the enhanced description
    // In a real implementation, this would be sent to an image generation service

    console.log('Enhanced image prompt:', imageDescription)

    // Return a placeholder image URL for now
    // You could replace this with a call to another image service like:
    // - DALL-E via OpenAI
    // - Midjourney API
    // - Stable Diffusion
    return await generateSimpleImage(prompt)

  } catch (error) {
    console.error('Error generating image with Google AI:', error)

    // Fallback to simple placeholder if Google AI is overloaded
    console.log('Using fallback image generation...')
    return await generateSimpleImage(prompt)
  }
}

// Simple fallback image generation without external API calls
export async function generateSimpleImage(prompt: string): Promise<string> {
  // Create a nice placeholder image with the concept
  const colors = ['6366f1', '8b5cf6', '06b6d4', '10b981', 'f59e0b', 'ec4899', '8b5cf6']
  const randomColor = colors[Math.floor(Math.random() * colors.length)]

  // Create a more descriptive text for the image
  const shortPrompt = `Boundary Image: ${prompt.substring(0, 20)}${prompt.length > 20 ? '...' : ''}`

  // Use a different, more reliable placeholder service
  return `https://placehold.co/600x600/${randomColor}/white?text=${encodeURIComponent(shortPrompt)}&font=roboto`
}

export async function saveImageToDisk(imageUrl: string, prompt: string): Promise<string> {
  try {
    // Create images directory if it doesn't exist
    const imagesDir = path.join(process.cwd(), 'generated-images')
    await fs.mkdir(imagesDir, { recursive: true })

    // Generate a safe filename from the prompt
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
    const safePrompt = prompt.substring(0, 50).replace(/[^a-zA-Z0-9\s-]/g, '').replace(/\s+/g, '-')
    const filename = `boundary-${timestamp}-${safePrompt}.png`
    const filePath = path.join(imagesDir, filename)

    // Fetch the image data
    const response = await fetch(imageUrl)
    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.statusText}`)
    }

    const arrayBuffer = await response.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Save to disk
    await fs.writeFile(filePath, buffer)

    console.log('Image saved successfully to:', filePath)
    return filePath
  } catch (error) {
    console.error('Error saving image to disk:', error)
    throw error
  }
}