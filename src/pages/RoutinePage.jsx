import React, { useState, useCallback } from 'react'
import { CheckCircle2, Circle, Sun, Moon, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useToast } from '../components/Toast'

const MORNING_STEPS = [
  { key: 'am_cleanser',    label: 'Cleanser',     emoji: '🧴', desc: 'Bersihkan wajah dari kotoran & minyak semalam' },
  { key: 'am_toner',       label: 'Toner',        emoji: '💧', desc: 'Seimbangkan pH kulit' },
  { key: 'am_serum',       label: 'Serum',        emoji: '✨', desc: 'Targetkan masalah kulit spesifik' },
  { key: 'am_moisturizer', label: 'Moisturizer',  emoji: '🌿', desc: 'Jaga kelembapan sepanjang hari' },
  { key: 'am_sunscreen',   label: 'Sunscreen',    emoji: '☀️', desc: 'Lindungi dari paparan UV' },
]

const NIGHT_STEPS = [
  { key: 'pm_cleanser',    label: 'Cleanser',     emoji: '🧴', desc: 'Double cleanse untuk bersihkan makeup & sunscreen' },
  { key: 'pm_toner',       label: 'Toner',        emoji: '💧', desc: 'Persiapkan kulit serap produk malam' },
  { key: 'pm_serum',       label: 'Serum',        emoji: '🌙', desc: 'Serum malam untuk regenerasi kulit' },
  { key: 'pm_moisturizer', label: 'Moisturizer',  emoji: '🌿', desc: 'Kunci kelembapan semalaman' },
]

function RoutineStep({ step, checked, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className={`w-full flex items-center gap-3 p-3.5 rounded-xl border-2 transition-all duration-200 text-left
        ${checked
          ? 'border-pink-300 bg-pink-50 dark:border-pink-700 dark:bg-pink-900/20'
          : 'border-transparent bg-gray-50 dark:bg-gray-800 hover:border-pink-200 dark:hover:border-gray-600'
        }`}
    >
      <span className="text-xl leading-none">{step.emoji}</span>
      <div className="flex-1">
        <p className={`text-sm font-medium ${checked ? 'text-pink-700 dark:text-pink-300' : 'text-gray-800 dark:text-gray-200'}`}>
          {step.label}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">{step.desc}</p>
      </div>
      {checked
        ? <CheckCircle2 size={20} className="text-pink-500 shrink-0" />
        : <Circle       size={20} className="text-gray-300 dark:text-gray-600 shrink-0" />
      }
    </button>
  )
}

