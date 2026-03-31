"use client"

import { useEffect, useState } from "react"

export default function HeroSection() {
  const [text, setText] = useState("")
  const fullText = "3D Web Developer & Game Creator"

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      setText(fullText.slice(0, i))
      i++
      if (i > fullText.length) {
        clearInterval(timer)
      }
    }, 100)

    return () => clearInterval(timer)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Razi ul Hassan
            </span>
          </h1>
          <div className="h-8 mb-6">
            <p className="text-xl md:text-2xl text-gray-300 font-mono">
              {text}
              <span className="animate-pulse">|</span>
            </p>
          </div>
        </div>

        <div className="space-y-4 text-gray-300 text-lg max-w-2xl mx-auto mb-8">
          <p>
            Specializing in <span className="text-cyan-400 font-semibold">React.js</span>,
            <span className="text-purple-400 font-semibold"> Three.js</span>,
            <span className="text-pink-400 font-semibold"> R3F</span>, and
            <span className="text-yellow-400 font-semibold"> PlayCanvas</span>
          </p>
          <p>Creating immersive web games, 3D web applications, and interactive configurators</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold rounded-full hover:from-cyan-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/25"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border-2 border-cyan-400 text-cyan-400 font-semibold rounded-full hover:bg-cyan-400 hover:text-black transition-all duration-300 transform hover:scale-105"
          >
            Get In Touch
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-cyan-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}
