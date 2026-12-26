'use client'

import { useEffect, useRef, useState } from 'react'
import { Mic, Pause, Play, RotateCcw, Square } from 'lucide-react'
import { topicsFor } from '@/data/talk-topics'
import { useJourney } from '@/lib/journey'

const MAX_SECONDS = 60
const MIN_SECONDS = 5

const BAR_HEIGHTS = [
  40, 65, 30, 80, 50, 90, 45, 70, 35, 85, 55, 95, 40, 75, 30, 80, 50, 90, 45,
  65, 35, 85, 55, 70,
]

const formatTime = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

type Props = {
  /** Runs when they choose to use this recording */
  onUse: (seconds: number) => void
}

/** Record, listen back, then use it or go again. */
export default function VoiceRecorder({ onUse }: Props) {
  const topics = topicsFor(useJourney().topicSet)
  const [topic, setTopic] = useState<string | null>(null)
  const [status, setStatus] = useState<'idle' | 'recording' | 'done'>('idle')
  const [elapsed, setElapsed] = useState(0)
  const [recordingUrl, setRecordingUrl] = useState<string | null>(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const recorderRef = useRef<MediaRecorder | null>(null)
  const audioRef = useRef<HTMLAudioElement>(null)

  const stop = () => {
    const recorder = recorderRef.current
    if (recorder && recorder.state !== 'inactive') recorder.stop()
  }

  // Let go of the microphone if they leave halfway
  useEffect(
    () => () => {
      const recorder = recorderRef.current
      if (!recorder) return
      recorder.onstop = null
      if (recorder.state !== 'inactive') recorder.stop()
      recorder.stream.getTracks().forEach((track) => track.stop())
    },
    []
  )

  useEffect(() => {
    if (!recordingUrl) return
    return () => URL.revokeObjectURL(recordingUrl)
  }, [recordingUrl])

  useEffect(() => {
    if (status !== 'recording') return
    if (elapsed >= MAX_SECONDS) {
      stop()
      return
    }
    const timer = setTimeout(() => setElapsed((seconds) => seconds + 1), 1000)
    return () => clearTimeout(timer)
  }, [status, elapsed])

  const start = async () => {
    setError(null)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      const pieces: Blob[] = []
      recorder.ondataavailable = (e) => pieces.push(e.data)
      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop())
        setRecordingUrl(URL.createObjectURL(new Blob(pieces, { type: recorder.mimeType })))
        setStatus('done')
      }
      recorderRef.current = recorder
      recorder.start()
      setElapsed(0)
      setStatus('recording')
    } catch {
      setError("We can't hear you yet. Allow the microphone for this site in your browser, then tap again.")
    }
  }

  const again = () => {
    audioRef.current?.pause()
    setRecordingUrl(null)
    setElapsed(0)
    setStatus('idle')
  }

  const tooShort = status === 'done' && elapsed < MIN_SECONDS
  const message = {
    idle: '15 seconds is enough, 60 is the most',
    recording: `${formatTime(elapsed)}. Tap to stop`,
    done: tooShort ? 'That was very short. Give it another go.' : `${formatTime(elapsed)} recorded`,
  }[status]

  return (
    <div>
      <div role="group" aria-label="Things to talk about" className="flex flex-col gap-2.5">
        {topics.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setTopic(option)}
            aria-pressed={topic === option}
            className={`min-h-13 rounded-md border-2 px-5 py-2.5 text-left transition-colors ${
              topic === option ? 'border-accent-strong bg-accent-soft' : 'border-accent-mid bg-white'
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <div aria-hidden="true" className="mt-7 flex h-11 items-center justify-center gap-1">
        {BAR_HEIGHTS.map((height, i) => (
          <span
            key={i}
            className={`w-1 rounded-full bg-accent-primary ${
              status === 'recording' || playing ? 'animate-wave-bar' : ''
            }`}
            style={{ height: `${height}%`, animationDelay: `${i * 0.05}s` }}
          />
        ))}
      </div>

      <p className="mt-3 text-center font-bold">{message}</p>
      {error && (
        <p role="alert" className="mt-3 text-center text-red-700">
          {error}
        </p>
      )}

      {status !== 'done' ? (
        <button
          type="button"
          onClick={status === 'idle' ? start : stop}
          aria-label={status === 'idle' ? 'Start recording' : 'Stop recording'}
          className={`mx-auto mt-5 flex h-26 w-26 items-center justify-center rounded-full bg-accent-primary ${
            status === 'idle' ? 'animate-pulse-record' : ''
          }`}
        >
          {status === 'idle' ? <Mic size={42} /> : <Square size={36} fill="currentColor" />}
        </button>
      ) : (
        <div className="mt-5 flex flex-col gap-3">
          <audio
            ref={audioRef}
            src={recordingUrl ?? undefined}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
          />
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => (playing ? audioRef.current?.pause() : audioRef.current?.play())}
              className="btn-secondary"
            >
              {playing ? <Pause size={20} /> : <Play size={20} />} {playing ? 'Pause' : 'Listen'}
            </button>
            <button type="button" onClick={again} className="btn-secondary">
              <RotateCcw size={20} /> Again
            </button>
          </div>
          {!tooShort && (
            <button type="button" onClick={() => onUse(elapsed)} className="btn-primary w-full">
              Use this one
            </button>
          )}
        </div>
      )}
    </div>
  )
}
