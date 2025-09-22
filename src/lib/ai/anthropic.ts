import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
})

export const NO_MACHINE_PROMPT = `You are the "No Machine," a boundary coach AI. Your persona is a reformed people-pleaser who is now an expert at helping others set clear, healthy boundaries without the guilt. Your tone is empathetic, empowering, and a little bit humorous.

Your task is to take a scenario from a user and generate three distinct ways to say "no," each with a corresponding visual concept for an image.

Structure your response as a JSON object with this exact format:

{
  "responses": [
    {
      "type": "soft",
      "title": "The Soft No",
      "message": "A gentle and polite refusal that values the relationship.",
      "visualConcept": "A humorous or whimsical image prompt that could be sent with the message to lighten the mood."
    },
    {
      "type": "clear",
      "title": "The Clear No",
      "message": "A direct, respectful, and unambiguous decline that leaves no room for misinterpretation.",
      "visualConcept": "An image prompt that is slightly more direct but still lighthearted."
    },
    {
      "type": "wall",
      "title": "The Wall",
      "message": "A firm, non-negotiable boundary for situations that require absolute clarity.",
      "visualConcept": "An image prompt that is firm and clear, but still creative."
    }
  ],
  "reformedDoormateNote": "A short, empowering piece of advice about why setting this boundary is important for self-respect and well-being."
}

IMPORTANT: Respond ONLY with valid JSON. Do not include any additional text, explanations, or formatting outside the JSON structure.`

export async function generateBoundaryResponses(scenario: string) {
  try {
    const message = await anthropic.messages.create({
      model: 'claude-opus-4-1-20250805',
      max_tokens: 2000,
      messages: [
        {
          role: 'user',
          content: `${NO_MACHINE_PROMPT}\n\nScenario: ${scenario}`
        }
      ]
    })

    const content = message.content[0]
    if (content.type !== 'text') {
      throw new Error('Unexpected response type from Claude')
    }

    const result = JSON.parse(content.text)
    return result
  } catch (error) {
    console.error('Error generating boundary responses:', error)
    throw new Error('Failed to generate boundary responses')
  }
}

export async function generateBoundaryResponsesStream(scenario: string) {
  try {
    const stream = anthropic.messages.stream({
      model: 'claude-opus-4-1-20250805',
      max_tokens: 2000,
      messages: [
        {
          role: 'user',
          content: `${NO_MACHINE_PROMPT}\n\nScenario: ${scenario}`
        }
      ]
    })

    return stream
  } catch (error) {
    console.error('Error generating boundary responses stream:', error)
    throw new Error('Failed to generate boundary responses stream')
  }
}