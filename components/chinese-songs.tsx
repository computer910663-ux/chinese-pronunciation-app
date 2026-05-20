"use client"

import { useState, useCallback } from "react"
import { Play, ChevronLeft, Volume2, Bookmark, BookmarkCheck, Music, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface Word {
  chinese: string
  pinyin: string
  arabic: string
}

interface LyricLine {
  chinese: string
  arabic: string
  words: Word[]
  timestamp?: number // seconds into the song
}

interface Song {
  id: number
  title: string
  titleArabic: string
  artist: string
  cover: string
  duration: string
  youtubeId: string
  lyrics: LyricLine[]
}

const songs: Song[] = [
  {
    id: 1,
    title: "月亮代表我的心",
    titleArabic: "القمر يمثل قلبي",
    artist: "Teresa Teng - 邓丽君",
    cover: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=200&h=200&fit=crop",
    duration: "3:45",
    youtubeId: "bv_cEeDlop0",
    lyrics: [
      {
        chinese: "你问我爱你有多深",
        arabic: "تسألني كم أحبك",
        timestamp: 17,
        words: [
          { chinese: "你", pinyin: "nǐ", arabic: "أنت" },
          { chinese: "问", pinyin: "wèn", arabic: "تسأل" },
          { chinese: "我", pinyin: "wǒ", arabic: "أنا" },
          { chinese: "爱", pinyin: "ài", arabic: "أحب" },
          { chinese: "你", pinyin: "nǐ", arabic: "أنت" },
          { chinese: "有", pinyin: "yǒu", arabic: "يملك" },
          { chinese: "多", pinyin: "duō", arabic: "كم" },
          { chinese: "深", pinyin: "shēn", arabic: "عميق" },
        ]
      },
      {
        chinese: "我爱你有几分",
        arabic: "كم أحبك",
        timestamp: 24,
        words: [
          { chinese: "我", pinyin: "wǒ", arabic: "أنا" },
          { chinese: "爱", pinyin: "ài", arabic: "أحب" },
          { chinese: "你", pinyin: "nǐ", arabic: "أنت" },
          { chinese: "有", pinyin: "yǒu", arabic: "يملك" },
          { chinese: "几", pinyin: "jǐ", arabic: "كم" },
          { chinese: "分", pinyin: "fēn", arabic: "جزء" },
        ]
      },
      {
        chinese: "我的情也真",
        arabic: "مشاعري حقيقية",
        timestamp: 31,
        words: [
          { chinese: "我", pinyin: "wǒ", arabic: "أنا" },
          { chinese: "的", pinyin: "de", arabic: "ملك" },
          { chinese: "情", pinyin: "qíng", arabic: "مشاعر" },
          { chinese: "也", pinyin: "yě", arabic: "أيضاً" },
          { chinese: "真", pinyin: "zhēn", arabic: "حقيقي" },
        ]
      },
      {
        chinese: "我的爱也真",
        arabic: "حبي أيضاً حقيقي",
        timestamp: 35,
        words: [
          { chinese: "我", pinyin: "wǒ", arabic: "أنا" },
          { chinese: "的", pinyin: "de", arabic: "ملك" },
          { chinese: "爱", pinyin: "ài", arabic: "حب" },
          { chinese: "也", pinyin: "yě", arabic: "أيضاً" },
          { chinese: "真", pinyin: "zhēn", arabic: "حقيقي" },
        ]
      },
      {
        chinese: "月亮代表我的心",
        arabic: "القمر يمثل قلبي",
        timestamp: 39,
        words: [
          { chinese: "月亮", pinyin: "yuè liàng", arabic: "القمر" },
          { chinese: "代表", pinyin: "dài biǎo", arabic: "يمثل" },
          { chinese: "我", pinyin: "wǒ", arabic: "أنا" },
          { chinese: "的", pinyin: "de", arabic: "ملك" },
          { chinese: "心", pinyin: "xīn", arabic: "قلب" },
        ]
      },
      {
        chinese: "轻轻的一个吻",
        arabic: "قبلة خفيفة واحدة",
        timestamp: 48,
        words: [
          { chinese: "轻轻", pinyin: "qīng qīng", arabic: "بخفة" },
          { chinese: "的", pinyin: "de", arabic: "ملك" },
          { chinese: "一个", pinyin: "yī gè", arabic: "واحد" },
          { chinese: "吻", pinyin: "wěn", arabic: "قبلة" },
        ]
      },
      {
        chinese: "已经打动我的心",
        arabic: "لقد أثرت في قلبي",
        timestamp: 55,
        words: [
          { chinese: "已经", pinyin: "yǐ jīng", arabic: "بالفعل" },
          { chinese: "打动", pinyin: "dǎ dòng", arabic: "يؤثر" },
          { chinese: "我", pinyin: "wǒ", arabic: "أنا" },
          { chinese: "的", pinyin: "de", arabic: "ملك" },
          { chinese: "心", pinyin: "xīn", arabic: "قلب" },
        ]
      },
      {
        chinese: "深深的一段情",
        arabic: "مشاعر عميقة",
        timestamp: 62,
        words: [
          { chinese: "深深", pinyin: "shēn shēn", arabic: "عميق جداً" },
          { chinese: "的", pinyin: "de", arabic: "ملك" },
          { chinese: "一段", pinyin: "yī duàn", arabic: "فترة" },
          { chinese: "情", pinyin: "qíng", arabic: "مشاعر" },
        ]
      },
      {
        chinese: "叫我思念到如今",
        arabic: "تجعلني أشتاق حتى الآن",
        timestamp: 69,
        words: [
          { chinese: "叫", pinyin: "jiào", arabic: "يجعل" },
          { chinese: "我", pinyin: "wǒ", arabic: "أنا" },
          { chinese: "思念", pinyin: "sī niàn", arabic: "يشتاق" },
          { chinese: "到", pinyin: "dào", arabic: "إلى" },
          { chinese: "如今", pinyin: "rú jīn", arabic: "الآن" },
        ]
      },
    ]
  },
  {
    id: 2,
    title: "小苹果",
    titleArabic: "التفاحة الصغيرة",
    artist: "筷子兄弟 - Chopstick Brothers",
    cover: "https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?w=200&h=200&fit=crop",
    duration: "4:12",
    youtubeId: "1aJGQ2a6H1A",
    lyrics: [
      {
        chinese: "我种下一颗种子",
        arabic: "زرعت بذرة واحدة",
        timestamp: 32,
        words: [
          { chinese: "我", pinyin: "wǒ", arabic: "أنا" },
          { chinese: "种下", pinyin: "zhòng xià", arabic: "يزرع" },
          { chinese: "一颗", pinyin: "yī kē", arabic: "واحدة" },
          { chinese: "种子", pinyin: "zhǒng zi", arabic: "بذرة" },
        ]
      },
      {
        chinese: "终于长出了果实",
        arabic: "أخيراً نمت وأثمرت",
        timestamp: 36,
        words: [
          { chinese: "终于", pinyin: "zhōng yú", arabic: "أخيراً" },
          { chinese: "长出", pinyin: "zhǎng chū", arabic: "ينمو" },
          { chinese: "了", pinyin: "le", arabic: "علامة الماضي" },
          { chinese: "果实", pinyin: "guǒ shí", arabic: "ثمرة" },
        ]
      },
      {
        chinese: "今天是个伟大日子",
        arabic: "اليوم يوم عظيم",
        timestamp: 40,
        words: [
          { chinese: "今天", pinyin: "jīn tiān", arabic: "اليوم" },
          { chinese: "是", pinyin: "shì", arabic: "يكون" },
          { chinese: "个", pinyin: "gè", arabic: "واحد" },
          { chinese: "伟大", pinyin: "wěi dà", arabic: "عظيم" },
          { chinese: "日子", pinyin: "rì zi", arabic: "يوم" },
        ]
      },
      {
        chinese: "你是我的小呀小苹果",
        arabic: "أنت تفاحتي الصغيرة",
        timestamp: 52,
        words: [
          { chinese: "你", pinyin: "nǐ", arabic: "أنت" },
          { chinese: "是", pinyin: "shì", arabic: "يكون" },
          { chinese: "我", pinyin: "wǒ", arabic: "أنا" },
          { chinese: "的", pinyin: "de", arabic: "ملك" },
          { chinese: "小", pinyin: "xiǎo", arabic: "صغير" },
          { chinese: "苹果", pinyin: "píng guǒ", arabic: "تفاحة" },
        ]
      },
      {
        chinese: "怎么爱你都不嫌多",
        arabic: "مهما أحببتك لن يكون كثيراً",
        timestamp: 56,
        words: [
          { chinese: "怎么", pinyin: "zěn me", arabic: "كيف" },
          { chinese: "爱", pinyin: "ài", arabic: "أحب" },
          { chinese: "你", pinyin: "nǐ", arabic: "أنت" },
          { chinese: "都", pinyin: "dōu", arabic: "جميعاً" },
          { chinese: "不", pinyin: "bù", arabic: "لا" },
          { chinese: "嫌", pinyin: "xián", arabic: "يكره" },
          { chinese: "多", pinyin: "duō", arabic: "كثير" },
        ]
      },
      {
        chinese: "红红的小脸儿温暖我的心窝",
        arabic: "وجهك الأحمر الصغير يدفئ قلبي",
        timestamp: 60,
        words: [
          { chinese: "红红", pinyin: "hóng hóng", arabic: "أحمر" },
          { chinese: "的", pinyin: "de", arabic: "ملك" },
          { chinese: "小", pinyin: "xiǎo", arabic: "صغير" },
          { chinese: "脸", pinyin: "liǎn", arabic: "وجه" },
          { chinese: "温暖", pinyin: "wēn nuǎn", arabic: "دافئ" },
          { chinese: "我", pinyin: "wǒ", arabic: "أنا" },
          { chinese: "心窝", pinyin: "xīn wō", arabic: "قلب" },
        ]
      },
      {
        chinese: "点亮我生命的火火火火火",
        arabic: "تضيء نار حياتي",
        timestamp: 65,
        words: [
          { chinese: "点亮", pinyin: "diǎn liàng", arabic: "يضيء" },
          { chinese: "我", pinyin: "wǒ", arabic: "أنا" },
          { chinese: "生命", pinyin: "shēng mìng", arabic: "حياة" },
          { chinese: "的", pinyin: "de", arabic: "ملك" },
          { chinese: "火", pinyin: "huǒ", arabic: "نار" },
        ]
      },
    ]
  },
  {
    id: 3,
    title: "朋友",
    titleArabic: "صديق",
    artist: "周华健 - Zhou Huajian",
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=200&h=200&fit=crop",
    duration: "5:02",
    youtubeId: "scRQ3rSF5Y4",
    lyrics: [
      {
        chinese: "这些年一个人",
        arabic: "هذه السنوات وحدي",
        timestamp: 35,
        words: [
          { chinese: "这些", pinyin: "zhè xiē", arabic: "هذه" },
          { chinese: "年", pinyin: "nián", arabic: "سنة" },
          { chinese: "一个人", pinyin: "yī gè rén", arabic: "وحدي" },
        ]
      },
      {
        chinese: "风也过雨也走",
        arabic: "مرت الرياح ومر المطر",
        timestamp: 42,
        words: [
          { chinese: "风", pinyin: "fēng", arabic: "رياح" },
          { chinese: "也", pinyin: "yě", arabic: "أيضاً" },
          { chinese: "过", pinyin: "guò", arabic: "يمر" },
          { chinese: "雨", pinyin: "yǔ", arabic: "مطر" },
          { chinese: "也", pinyin: "yě", arabic: "أيضاً" },
          { chinese: "走", pinyin: "zǒu", arabic: "يذهب" },
        ]
      },
      {
        chinese: "有过泪有过错",
        arabic: "كانت هناك دموع وأخطاء",
        timestamp: 49,
        words: [
          { chinese: "有过", pinyin: "yǒu guò", arabic: "كان هناك" },
          { chinese: "泪", pinyin: "lèi", arabic: "دموع" },
          { chinese: "有过", pinyin: "yǒu guò", arabic: "كان هناك" },
          { chinese: "错", pinyin: "cuò", arabic: "خطأ" },
        ]
      },
      {
        chinese: "还记得坚持什么",
        arabic: "هل تتذكر لماذا تصمد",
        timestamp: 56,
        words: [
          { chinese: "还", pinyin: "hái", arabic: "لا يزال" },
          { chinese: "记得", pinyin: "jì de", arabic: "يتذكر" },
          { chinese: "坚持", pinyin: "jiān chí", arabic: "يصمد" },
          { chinese: "什么", pinyin: "shén me", arabic: "ماذا" },
        ]
      },
      {
        chinese: "朋友一生一起走",
        arabic: "الأصدقاء يمشون معاً طوال الحياة",
        timestamp: 70,
        words: [
          { chinese: "朋友", pinyin: "péng yǒu", arabic: "صديق" },
          { chinese: "一生", pinyin: "yī shēng", arabic: "طوال الحياة" },
          { chinese: "一起", pinyin: "yī qǐ", arabic: "معاً" },
          { chinese: "走", pinyin: "zǒu", arabic: "يمشي" },
        ]
      },
      {
        chinese: "那些日子不再有",
        arabic: "تلك الأيام لن تعود",
        timestamp: 77,
        words: [
          { chinese: "那些", pinyin: "nà xiē", arabic: "تلك" },
          { chinese: "日子", pinyin: "rì zi", arabic: "أيام" },
          { chinese: "不再", pinyin: "bù zài", arabic: "لن... مرة أخرى" },
          { chinese: "有", pinyin: "yǒu", arabic: "يملك" },
        ]
      },
      {
        chinese: "一句话一辈子",
        arabic: "كلمة واحدة، حياة كاملة",
        timestamp: 84,
        words: [
          { chinese: "一句话", pinyin: "yī jù huà", arabic: "كلمة واحدة" },
          { chinese: "一辈子", pinyin: "yī bèi zi", arabic: "حياة كاملة" },
        ]
      },
      {
        chinese: "一生情一杯酒",
        arabic: "مشاعر العمر، كأس واحد",
        timestamp: 91,
        words: [
          { chinese: "一生", pinyin: "yī shēng", arabic: "طوال الحياة" },
          { chinese: "情", pinyin: "qíng", arabic: "مشاعر" },
          { chinese: "一杯", pinyin: "yī bēi", arabic: "كأس واحد" },
          { chinese: "酒", pinyin: "jiǔ", arabic: "خمر" },
        ]
      },
    ]
  },
  {
    id: 4,
    title: "童话",
    titleArabic: "حكاية خرافية",
    artist: "光良 - Michael Wong",
    cover: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=200&h=200&fit=crop",
    duration: "4:35",
    youtubeId: "dSK2BWsWRHE",
    lyrics: [
      {
        chinese: "忘了有多久",
        arabic: "نسيت كم مضى من الوقت",
        timestamp: 25,
        words: [
          { chinese: "忘", pinyin: "wàng", arabic: "ينسى" },
          { chinese: "了", pinyin: "le", arabic: "علامة الماضي" },
          { chinese: "有", pinyin: "yǒu", arabic: "يملك" },
          { chinese: "多久", pinyin: "duō jiǔ", arabic: "كم من الوقت" },
        ]
      },
      {
        chinese: "再没听到你",
        arabic: "لم أعد أسمعك",
        timestamp: 29,
        words: [
          { chinese: "再", pinyin: "zài", arabic: "مرة أخرى" },
          { chinese: "没", pinyin: "méi", arabic: "لم" },
          { chinese: "听到", pinyin: "tīng dào", arabic: "يسمع" },
          { chinese: "你", pinyin: "nǐ", arabic: "أنت" },
        ]
      },
      {
        chinese: "对我说你最爱的故事",
        arabic: "تحكي لي قصتك المفضلة",
        timestamp: 33,
        words: [
          { chinese: "对", pinyin: "duì", arabic: "إلى" },
          { chinese: "我", pinyin: "wǒ", arabic: "أنا" },
          { chinese: "说", pinyin: "shuō", arabic: "يقول" },
          { chinese: "你", pinyin: "nǐ", arabic: "أ��ت" },
          { chinese: "最爱", pinyin: "zuì ài", arabic: "الأكثر حباً" },
          { chinese: "的", pinyin: "de", arabic: "ملك" },
          { chinese: "故事", pinyin: "gù shi", arabic: "قصة" },
        ]
      },
      {
        chinese: "我愿变成童话里",
        arabic: "أتمنى أن أصبح في الحكاية الخرافية",
        timestamp: 60,
        words: [
          { chinese: "我", pinyin: "wǒ", arabic: "أنا" },
          { chinese: "愿", pinyin: "yuàn", arabic: "يتمنى" },
          { chinese: "变成", pinyin: "biàn chéng", arabic: "يصبح" },
          { chinese: "童话", pinyin: "tóng huà", arabic: "حكاية خرافية" },
          { chinese: "里", pinyin: "lǐ", arabic: "داخل" },
        ]
      },
      {
        chinese: "你爱的那个天使",
        arabic: "ذلك الملاك الذي تحبه",
        timestamp: 65,
        words: [
          { chinese: "你", pinyin: "nǐ", arabic: "أنت" },
          { chinese: "爱", pinyin: "ài", arabic: "يحب" },
          { chinese: "的", pinyin: "de", arabic: "ملك" },
          { chinese: "那个", pinyin: "nà gè", arabic: "ذلك" },
          { chinese: "天使", pinyin: "tiān shǐ", arabic: "ملاك" },
        ]
      },
      {
        chinese: "张开双手变成翅膀守护你",
        arabic: "أفتح يدي لتصبح أجنحة تحميك",
        timestamp: 69,
        words: [
          { chinese: "张开", pinyin: "zhāng kāi", arabic: "يفتح" },
          { chinese: "双手", pinyin: "shuāng shǒu", arabic: "يدين" },
          { chinese: "变成", pinyin: "biàn chéng", arabic: "يصبح" },
          { chinese: "翅膀", pinyin: "chì bǎng", arabic: "أجنحة" },
          { chinese: "守护", pinyin: "shǒu hù", arabic: "يحمي" },
          { chinese: "你", pinyin: "nǐ", arabic: "أنت" },
        ]
      },
    ]
  },
]

interface WordPopupProps {
  word: Word
  onClose: () => void
  onSave: (word: Word) => void
  isSaved: boolean
}

function WordPopup({ word, onClose, onSave, isSaved }: WordPopupProps) {
  const playAudio = useCallback(() => {
    const utterance = new SpeechSynthesisUtterance(word.chinese)
    utterance.lang = "zh-CN"
    utterance.rate = 0.7
    speechSynthesis.speak(utterance)
  }, [word.chinese])

  return (
    <div 
      className="fixed inset-0 z-50 flex items-end justify-center bg-background/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <Card 
        className="w-full max-w-md rounded-t-3xl border-t border-border bg-card p-6 pb-10 animate-in slide-in-from-bottom duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex justify-center">
          <div className="h-1 w-12 rounded-full bg-border" />
        </div>
        
        <div className="text-center">
          <div className="mb-2 text-5xl font-bold text-foreground" dir="ltr">
            {word.chinese}
          </div>
          <div className="mb-2 text-2xl text-primary" dir="ltr">
            {word.pinyin}
          </div>
          <div className="mb-6 text-xl text-muted-foreground">
            {word.arabic}
          </div>
          
          <div className="flex justify-center gap-3">
            <Button
              variant="outline"
              size="lg"
              onClick={playAudio}
              className="gap-2"
            >
              <Volume2 className="h-5 w-5" />
              استمع
            </Button>
            <Button
              variant={isSaved ? "secondary" : "default"}
              size="lg"
              onClick={() => onSave(word)}
              className="gap-2"
            >
              {isSaved ? (
                <BookmarkCheck className="h-5 w-5" />
              ) : (
                <Bookmark className="h-5 w-5" />
              )}
              {isSaved ? "تم الحفظ" : "حفظ"}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}

export function ChineseSongs() {
  const [selectedSong, setSelectedSong] = useState<Song | null>(null)
  const [selectedWord, setSelectedWord] = useState<Word | null>(null)
  const [savedWords, setSavedWords] = useState<Word[]>([])

  const handleWordClick = (word: Word) => {
    setSelectedWord(word)
  }

  const handleSaveWord = (word: Word) => {
    const isAlreadySaved = savedWords.some(w => w.chinese === word.chinese)
    if (isAlreadySaved) {
      setSavedWords(prev => prev.filter(w => w.chinese !== word.chinese))
    } else {
      setSavedWords(prev => [...prev, word])
    }
  }

  const isWordSaved = (word: Word) => {
    return savedWords.some(w => w.chinese === word.chinese)
  }

  if (selectedSong) {
    return (
      <div className="flex min-h-screen flex-col bg-background pb-24">
        {/* Header */}
        <div className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
          <div className="flex items-center gap-4 px-4 py-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSelectedSong(null)}
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <div className="flex-1 truncate">
              <h1 className="truncate font-semibold text-foreground">
                {selectedSong.titleArabic}
              </h1>
              <p className="text-sm text-muted-foreground">{selectedSong.artist}</p>
            </div>
          </div>
        </div>

        {/* YouTube Player */}
        <div className="px-4 py-4">
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-card shadow-xl">
            <iframe
              src={`https://www.youtube.com/embed/${selectedSong.youtubeId}?rel=0&modestbranding=1`}
              title={selectedSong.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>
          <div className="mt-3 text-center">
            <h2 className="text-xl font-bold text-foreground" dir="ltr">
              {selectedSong.title}
            </h2>
            <p className="text-sm text-muted-foreground">{selectedSong.artist}</p>
          </div>
        </div>

        {/* Lyrics */}
        <div className="flex-1 px-4">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Music className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">
                كلمات الأغنية
              </h3>
              <span className="text-xs text-muted-foreground">
                (اضغط على أي كلمة)
              </span>
            </div>
            <a
              href={`https://www.google.com/search?q=${encodeURIComponent(selectedSong.title + " " + selectedSong.artist + " lyrics 歌词")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-primary hover:underline"
            >
              <ExternalLink className="h-4 w-4" />
              الكلمات كاملة
            </a>
          </div>
          <div className="space-y-4">
            {selectedSong.lyrics.map((line, index) => (
              <div 
                key={index} 
                className="rounded-xl bg-card p-4 transition-all hover:bg-card/80"
              >
                <div className="mb-2 flex flex-wrap gap-1" dir="ltr">
                  {line.words.map((word, wordIndex) => (
                    <button
                      key={wordIndex}
                      onClick={() => handleWordClick(word)}
                      className={cn(
                        "rounded-lg px-2 py-1 text-xl font-medium transition-all",
                        "hover:bg-primary/20 hover:text-primary",
                        "active:scale-95",
                        isWordSaved(word) && "bg-primary/10 text-primary"
                      )}
                    >
                      {word.chinese}
                    </button>
                  ))}
                </div>
                <p className="text-muted-foreground">{line.arabic}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Word Popup */}
        {selectedWord && (
          <WordPopup
            word={selectedWord}
            onClose={() => setSelectedWord(null)}
            onSave={handleSaveWord}
            isSaved={isWordSaved(selectedWord)}
          />
        )}
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col px-4 pb-24 pt-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">الأغاني الصينية</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          تعلم من خلال الاستماع للأغاني الحقيقية
        </p>
      </div>

      {/* Songs List */}
      <div className="space-y-3">
        {songs.map((song) => (
          <Card
            key={song.id}
            className="flex cursor-pointer items-center gap-4 border-border bg-card p-4 transition-all hover:bg-secondary active:scale-[0.98]"
            onClick={() => setSelectedSong(song)}
          >
            <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl">
              <img
                src={song.cover}
                alt={song.title}
                className="h-full w-full object-cover"
                crossOrigin="anonymous"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-background/40">
                <Play className="h-6 w-6 text-foreground" fill="currentColor" />
              </div>
            </div>
            <div className="flex-1 overflow-hidden">
              <h3 className="truncate font-semibold text-foreground" dir="ltr">
                {song.title}
              </h3>
              <p className="truncate text-sm text-muted-foreground">
                {song.titleArabic}
              </p>
              <p className="text-xs text-muted-foreground">{song.artist}</p>
            </div>
            <div className="text-sm text-muted-foreground">{song.duration}</div>
          </Card>
        ))}
      </div>
    </div>
  )
}
