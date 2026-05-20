import { BottomNav } from "@/components/bottom-nav"
import { PronunciationPractice } from "@/components/pronunciation-practice"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <PronunciationPractice />
      <BottomNav />
    </main>
  )
}
