import { MiraWelcome } from "@/components/sections/MiraWelcome"
import { MiraChat } from "@/components/sections/MiraChat"
import { EverydayUseCases, HowMiraWorks, MiraQuestions, StartTalking, ThoughtfulUse } from "@/components/sections/MiraDetails"

export default function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <MiraWelcome />
      <main>
        <MiraChat />
        <EverydayUseCases />
        <HowMiraWorks />
        <ThoughtfulUse />
        <MiraQuestions />
        <StartTalking />
      </main>
    </div>
  )
}
