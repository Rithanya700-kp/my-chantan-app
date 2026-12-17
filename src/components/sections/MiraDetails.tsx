import { ArrowRight, ArrowUpRight } from "lucide-react"
import { SafeImage } from "@/components/SafeImage"

export function EverydayUseCases() {
  return (
    <section id="helps" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-12 gap-6 border-b border-border pb-7">
          <div className="col-span-12 md:col-span-7"><p className="mb-3 text-sm font-semibold text-primary">Useful for the everyday</p><h2 className="max-w-2xl text-3xl font-bold md:text-4xl">A blank page can become a first draft.</h2></div>
          <p className="col-span-12 max-w-md text-sm leading-relaxed text-muted-foreground md:col-span-5 md:justify-self-end">A few examples can make it easier to see where to begin. Ask in your own words, and add context when it helps.</p>
        </div>
        <div className="mt-8 grid grid-cols-12 gap-6">
          <div className="col-span-12 grid grid-cols-1 gap-3 md:col-span-7">
            <article className="rounded-sm border-[1.5px] border-border p-6 transition-colors hover:border-primary"><p className="mb-4 text-sm font-semibold text-primary">01 / Find the words</p><h3 className="text-xl font-bold">Write with confidence</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Draft and refine everyday messages, from a thoughtful note to a clearer request.</p><p className="mt-5 border-t border-border pt-4 text-sm">“Help me make this message warm and clear.”</p></article>
            <article className="rounded-sm border-[1.5px] border-border p-6 transition-colors hover:border-primary"><p className="mb-4 text-sm font-semibold text-primary">02 / Sort the thoughts</p><h3 className="text-xl font-bold">Think it through</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Organize a jumble of ideas, list possibilities, and compare options side by side.</p><p className="mt-5 border-t border-border pt-4 text-sm">“Help me weigh the pros and cons.”</p></article>
            <article className="rounded-sm border-[1.5px] border-border p-6 transition-colors hover:border-primary"><p className="mb-4 text-sm font-semibold text-primary">03 / Get a fresh explanation</p><h3 className="text-xl font-bold">Learn something new</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Ask for a plain-language explanation, then follow up wherever curiosity leads.</p><p className="mt-5 border-t border-border pt-4 text-sm">“Can you explain that with a simple example?”</p></article>
          </div>
          <figure className="col-span-12 flex flex-col md:col-span-5">
            <SafeImage src="/assets/ideas-in-motion.webp" alt="Blank paper and simple stationery arranged as someone starts shaping an idea" className="min-h-[360px] flex-1 rounded-sm border-[1.5px] border-border" />
            <figcaption className="mt-3 flex justify-between gap-4 border-t border-border pt-3 text-xs text-muted-foreground"><span>Ideas take shape one small step at a time.</span><span>01—03</span></figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

export function HowMiraWorks() {
  const steps = ["Tell Mira what you need.", "Read the response and ask a follow-up.", "Start fresh whenever you like."]
  return (
    <section id="how" className="bg-muted/40 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-12 items-end gap-6">
          <div className="col-span-12 md:col-span-7"><p className="mb-3 text-sm font-semibold text-primary">A simple rhythm</p><h2 className="text-3xl font-bold md:text-4xl">Ask, explore, begin again.</h2></div>
          <p className="col-span-12 max-w-md text-sm leading-relaxed text-muted-foreground md:col-span-5 md:justify-self-end">Give a little context for a more useful answer. You can add details or change direction as you go.</p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-0 border-y-[1.5px] border-border md:grid-cols-3">
          {steps.map((step, index) => <div key={step} className={`py-6 md:py-7 ${index > 0 ? "border-t-[1.5px] border-border md:border-l-[1.5px] md:border-t-0 md:pl-6" : "md:pr-6"}`}><p className="font-display text-4xl font-bold text-primary">0{index + 1}</p><h3 className="mt-4 max-w-xs text-lg font-semibold leading-snug">{step}</h3></div>)}
        </div>
        <p className="mt-5 text-sm text-muted-foreground">For important facts, especially in high-stakes decisions, check another trusted source.</p>
      </div>
    </section>
  )
}

export function ThoughtfulUse() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-12 items-center gap-8 px-5 sm:px-8">
        <div className="col-span-12 md:col-span-6">
          <p className="mb-3 text-sm font-semibold text-primary">A thoughtful reminder</p>
          <h2 className="max-w-xl text-3xl font-bold leading-tight md:text-4xl">Use Mira as a starting point, not the final word.</h2>
          <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">Double-check important information, especially for health, legal, or financial decisions. Mira can be useful, but answers may be incomplete or mistaken.</p>
          <p className="mt-5 max-w-lg border-t border-border pt-4 text-sm font-medium">Please avoid sharing passwords or other sensitive details.</p>
        </div>
        <figure className="col-span-12 md:col-span-6">
          <SafeImage src="/assets/thoughtful-use.webp" alt="Layered translucent glass and soft shadows suggesting clarity and care" className="h-[330px] rounded-sm border-[1.5px] border-border sm:h-[420px]" />
          <figcaption className="mt-3 border-t border-border pt-3 text-xs text-muted-foreground">Pause, review, and decide what feels right.</figcaption>
        </figure>
      </div>
    </section>
  )
}

