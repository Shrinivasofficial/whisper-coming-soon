import React, { useEffect, useRef, useState } from 'react'
import owl from '../assets/owl whisper.gif'

const WHISPERS = [
  "Standup on Fridays?",
  "I hate meetings.",
  "This project is doomed.",
  "I need a raise.",
  "Can we get a coffee machine?",
  "That idea won't work.",
  "I'm overworked.",
  "Why is this still open?",
  "This is my last week.",
  "I'm looking for new opportunities.",
  "Anu is his crush 🤭"
]

let idCounter = 0
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

const ComingSoon = () => {
  const rootRef = useRef(null)
  const [messages, setMessages] = useState([])
  const [msgIndex, setMsgIndex] = useState(0)
  const [side, setSide] = useState("left")

  // Spotlight glow
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = (e.clientY - r.top) / r.height
      el.style.setProperty('--spot-x', `${x * 100}%`)
      el.style.setProperty('--spot-y', `${y * 100}%`)
    }
    el.addEventListener('pointermove', onMove, { passive: true })
    return () => el.removeEventListener('pointermove', onMove)
  }, [])

  // Loop whispers with responsive offsets
  useEffect(() => {
    const interval = setInterval(() => {
      const text = WHISPERS[msgIndex]
      setMsgIndex((i) => (i + 1) % WHISPERS.length)

      // ✅ Responsive ranges
      const width = window.innerWidth
      let bottomRange = [-12, -4]
      let yRange = [-10, 10]

      if (width >= 640 && width < 1024) {
        // tablets/small laptops
        bottomRange = [-20, -8]
        yRange = [-14, 14]
      } else if (width >= 1024) {
        // big desktop
        bottomRange = [-28, -10]
        yRange = [-18, 18]
      }

      const newMsg = {
        id: idCounter++,
        text,
        side,
        bottomOffset: randInt(bottomRange[0], bottomRange[1]),
        yOffset: randInt(yRange[0], yRange[1]),
      }

      setSide((s) => (s === 'left' ? 'right' : 'left'))

      setMessages((msgs) => {
        const next = [...msgs, newMsg]
        if (next.length > 4) next.shift()
        return next
      })

      setTimeout(() => {
        setMessages((msgs) => msgs.filter((m) => m.id !== newMsg.id))
      }, 2800)
    }, 2000)

    return () => clearInterval(interval)
  }, [msgIndex, side])

  return (
    <div
      ref={rootRef}
      className="h-svh w-full overflow-hidden relative spotlight flex flex-col items-center justify-between px-4"
    >
      {/* Top content */}
      <div className="relative z-20 flex flex-col items-center text-center mt-12">
        <h2 className="text-white/90 text-base sm:text-lg md:text-xl font-medium tracking-[0.35em] drop-shadow-lg">
          Be Anonymous
        </h2>

        <h1 className='text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl mt-3 font-["DM_Serif_Display"]'>
          Coming Soon to your Space
        </h1>

        <div className="mt-3 h-[3px] w-28 sm:w-32 md:w-40 rounded-full bg-gradient-to-r from-[#f04855] to-white shimmer"></div>

        <p className="text-gray-200/90 mt-6 max-w-md sm:max-w-lg md:max-w-xl leading-relaxed">
          A new way for corporate minds to speak freely.
          Whisper lets you wear a mask, share your truth,
          and own your voice without limits.
        </p>
      </div>

      {/* Owl + Whispers */}
      <div className="relative w-full flex justify-center mb-10 z-20">
        <div className="relative inline-block">
        <img src={owl} alt="Whisper owl animation" className=" w-[92vw] sm:w-[70vw] md:w-[50vw] lg:w-[42vw] xl:w-[clamp(720px,38vw,960px)] /* big screens: ensure MIN 720px, cap ~960px */ 2xl:w-[clamp(820px,34vw,1120px)]/* ultra-wide: even larger but sensible */ h-auto object-contain " />
          {/* Whispers anchored to owl */}
          {messages.map((m) => (
            <div
              key={m.id}
              className={`
                absolute z-30
                ${m.side === 'left'
                  ? 'right-0 -mr-2 fade-pop-left'
                  : 'left-0 -ml-2 fade-pop-right'}
                bg-white/30 text-white text-xs sm:text-sm 
                rounded-xl px-3 py-2 backdrop-blur-md shadow-lg border border-white/40
              `}
              style={{
                bottom: `calc(100% + ${m.bottomOffset}px)`,
                marginTop: `${m.yOffset}px`
              }}
            >
              {m.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ComingSoon
