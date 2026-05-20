"use client"

import { useState } from "react"
import { Flame, Zap, BookmarkCheck, Trophy, Calendar, Target, Volume2, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface SavedWord {
  chinese: string
  pinyin: string
  arabic: string
}

// Sample saved words - in a real app these would come from state/database
const initialSavedWords: SavedWord[] = [
  { chinese: "爱", pinyin: "ài", arabic: "حب" },
  { chinese: "你", pinyin: "nǐ", arabic: "أنت" },
  { chinese: "朋友", pinyin: "péng yǒu", arabic: "صديق" },
  { chinese: "月亮", pinyin: "yuè liàng", arabic: "القمر" },
  { chinese: "心", pinyin: "xīn", arabic: "قلب" },
]

const weekDays = ["أحد", "إثن", "ثلا", "أرب", "خمي", "جمع", "سبت"]

export function UserProfile() {
  const [savedWords, setSavedWords] = useState<SavedWord[]>(initialSavedWords)
  const [streak] = useState(7)
  const [xp] = useState(1250)
  const [level] = useState(5)
  
  // Simulated weekly activity (true = practiced that day)
  const weeklyActivity = [true, true, false, true, true, true, true]

  const playWord = (word: string) => {
    const utterance = new SpeechSynthesisUtterance(word)
    utterance.lang = "zh-CN"
    utterance.rate = 0.7
    speechSynthesis.speak(utterance)
  }

  const removeWord = (chinese: string) => {
    setSavedWords(prev => prev.filter(w => w.chinese !== chinese))
  }

  const xpToNextLevel = 500
  const currentLevelXp = xp % xpToNextLevel
  const progress = (currentLevelXp / xpToNextLevel) * 100

  return (
    <div className="flex min-h-screen flex-col px-4 pb-24 pt-6">
      {/* Header */}
      <div className="mb-6 text-center">
        <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-4xl font-bold text-primary-foreground">
          {level}
        </div>
        <h1 className="text-2xl font-bold text-foreground">المستوى {level}</h1>
        <p className="mt-1 text-sm text-muted-foreground">متعلم متحمس</p>
      </div>

      {/* XP Progress */}
      <Card className="mb-4 border-border bg-card p-4">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-accent" />
            <span className="font-semibold text-foreground">{xp} XP</span>
          </div>
          <span className="text-sm text-muted-foreground">
            {xpToNextLevel - currentLevelXp} XP للمستوى التالي
          </span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-gradient-to-l from-primary to-accent transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="mb-6 grid grid-cols-2 gap-3">
        <Card className="flex flex-col items-center border-border bg-card p-4">
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
            <Flame className="h-6 w-6 text-accent" />
          </div>
          <span className="text-2xl font-bold text-foreground">{streak}</span>
          <span className="text-sm text-muted-foreground">أيام متتالية</span>
        </Card>

        <Card className="flex flex-col items-center border-border bg-card p-4">
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
            <BookmarkCheck className="h-6 w-6 text-primary" />
          </div>
          <span className="text-2xl font-bold text-foreground">{savedWords.length}</span>
          <span className="text-sm text-muted-foreground">كلمات محفوظة</span>
        </Card>

        <Card className="flex flex-col items-center border-border bg-card p-4">
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-chart-4/20">
            <Trophy className="h-6 w-6 text-chart-4" />
          </div>
          <span className="text-2xl font-bold text-foreground">12</span>
          <span className="text-sm text-muted-foreground">إنجازات</span>
        </Card>

        <Card className="flex flex-col items-center border-border bg-card p-4">
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-chart-5/20">
            <Target className="h-6 w-6 text-chart-5" />
          </div>
          <span className="text-2xl font-bold text-foreground">85%</span>
          <span className="text-sm text-muted-foreground">معدل الدقة</span>
        </Card>
      </div>

      {/* Weekly Activity */}
      <Card className="mb-6 border-border bg-card p-4">
        <div className="mb-4 flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          <h2 className="font-semibold text-foreground">نشاط الأسبوع</h2>
        </div>
        <div className="flex justify-between">
          {weekDays.map((day, index) => (
            <div key={day} className="flex flex-col items-center gap-2">
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full transition-all",
                  weeklyActivity[index]
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground"
                )}
              >
                {weeklyActivity[index] ? (
                  <Flame className="h-5 w-5" />
                ) : (
                  <span className="text-xs">{index + 1}</span>
                )}
              </div>
              <span className="text-xs text-muted-foreground">{day}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Saved Words */}
      <div className="flex-1">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookmarkCheck className="h-5 w-5 text-primary" />
            <h2 className="font-semibold text-foreground">الكلمات المحفوظة</h2>
          </div>
          <span className="text-sm text-muted-foreground">
            {savedWords.length} كلمة
          </span>
        </div>

        {savedWords.length === 0 ? (
          <Card className="border-border bg-card p-8 text-center">
            <BookmarkCheck className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
            <p className="text-muted-foreground">
              لم تحفظ أي كلمات بعد. اذهب إلى صفحة الأغاني واضغط على أي كلمة لحفظها.
            </p>
          </Card>
        ) : (
          <div className="space-y-2">
            {savedWords.map((word) => (
              <Card
                key={word.chinese}
                className="flex items-center gap-4 border-border bg-card p-4"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-foreground" dir="ltr">
                      {word.chinese}
                    </span>
                    <span className="text-sm text-primary" dir="ltr">
                      {word.pinyin}
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {word.arabic}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => playWord(word.chinese)}
                    className="h-9 w-9"
                  >
                    <Volume2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeWord(word.chinese)}
                    className="h-9 w-9 text-destructive hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
