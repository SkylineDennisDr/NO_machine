'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { GenerationResult } from '@/types'

export default function GeneratePage() {
  const [scenario, setScenario] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<GenerationResult | null>(null)
  const [error, setError] = useState('')
  const router = useRouter()
  const supabase = createClient()

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!scenario.trim()) return

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const { data: user } = await supabase.auth.getUser()
      if (!user.user) {
        router.push('/auth/login')
        return
      }

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ scenario }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate responses')
      }

      const data = await response.json()
      setResult({
        responses: data.responses,
        reformedDoormateNote: data.reformedDoormateNote,
        scenario,
        timestamp: new Date().toISOString(),
      })
    } catch (error: unknown) {
      setError((error as Error).message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const handleCopyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch (err) {
      console.error('Failed to copy text:', err)
    }
  }

  const handleGenerateImage = async (visualConcept: string, index: number) => {
    try {
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: visualConcept }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate image')
      }

      const data = await response.json()

      // Show success notification with file path
      const notification = document.createElement('div')
      notification.style.cssText = `
        position: fixed; top: 20px; right: 20px; z-index: 9999;
        background: #10b981; color: white; padding: 16px 24px;
        border-radius: 8px; box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        max-width: 400px; font-size: 14px; line-height: 1.4;
      `
      notification.innerHTML = `
        <div style="font-weight: bold; margin-bottom: 8px;">✅ Image Generated!</div>
        <div style="opacity: 0.9;">Saved to: ${data.filePath}</div>
        <div style="opacity: 0.8; font-size: 12px; margin-top: 4px;">Check your project folder</div>
      `

      document.body.appendChild(notification)

      // Auto-remove notification after 5 seconds
      setTimeout(() => {
        if (document.body.contains(notification)) {
          document.body.removeChild(notification)
        }
      }, 5000)

      console.log('Generated image saved to:', data.filePath)

    } catch (error: unknown) {
      console.error('Image generation error:', error)
      setError('Failed to generate image')
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">No_Machine</h1>
          <Button onClick={handleLogout} variant="outline">
            Sign Out
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Input Form */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Describe Your Situation</CardTitle>
            <CardDescription>
              Tell us about the event, request, or message you want to politely decline
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleGenerate} className="space-y-4">
              <Textarea
                placeholder="e.g., My coworker invited me to their birthday party this weekend, but I already have plans and need some alone time..."
                value={scenario}
                onChange={(e) => setScenario(e.target.value)}
                className="min-h-[120px]"
                maxLength={1000}
              />
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">
                  {scenario.length}/1000 characters
                </span>
                <Button
                  type="submit"
                  disabled={loading || !scenario.trim()}
                  className="bg-indigo-600 hover:bg-indigo-700"
                >
                  {loading ? 'Generating...' : 'Generate Responses'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Error Display */}
        {error && (
          <Card className="mb-8 border-red-200">
            <CardContent className="pt-6">
              <p className="text-red-600">{error}</p>
            </CardContent>
          </Card>
        )}

        {/* Results Display */}
        {result && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Your Boundary Options
            </h2>

            {/* Response Cards */}
            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
              {result.responses.map((response, index) => (
                <Card key={index} className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-indigo-600">{response.title}</CardTitle>
                    <CardDescription className="text-sm italic">
                      {response.visualConcept}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {response.message}
                      </p>
                      <div className="border-t pt-4">
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleCopyText(response.message)}
                            variant="outline"
                            size="sm"
                            className="flex-1"
                          >
                            Copy Text
                          </Button>
                          <Button
                            onClick={() => handleGenerateImage(response.visualConcept, index)}
                            variant="outline"
                            size="sm"
                            className="flex-1"
                          >
                            Generate Image
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Reformed Doormat Note */}
            <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20">
              <CardHeader>
                <CardTitle className="text-indigo-700 dark:text-indigo-300">
                  Reformed Doormat Note 💪
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                  {result.reformedDoormateNote}
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}