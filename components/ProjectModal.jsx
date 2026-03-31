"use client"

import { useEffect, useState } from "react"
import { X, ExternalLink, Github, Code, Layout, Layers } from "lucide-react"
import Image from "next/image"

export default function ProjectModal({ isOpen, onClose, project }) {
  const [mounted, setMounted] = useState(false)
  const [activeImage, setActiveImage] = useState(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
      setActiveImage(null) // reset on close
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  // Handle escape key for lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && activeImage) {
        setActiveImage(null)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [activeImage])

  if (!isOpen || !mounted || !project) return null

  const { title = "Project", description = "", url, github, tech = [], category = "project", image } = project

  // Use the project main image for now to look better if available
  const displayImage = image ? image : `/placeholder.svg?height=400&width=300&text=${encodeURIComponent(title)}`
  const categoryFormatted = category.toString().replace(/-/g, " ").toUpperCase()
  
  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm">
        <div className="absolute inset-0 cursor-pointer" onClick={onClose}></div>
        
        <div 
          className="relative w-full max-w-4xl bg-[#1e2235] border border-gray-700/50 rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] animate-in fade-in zoom-in-95 duration-200"
          onClick={(e) => e.stopPropagation()}
        >
          
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 bg-black/20 hover:bg-black/40 text-gray-300 hover:text-white rounded-full transition-colors backdrop-blur-sm shadow-lg"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Column (Image & Quick Info) */}
          <div className="w-full md:w-[300px] lg:w-[340px] bg-[#22273b] p-6 lg:p-8 flex flex-col overflow-y-auto shrink-0 border-r border-gray-700/50 scrollbar-thin scrollbar-thumb-gray-600 border-b md:border-b-0">
            <div className="relative w-full aspect-[4/3] md:aspect-[4/5] rounded-xl overflow-hidden mb-5 bg-[#1a1d2d] shadow-lg flex-shrink-0 cursor-pointer group" onClick={() => setActiveImage(displayImage)}>
              
              <Image 
                src={displayImage}
                alt={title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Category Badge */}
              <div className="absolute top-3 right-3 bg-cyan-600 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-[0_4px_10px_rgba(8,145,178,0.4)] z-10">
                <div className="w-3.5 h-3.5 bg-white/30 rounded-full flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                </div>
                {categoryFormatted}
              </div>
              
              {/* Image gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>
              
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                <span className="text-white bg-black/50 px-3 py-1.5 rounded-full text-sm font-medium backdrop-blur-sm border border-white/20">Expand Image</span>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-white mb-1">{title}</h2>
            <p className="text-cyan-400 font-medium mb-6 text-sm flex items-center gap-2">
              <Layout className="w-4 h-4" /> Project Overview
            </p>

            <div className="space-y-4 text-sm text-gray-300 mb-8">
              <div className="flex items-center gap-3">
                <Code className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{tech.length} Technologies Used</span>
              </div>
              <div className="flex items-center gap-3">
                <Layers className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="capitalize">{category.replace(/-/g, ' ')} Application</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 mt-auto">
              {url && (
                <a 
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-lg font-medium transition-all shadow-[0_0_15px_rgba(8,145,178,0.3)] hover:shadow-[0_0_20px_rgba(8,145,178,0.5)]"
                >
                  <ExternalLink className="w-4 h-4" /> View Live Project
                </a>
              )}
              {github && (
                <a 
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-gray-800 hover:bg-gray-700 text-white rounded-lg font-medium transition-all border border-gray-600 hover:border-gray-500"
                >
                  <Github className="w-4 h-4" /> View Source Code
                </a>
              )}
            </div>
          </div>

          {/* Right Column (Details) */}
          <div className="w-full flex-1 p-6 lg:p-8 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600">
            <div className="space-y-8">
              <section>
                <h3 className="text-xl font-bold text-white mb-4 border-b border-gray-700 pb-2">About The Project</h3>
                <p className="text-gray-300 text-base leading-relaxed whitespace-pre-line">
                  {description}
                </p>
              </section>

              <section>
                <h3 className="text-xl font-bold text-white mb-4 border-b border-gray-700 pb-2">Technologies Used</h3>
                <div className="flex flex-wrap gap-3">
                  {tech.map((t, idx) => (
                    <span key={idx} className="bg-gradient-to-r from-cyan-900/40 to-blue-900/40 text-cyan-200 border border-cyan-700/50 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                      {t}
                    </span>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-xl font-bold text-white mb-4 border-b border-gray-700 pb-2">Screenshots</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* For now, repeating the main project image to show where multiple screenshots will go */}
                  <div 
                    className="relative aspect-video rounded-lg overflow-hidden border border-gray-700 shadow-md cursor-pointer group"
                    onClick={() => setActiveImage(displayImage)}
                  >
                    <Image 
                      src={displayImage}
                      alt={`${title} screenshot 1`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="text-white text-sm font-medium">Click to enlarge</span>
                    </div>
                  </div>
                  <div 
                    className="relative aspect-video rounded-lg overflow-hidden border border-gray-700 shadow-md cursor-pointer group"
                    onClick={() => setActiveImage(displayImage)}
                  >
                    <Image 
                      src={displayImage}
                      alt={`${title} screenshot 2`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="text-white text-sm font-medium">Click to enlarge</span>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Image Lightbox Overlay */}
      {activeImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 animate-in fade-in duration-200"
          onClick={() => setActiveImage(null)}
        >
          <button 
            className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors backdrop-blur-md"
            onClick={(e) => {
              e.stopPropagation()
              setActiveImage(null)
            }}
          >
            <X className="w-6 h-6" />
          </button>
          
          <div 
            className="relative w-full max-w-6xl max-h-[90vh] aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <Image 
              src={activeImage}
              alt="Fullscreen screenshot"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  )
}
