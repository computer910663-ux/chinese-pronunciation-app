import { BottomNav } from "@/components/bottom-nav"
import { ChineseSongs } from "@/components/chinese-songs"

export default function SongsPage() {
  return (
    <main className="min-h-screen bg-background">
      <ChineseSongs />
      <BottomNav />
    </main>
  )
}