export function MiraQuestions() {
  const questions = [
    ["Can I ask follow-up questions?", "Yes. Keep talking in the same chat and Mira will use the conversation so far as context."],
    ["Can I start over?", "Yes. Choose New chat to clear the current conversation and begin again."],
    ["Are answers always correct?", "No. Mira can make mistakes. Verify important details with a trusted source."],
    ["Do I need an account?", "No account is needed to start a conversation."],
  ]
  return (
    <section id="faqs" className="bg-muted/40 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-5 sm:px-8">
        <div className="col-span-12 md:col-span-4"><p className="mb-3 text-sm font-semibold text-primary">Before you begin</p><h2 className="text-3xl font-bold md:text-4xl">A few things to know.</h2><p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">Quick answers for a more comfortable first chat.</p></div>
        <div className="col-span-12 md:col-span-8">
          {questions.map(([question, answer]) => <details key={question} className="group border-t-[1.5px] border-border py-5 open:border-primary"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-semibold"><span>{question}</span><ArrowRight className="h-4 w-4 shrink-0 transition-transform group-open:rotate-90" /></summary><p className="max-w-2xl pt-4 text-sm leading-relaxed text-muted-foreground">{answer}</p></details>)}
          <div className="border-t-[1.5px] border-border" />
        </div>
      </div>
    </section>
  )
}

export function StartTalking() {
  return (
    <>
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-12 items-end gap-6 px-5 sm:px-8">
          <div className="col-span-12 md:col-span-8"><p className="mb-3 text-sm font-semibold text-primary">Your next thought can start here</p><h2 className="max-w-3xl text-4xl font-bold md:text-5xl">Got something on your mind? Ask Mira.</h2></div>
          <div className="col-span-12 md:col-span-4 md:justify-self-end"><a href="#chat" className="inline-flex items-center gap-3 rounded-sm bg-primary px-6 py-4 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">Open chat <ArrowUpRight className="h-4 w-4" /></a></div>
        </div>
      </section>
      <footer className="border-t-[1.5px] border-border bg-background">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-7 sm:px-8 md:flex-row md:items-center md:justify-between">
          <a href="#top" className="font-display text-xl font-bold tracking-tight">mira<span className="text-primary">.</span></a>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground"><a className="transition-colors hover:text-foreground" href="#chat">Chat</a><a className="transition-colors hover:text-foreground" href="#helps">What Mira Helps With</a><a className="transition-colors hover:text-foreground" href="#how">How It Works</a><a className="transition-colors hover:text-foreground" href="#faqs">FAQs</a></nav>
          <p className="text-xs text-muted-foreground">Don’t share sensitive information.</p>
        </div>
      </footer>
    </>
  )
}