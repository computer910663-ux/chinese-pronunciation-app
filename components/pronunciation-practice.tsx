"use client"

import { useState, useRef, useCallback } from "react"
import { Mic, MicOff, Volume2, RotateCcw, Sparkles, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const sampleSentences = [
  { chinese: "你好", pinyin: "Nǐ hǎo", arabic: "مرحبا" },
  { chinese: "谢谢", pinyin: "Xiè xiè", arabic: "شكراً" },
  { chinese: "再见", pinyin: "Zài jiàn", arabic: "مع السلامة" },
  { chinese: "我爱你", pinyin: "Wǒ ài nǐ", arabic: "أحبك" },
  { chinese: "对不起", pinyin: "Duì bù qǐ", arabic: "آسف" },
  { chinese: "没关系", pinyin: "Méi guān xi", arabic: "لا بأس" },
  { chinese: "早上好", pinyin: "Zǎo shàng hǎo", arabic: "صباح الخير" },
  { chinese: "晚安", pinyin: "Wǎn ān", arabic: "تصبح على خير" },
]

export function PronunciationPractice() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isRecording, setIsRecording] = useState(false)
  const [hasRecorded, setHasRecorded] = useState(false)
  const [score, setScore] = useState<number | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [customText, setCustomText] = useState("")
  const [isCustomMode, setIsCustomMode] = useState(false)
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])

  const currentSentence = sampleSentences[currentIndex]

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      chunksRef.current = []

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data)
        }
      }

      mediaRecorder.onstop = () => {
        stream.getTracks().forEach(track => track.stop())
        // Simulate AI scoring
        const randomScore = Math.floor(Math.random() * 30) + 70
        setScore(randomScore)
        setHasRecorded(true)
      }

      mediaRecorder.start()
      setIsRecording(true)
    } catch {
      // Fallback: simulate recording for demo purposes
      setIsRecording(true)
    }
  }, [])

  const stopRecording = useCallback(() => {
    if (isRecording) {
      if (mediaRecorderRef.current) {
        mediaRecorderRef.current.stop()
      } else {
        // Fallback: simulate AI scoring when microphone wasn't available
        const randomScore = Math.floor(Math.random() * 30) + 70
        setScore(randomScore)
        setHasRecorded(true)
      }
      setIsRecording(false)
    }
  }, [isRecording])

  const playPronunciation = useCallback(() => {
    setIsPlaying(true)
    const utterance = new SpeechSynthesisUtterance(
      isCustomMode ? customText : currentSentence.chinese
    )
    utterance.lang = "zh-CN"
    utterance.rate = 0.8
    utterance.onend = () => setIsPlaying(false)
    speechSynthesis.speak(utterance)
  }, [currentSentence, customText, isCustomMode])

  const nextSentence = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % sampleSentences.length)
    setScore(null)
    setHasRecorded(false)
  }, [])

  const reset = useCallback(() => {
    setScore(null)
    setHasRecorded(false)
  }, [])

  const getScoreColor = (s: number) => {
    if (s >= 90) return "text-primary"
    if (s >= 70) return "text-accent"
    return "text-destructive"
  }

  const getScoreIcon = (s: number) => {
    if (s >= 90) return <Sparkles className="h-6 w-6" />
    if (s >= 70) return <Check className="h-6 w-6" />
    return <X className="h-6 w-6" />
  }

  const getScoreMessage = (s: number) => {
    if (s >= 90) return "ممتاز! نطقك رائع"
    if (s >= 70) return "جيد جداً! استمر"
    return "حاول مرة أخرى"
  }

  return (
    <div className="flex min-h-screen flex-col px-4 pb-24 pt-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">تمرين النطق</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          تدرب على نطق الجمل الصينية
        </p>
      </div>

      {/* Mode Toggle */}
      <div className="mb-6 flex gap-2">
        <Button
          variant={!isCustomMode ? "default" : "secondary"}
          size="sm"
          onClick={() => setIsCustomMode(false)}
          className="flex-1"
        >
          جمل جاهزة
        </Button>
        <Button
          variant={isCustomMode ? "default" : "secondary"}
          size="sm"
          onClick={() => setIsCustomMode(true)}
          className="flex-1"
        >
          نص مخصص
        </Button>
      </div>

      {/* Content Card */}
      <Card className="mb-6 overflow-hidden border-border bg-card p-6">
        {isCustomMode ? (
          <div className="space-y-4">
            <textarea
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="اكتب النص الصيني هنا..."
              className="h-32 w-full resize-none rounded-xl border border-border bg-secondary p-4 text-lg text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              dir="ltr"
            />
          </div>
        ) : (
          <div className="text-center">
            <div className="mb-3 text-5xl font-bold text-foreground" dir="ltr">
              {currentSentence.chinese}
            </div>
            <div className="mb-2 text-xl text-primary" dir="ltr">
              {currentSentence.pinyin}
            </div>
            <div className="text-lg text-muted-foreground">
              {currentSentence.arabic}
            </div>
          </div>
        )}

        {/* Listen Button */}
        <div className="mt-6 flex justify-center">
          <Button
            variant="outline"
            size="sm"
            onClick={playPronunciation}
            disabled={isPlaying || (isCustomMode && !customText)}
            className="gap-2"
          >
            <Volume2 className={cn("h-4 w-4", isPlaying && "animate-pulse")} />
            استمع للنطق
          </Button>
        </div>
      </Card>

      {/* Score Display */}
      {score !== null && (
        <Card className={cn(
          "mb-6 border-2 p-6 text-center",
          score >= 90 ? "border-primary bg-primary/10" :
          score >= 70 ? "border-accent bg-accent/10" :
          "border-destructive bg-destructive/10"
        )}>
          <div className={cn("mb-2 flex items-center justify-center gap-2", getScoreColor(score))}>
            {getScoreIcon(score)}
            <span className="text-4xl font-bold">{score}%</span>
          </div>
          <p className={cn("text-lg font-medium", getScoreColor(score))}>
            {getScoreMessage(score)}
          </p>
        </Card>
      )}

      {/* Recording Button */}
      <div className="flex flex-1 flex-col items-center justify-center">
        <div className="relative">
          {isRecording && (
            <>
              <div className="absolute inset-0 rounded-full bg-destructive/30 animate-pulse-ring" />
              <div className="absolute inset-0 rounded-full bg-destructive/20 animate-pulse-ring" style={{ animationDelay: "0.5s" }} />
            </>
          )}
          <Button
            size="lg"
            onClick={isRecording ? stopRecording : startRecording}
            disabled={isCustomMode && !customText}
            className={cn(
              "relative h-28 w-28 rounded-full text-lg font-semibold shadow-2xl transition-all duration-300",
              isRecording
                ? "bg-destructive text-destructive-foreground hover:bg-destructive/90 scale-110"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            )}
          >
            {isRecording ? (
              <MicOff className="h-10 w-10" />
            ) : (
              <Mic className="h-10 w-10" />
            )}
          </Button>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          {isRecording ? "اضغط لإيقاف التسجيل" : "اضغط للتسجيل"}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        {hasRecorded && (
          <Button
            variant="outline"
            onClick={reset}
            className="flex-1 gap-2"
          >
            <RotateCcw className="h-4 w-4" />
            إعادة
          </Button>
        )}
        {!isCustomMode && (
          <Button
            variant="secondary"
            onClick={nextSentence}
            className="flex-1"
          >
            الجملة التالية
          </Button>
        )}
      </div>
    </div>
  )
}
