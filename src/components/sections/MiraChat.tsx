import { useEffect, useRef, useState, type FormEvent } from "react"
import { ArrowUp, ArrowUpRight, LoaderCircle, RotateCcw } from "lucide-react"
import { chantanAI, type ChatMessage } from "@/lib/chantan-ai"

type Message = { id: number; role: "user" | "assistant"; content: string }
const greeting: Message = { id: 1, role: "assistant", content: "Hi, I’m Mira. What would you like to work on?" }
const starters = [
  "Help me plan a productive week.",
  "Explain a tricky topic in simple terms.",
  "Give me five ideas for a birthday message.",
  "Make this paragraph clearer.",
]

export function MiraChat() {
  const [messages, setMessages] = useState<Message[]>([greeting])
  const [draft, setDraft] = useState("")
  const [loading, setLoading] = useState(false)
  const [failedHistory, setFailedHistory] = useState<ChatMessage[] | null>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
  }, [messages, loading])

  async function requestReply(history: ChatMessage[]) {
    setLoading(true)
    setFailedHistory(null)
    try {
      const { text } = await chantanAI.chat({
        messages: [
          { role: "system", content: "You are Mira, a friendly and thoughtful general-purpose assistant. Be clear, encouraging, and honest about uncertainty. Do not claim specialized expertise. Encourage users to verify important health, legal, or financial information. Never ask for passwords or sensitive personal information." },
          ...history,
        ],
      })
      setMessages((current) => [...current, { id: Date.now(), role: "assistant", content: text }])
    } catch {
      setFailedHistory(history)
    } finally {
      setLoading(false)
    }
  }

  async function sendMessage(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault()
    const content = draft.trim()
    if (!content || loading) return
    const nextMessages = [...messages, { id: Date.now(), role: "user" as const, content }]
    setMessages(nextMessages)
    setDraft("")
    await requestReply(nextMessages.map(({ role, content: text }) => ({ role, content: text })))
  }

  function startNewChat() {
    setMessages([{ ...greeting, id: Date.now() }])
    setDraft("")
    setFailedHistory(null)
    inputRef.current?.focus()
  }

  function chooseStarter(prompt: string) {
    setDraft(prompt)
    document.getElementById("chat")?.scrollIntoView({ behavior: "smooth" })
    window.setTimeout(() => inputRef.current?.focus(), 250)
  }

  return (
    <>
      <section id="chat" className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-12 items-end gap-6 border-b border-border pb-6">
            <div className="col-span-12 md:col-span-8"><p className="mb-3 text-sm font-semibold text-primary">A real conversation starts here</p><h2 className="text-3xl font-bold md:text-4xl">What’s on your mind?</h2></div>
            <p className="col-span-12 max-w-sm text-sm leading-relaxed text-muted-foreground md:col-span-4 md:justify-self-end">Mira can make mistakes. Check important details independently.</p>
          </div>
          <div className="mt-8 grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-9 md:col-start-2">
              <div className="overflow-hidden rounded border-[1.5px] border-border bg-card">
                <div className="flex items-center justify-between border-b border-border px-5 py-4">
                  <div><p className="font-semibold">Chat with Mira</p><p className="text-xs text-muted-foreground">A fresh conversation, just for now</p></div>
                  <button onClick={startNewChat} type="button" className="inline-flex items-center gap-2 rounded-sm border border-border px-3 py-2 text-sm transition-colors hover:border-primary"><RotateCcw className="h-4 w-4" /> New chat</button>
                </div>
                <div className="flex min-h-[320px] max-h-[520px] flex-col gap-5 overflow-y-auto px-5 py-6 sm:px-8" aria-live="polite" aria-relevant="additions text">
                  {messages.map((message) => (
                    <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[88%] whitespace-pre-wrap rounded-sm border-[1.5px] px-4 py-3 leading-relaxed ${message.role === "user" ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground"}`}>
                        <p className="mb-1 text-xs font-semibold opacity-75">{message.role === "user" ? "You" : "Mira"}</p>{message.content}
                      </div>
                    </div>
                  ))}
                  {loading && <div className="flex items-center gap-2 text-sm text-muted-foreground"><LoaderCircle className="h-4 w-4 animate-spin" /> Mira is thinking…</div>}
                  {failedHistory && <div className="border-l-2 border-primary px-4 py-2 text-sm" role="alert"><p>Mira couldn’t reply just now. Your message is still here—try again in a moment.</p><button type="button" onClick={() => requestReply(failedHistory)} className="mt-2 font-semibold underline underline-offset-4">Try again</button></div>}
                  <div ref={bottomRef} />
                </div>
                <form onSubmit={sendMessage} className="border-t border-border bg-muted/40 p-4 sm:p-5">
                  <label htmlFor="mira-message" className="sr-only">Message Mira</label>
                  <div className="flex items-end gap-3 rounded-sm border-[1.5px] border-border bg-background p-2 focus-within:border-primary">
                    <textarea ref={inputRef} id="mira-message" rows={2} value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); void sendMessage() } }} placeholder="Ask anything or describe what you’re working on…" className="max-h-40 min-h-12 flex-1 resize-y bg-transparent px-2 py-2 text-sm outline-none placeholder:text-muted-foreground" />
                    <button type="submit" disabled={!draft.trim() || loading} aria-label="Send message" className="grid h-11 w-11 shrink-0 place-items-center rounded-sm bg-primary text-primary-foreground transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40"><ArrowUp className="h-5 w-5" /></button>
                  </div>
                  <p className="mt-3 text-center text-xs text-muted-foreground">Avoid sharing passwords or other sensitive details.</p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted/40 py-16 md:py-24" aria-labelledby="starters-title">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-4"><p className="mb-3 text-sm font-semibold text-primary">Not sure what to ask?</p><h2 id="starters-title" className="text-2xl font-bold md:text-3xl">Borrow a starting point.</h2><p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">Choose a prompt to place it in your message box. Make it your own or send it as is.</p></div>
            <div className="col-span-12 grid grid-cols-1 gap-3 sm:grid-cols-2 md:col-span-8">
              {starters.map((prompt) => <button key={prompt} type="button" onClick={() => chooseStarter(prompt)} className="group flex min-h-24 items-center justify-between gap-5 rounded-sm border-[1.5px] border-border bg-background p-5 text-left transition-colors hover:border-primary"><span className="text-sm font-medium leading-relaxed">{prompt}</span><ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" aria-hidden="true" /></button>)}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}