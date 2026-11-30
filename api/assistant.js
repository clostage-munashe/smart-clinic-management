const MAX_MESSAGE_LENGTH = 2000

function sendJson(res, status, payload) {
  res.status(status).setHeader('Cache-Control', 'no-store')
  return res.json(payload)
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return sendJson(res, 405, { error: 'Use POST to send a message.' })
  }

  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : ''
  if (!message) return sendJson(res, 400, { error: 'A message is required.' })
  if (message.length > MAX_MESSAGE_LENGTH) return sendJson(res, 413, { error: 'Message is too long.' })

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) return sendJson(res, 503, { error: 'The assistant is not configured. Add GEMINI_API_KEY to the Vercel project environment variables.' })

  const model = process.env.GEMINI_MODEL || 'gemini-3.8-flash'
  const fallbackModel = process.env.GEMINI_FALLBACK_MODEL || 'gemini-3.5-flash-lite'
  const models = [...new Set([model, fallbackModel])]
  try {
    let lastStatus = 0
    let lastCode = 'unknown_error'
    for (let index = 0; index < models.length; index += 1) {
      const activeModel = models[index]
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(activeModel)}:generateContent`, {
        method: 'POST',
        headers: { 'x-goog-api-key': apiKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: 'You are Smart Clinic’s general platform assistant. Answer questions about using the app and general clinic operations. Do not diagnose, triage, recommend treatment or medication, or ask for personal patient data. For emergencies, direct the person to qualified local emergency services. Be concise.' }] },
          contents: [{ role: 'user', parts: [{ text: message }] }],
          generationConfig: { maxOutputTokens: 350 },
        }),
        signal: AbortSignal.timeout(15_000),
      })
      const data = await response.json().catch(() => ({}))
      if (response.ok) {
        const answer = (data.candidates?.[0]?.content?.parts || []).map(part => part.text || '').join('\n').trim()
        if (!answer) return sendJson(res, 502, { error: 'Gemini returned an empty answer. Please try again.' })
        return sendJson(res, 200, { answer, mode: 'gemini', model: activeModel })
      }

      const errorInfo = data?.error || {}
      lastStatus = response.status
      lastCode = errorInfo.status || errorInfo.code || 'unknown_error'
      console.error('Gemini assistant request rejected:', response.status, lastCode, activeModel)
      if (response.status === 429) return sendJson(res, 502, { error: 'Gemini has reached a request or usage limit. Check your Google AI Studio usage and billing.' })
      if (!(response.status === 503 || lastCode === 'UNAVAILABLE') || index === models.length - 1) break
    }
    const error = lastStatus === 503 || lastCode === 'UNAVAILABLE'
      ? 'Gemini is temporarily busy. Please send your message again in a moment.'
      : `Gemini could not answer this request (${lastCode}). Check the API key and model access.`
    return sendJson(res, 502, { error })
  } catch (error) {
    console.error('Gemini assistant request failed:', error instanceof Error ? error.message : 'unknown error')
    return sendJson(res, 502, { error: 'Gemini could not be reached. Please try again shortly.' })
  }
}
