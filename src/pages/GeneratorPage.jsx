import React, { useState } from 'react'

const GeneratorPage = () => {
  const [idea, setIdea] = useState("")
  const [sitemap, setSitemap] = useState([])
  const [loading, setLoading] = useState(false)

  const generate = async () => {
    setLoading(true)

    try {
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`, 
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'anthropic/claude-3-haiku',
          messages: [
            {
              role: 'user',
              content: `Generate a structured sitemap in clean JSON format for: ${idea}.
              Only return raw JSON without any explanation or code block. No markdown. Just plain JSON.
              Example:
              [
                "Home",
                "Features",
                { "Dashboard": [ "Profile", "Settings" ] }
              ]`,
            },
          ],
        }),
      })

      const data = await res.json()
      const text = data?.choices?.[0]?.message?.content || ""

      const parsed = JSON.parse(text)
      setSitemap(parsed)
      console.log(parsed)
    } catch (error) {
      console.error(error)
      alert("Couldn't parse AI response")
    } finally {
      setLoading(false)
      setIdea("")
    }
  }

  const renderTree = (node, depth = 0) => {
    if (typeof node === "string") {
      return (
        <div key={node} className={`pl-${depth * 4} flex items-center gap-2`}>
          <span>📄</span>
          <span>{node}</span>
        </div>
      )
    }

    return Object.entries(node).map(([folder, children], i) => (
      <div key={i} className={`pl-${depth * 4} border-white/20 ml-2`}>
        <div className="flex items-center gap-2 my-1">
          <span>🗂️</span>
          <span className="font-semibold">{folder}</span>
        </div>
        <div className="ml-4">
          {children.map((child, index) => (
            <div key={index}>{renderTree(child, depth + 1)}</div>
          ))}
        </div>
      </div>
    ))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#15162C] to-[#0F0C29] text-white text-center p-6">
      <h2 className="text-3xl font-bold mb-4">🧠 Describe your App</h2>

      <textarea
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
        placeholder="Eg: A travel booking website with user dashboard"
        className="w-full max-w-2xl p-4 rounded bg-white/10 border border-white/20 mb-4"
      />

      <div>
        <button
          className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-50"
          disabled={loading}
          onClick={generate}
        >
          {loading ? "Generating..." : "Generate SiteMap"}
        </button>
      </div>

      <div className="mt-10 max-w-2xl mx-auto flex items-center flex-col">
        <h3 className="text-lg font-semibold mb-4">📦 Generated SiteMap</h3>

        <ul className="list-disc list-inside text-white/90">
          {sitemap.map((node, i) => <div key={i}>{renderTree(node)}</div> )} 
        </ul>
      </div>
    </div>
  )
}

export default GeneratorPage
