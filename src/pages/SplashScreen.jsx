import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, Heart } from 'lucide-react'

export default function SplashScreen() {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => navigate('/'), 2200)
    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-beauty z-50">
      {/* Lingkaran dekoratif */}
      <div className="absolute w-96 h-96 rounded-full bg-pink-200/30 animate-pulse-soft -top-20 -left-20" />
      <div className="absolute w-72 h-72 rounded-full bg-lavender-200/20 animate-pulse-soft bottom-0 right-0 delay-500" />

      {/* Logo */}
      <div className="relative flex flex-col items-center gap-5">
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-pink-400 to-lavender-500 flex items-center justify-center shadow-float animate-fade-in">
          <Sparkles size={44} className="text-white" />
        </div>

        <div className="text-center animate-slide-up">
          <h1 className="font-display text-5xl font-bold text-gray-900">Beauty</h1>
          <h1 className="font-display text-5xl font-bold text-pink-500">Journal</h1>
          <p className="mt-2 text-sm text-gray-500 tracking-widest uppercase font-medium">Skincare Tracker</p>
        </div>

        {/* Loading dots */}
        <div className="flex gap-2 mt-8">
          {[0,1,2].map(i => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-pink-400 animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-8 flex items-center gap-1.5 text-xs text-gray-400">
        <span>Made with</span>
        <Heart size={12} className="text-pink-400 fill-pink-400" />
        <span>for your skin</span>
      </div>
    </div>
  )
}
