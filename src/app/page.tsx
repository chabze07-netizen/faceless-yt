'use client'

import { useState } from 'react'

const NICHES = [
  { id: 'gaming', name: '🎮 Gaming', keywords: ['gameplay', 'walkthrough', 'ranked', 'montage'] },
  { id: 'tech', name: '💻 Tech', keywords: ['unboxing', 'review', 'setup', 'tour'] },
  { id: 'finance', name: '💰 Finance', keywords: ['investing', 'stocks', 'crypto', 'money'] },
  { id: 'motivation', name: '🔥 Motivation', keywords: ['motivation', 'inspiration', 'success', 'mindset'] },
  { id: 'education', name: '📚 Education', keywords: ['tutorial', 'learn', 'explained', 'facts'] },
  { id: 'nature', name: '🌿 Nature', keywords: ['wildlife', 'nature', 'documentary', ' scenery'] },
  { id: 'asmr', name: '🎧 ASMR', keywords: ['asmr', 'relaxing', 'sleep', 'trigger'] },
  { id: 'food', name: '🍳 Food', keywords: ['cooking', 'recipe', 'restaurant', 'taste test'] },
]

const NAME_FORMATS = [
  "{keyword} {noun}",
  "{keyword} {noun}",
  "The {keyword} {noun}",
  "{keyword} {noun} TV",
  "{noun} {keyword}",
  "Ultimate {keyword}",
  "Daily {keyword}",
  "{noun} {keyword} Hub",
]

const NOUNS = ["Hub", "Vault", "Channel", "TV", "Zone", "Base", "World", "Central", "Network", "Station", "Vault", "Archive", "Vault", "Central"]

export default function Home() {
  const [niche, setNiche] = useState(NICHES[0])
  const [names, setNames] = useState<string[]>([])
  const [generated, setGenerated] = useState(false)

  const generate = () => {
    const newNames: string[] = []
    for (let i = 0; i < 20; i++) {
      const format = NAME_FORMATS[Math.floor(Math.random() * NAME_FORMATS.length)]
      const keyword = niche.keywords[Math.floor(Math.random() * niche.keywords.length)]
      const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)]
      
      let name = format.replace('{keyword}', keyword.charAt(0).toUpperCase() + keyword.slice(1))
      name = name.replace('{noun}', noun)
      name = name.replace('{keyword}', keyword)
      
      // Capitalize first letter
      name = name.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
      
      newNames.push(name)
    }
    setNames([...new Set(newNames)]) // Remove duplicates
    setGenerated(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900 to-slate-900">
      <header className="p-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-red-400 via-pink-400 to-rose-400 bg-clip-text text-transparent">
          FacelessForge
        </h1>
        <p className="text-slate-400 mt-2">YouTube Channel Name Generator</p>
      </header>

      <div className="max-w-4xl mx-auto mb-8 px-4">
        <div className="bg-slate-800/50 rounded-lg h-24 flex items-center justify-center text-slate-500 text-sm border border-slate-700">
          Advertisement Banner (Google AdSense)
        </div>
      </div>

      <main className="max-w-2xl mx-auto px-4 pb-8">
        <div className="bg-slate-800 rounded-2xl p-6 mb-4">
          <label className="block text-white font-bold mb-4">🎯 Choose Niche</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {NICHES.map((n) => (
              <button
                key={n.id}
                onClick={() => setNiche(n)}
                className={`p-3 rounded-xl font-medium transition-all ${
                  niche.id === n.id ? 'bg-red-600 text-white' : 'bg-slate-700 text-slate-300'
                }`}
              >
                {n.name}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={generate}
          className="w-full py-4 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl font-bold text-xl text-white"
        >
          ✨ Generate Channel Names
        </button>

        {generated && (
          <div className="mt-6 bg-slate-800 rounded-2xl p-6">
            <h3 className="text-white font-bold mb-4">📺 Channel Names for {niche.name}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {names.slice(0, 12).map((name, i) => (
                <div key={i} className="bg-slate-700 p-3 rounded-lg flex justify-between items-center">
                  <span className="text-white font-medium">{name}</span>
                  <button 
                    onClick={() => navigator.clipboard.writeText(name)}
                    className="text-red-400 hover:text-red-300"
                  >
                    📋
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <h4 className="text-white font-bold mb-2">📹 Faceless Content Ideas</h4>
          <ul className="text-slate-400 text-sm space-y-1">
            <li>• Screen recordings</li>
            <li>• Static images with voiceover</li>
            <li>• Stock footage + commentary</li>
            <li>• AI voice + visuals</li>
            <li>• Animated infographics</li>
          </ul>
        </div>
      </main>

      <div className="max-w-4xl mx-auto mb-8 px-4">
        <div className="bg-slate-800/50 rounded-lg h-24 flex items-center justify-center text-slate-500 text-sm border border-slate-700">
          Advertisement Banner (Google AdSense)
        </div>
      </div>

      <footer className="text-center py-8 text-slate-500 text-sm">
        <p>Built by Cyrus 🤖</p>
      </footer>
    </div>
  )
}