function ProgressRing({ percent, size = 72, stroke = 5 }) {
  const r  = (size - stroke) / 2
  const c  = 2 * Math.PI * r
  const offset = c * (1 - percent / 100)
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="currentColor" strokeWidth={stroke} className="text-pink-100 dark:text-gray-700" />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="url(#ring-grad)" strokeWidth={stroke}
        strokeDasharray={c} strokeDashoffset={offset} strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.5s ease' }} />
      <defs>
        <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f72d7b" />
          <stop offset="100%" stopColor="#9563f5" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export default function RoutinePage() {
  const { routines, updateRoutine } = useApp()
  const toast = useToast()

  const todayKey = new Date().toISOString().split('T')[0]
  const todayRoutine = routines[todayKey] || {}

  const allSteps  = [...MORNING_STEPS, ...NIGHT_STEPS]
  const totalDone = allSteps.filter(s => todayRoutine[s.key]).length
  const totalAll  = allSteps.length
  const pctTotal  = Math.round((totalDone / totalAll) * 100)

  const amDone  = MORNING_STEPS.filter(s => todayRoutine[s.key]).length
  const pmDone  = NIGHT_STEPS.filter(s => todayRoutine[s.key]).length
  const amPct   = Math.round((amDone / MORNING_STEPS.length) * 100)
  const pmPct   = Math.round((pmDone / NIGHT_STEPS.length) * 100)

  const toggle = useCallback((key) => {
    const updated = { ...todayRoutine, [key]: !todayRoutine[key] }
    updateRoutine(todayKey, updated)
    // notif kalau semua selesai
    const newDone = allSteps.filter(s => updated[s.key]).length
    if (newDone === totalAll) {
      toast('Selamat! Rutinitas hari ini selesai semua! 🎉', 'success')
    }
  }, [todayRoutine, todayKey, updateRoutine, allSteps, totalAll, toast])

  const encouragement = pctTotal === 100
    ? 'Kulit kamu pasti berterima kasih! 🌟'
    : pctTotal >= 50
    ? 'Hampir selesai, tetap semangat!'
    : 'Yuk mulai rutinitas hari ini!'

  return (
    <div className="p-6 space-y-6 animate-in">
      <div>
        <h1 className="page-title">Rutinitas Skincare</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
          {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })}
        </p>
      </div>

      {/* Progress overview */}
      <div className="card p-5 bg-gradient-to-br from-pink-50 to-lavender-50 dark:from-gray-900 dark:to-gray-900">
        <div className="flex items-center gap-5">
          <div className="relative">
            <ProgressRing percent={pctTotal} size={80} stroke={7} />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold text-gray-800 dark:text-white">{pctTotal}%</span>
            </div>
          </div>
          <div className="flex-1">
            <p className="font-semibold text-gray-800 dark:text-white">{totalDone}/{totalAll} langkah selesai</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{encouragement}</p>
            <div className="flex gap-4 mt-2">
              <div className="text-xs">
                <span className="text-orange-500 font-semibold">☀️ {amDone}/{MORNING_STEPS.length}</span>
                <span className="text-gray-400 ml-1">Pagi</span>
              </div>
              <div className="text-xs">
                <span className="text-lavender-500 font-semibold">🌙 {pmDone}/{NIGHT_STEPS.length}</span>
                <span className="text-gray-400 ml-1">Malam</span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-4">
          <div className="h-2 bg-white/60 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-pink-400 to-lavender-500 rounded-full transition-all duration-700"
              style={{ width: `${pctTotal}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {/* Morning Routine */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-900/20 flex items-center justify-center">
              <Sun size={16} className="text-orange-500" />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900 dark:text-white text-sm">Morning Routine</h2>
              <p className="text-xs text-gray-500">{amPct}% selesai</p>
            </div>
          </div>

          <div className="h-1 bg-orange-100 dark:bg-gray-700 rounded-full mb-4 overflow-hidden">
            <div className="h-full bg-orange-400 rounded-full transition-all duration-500" style={{ width: `${amPct}%` }} />
          </div>

          <div className="space-y-2">
            {MORNING_STEPS.map(step => (
              <RoutineStep
                key={step.key}
                step={step}
                checked={!!todayRoutine[step.key]}
                onToggle={() => toggle(step.key)}
              />
            ))}
          </div>
        </div>

        {/* Night Routine */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-lavender-100 dark:bg-lavender-900/20 flex items-center justify-center">
              <Moon size={16} className="text-lavender-500" />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900 dark:text-white text-sm">Night Routine</h2>
              <p className="text-xs text-gray-500">{pmPct}% selesai</p>
            </div>
          </div>

          <div className="h-1 bg-lavender-100 dark:bg-gray-700 rounded-full mb-4 overflow-hidden">
            <div className="h-full bg-lavender-400 rounded-full transition-all duration-500" style={{ width: `${pmPct}%` }} />
          </div>

          <div className="space-y-2">
            {NIGHT_STEPS.map(step => (
              <RoutineStep
                key={step.key}
                step={step}
                checked={!!todayRoutine[step.key]}
                onToggle={() => toggle(step.key)}
              />
            ))}
          </div>
        </div>
      </div>

      {pctTotal === 100 && (
        <div className="card p-5 border-2 border-pink-300 dark:border-pink-700 bg-gradient-beauty text-center">
          <Sparkles size={28} className="text-pink-400 mx-auto mb-2" />
          <p className="font-display font-semibold text-gray-800 dark:text-white">Rutinitas Hari Ini Selesai!</p>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">Konsistensi adalah kunci kulit sehat. Keren banget kamu!</p>
        </div>
      )}
    </div>
  )
}
