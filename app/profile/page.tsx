import { BottomNav } from "@/components/bottom-nav"
import { UserProfile } from "@/components/user-profile"

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-background">
      <UserProfile />
      <BottomNav />
    </main>
  )
}
