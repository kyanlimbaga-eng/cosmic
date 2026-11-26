import { ArrowUpRight, BookOpen, MapPin, Sparkles } from 'lucide-react'
import { useInView } from '../hooks/useInView.js'

export default function ChatbotPreview() {
  const { ref, inView } = useInView()

  return (
    <figure className="overflow-hidden rounded-3xl border border-violet-200/90 bg-white shadow-[0_24px_65px_-24px_rgb(67_56_202/0.4)] ring-8 ring-white/50 dark:border-violet-400/30 dark:bg-slate-900 dark:shadow-[0_24px_65px_-24px_rgb(0_0_0/0.65)] dark:ring-violet-400/10">
      <figcaption className="flex items-center gap-3 border-b border-violet-100 px-3.5 py-3 sm:px-5 sm:py-4 dark:border-violet-400/15">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand text-white sm:size-10">
          <BookOpen className="size-4 sm:size-5" aria-hidden="true" />
        </span>
        <div>
          <span className="block font-display text-sm font-bold text-slate-900 sm:text-base dark:text-white">Library AI</span>
          <span className="block text-xs text-slate-600 dark:text-slate-400">Library search assistant</span>
        </div>
        <span className="ml-auto rounded-full border border-violet-200 bg-violet-50 px-2 py-1 font-mono text-[10px] font-medium tracking-wider text-violet-800 uppercase dark:border-violet-400/25 dark:bg-violet-400/10 dark:text-violet-200">
          Preview
        </span>
      </figcaption>

      <div
        ref={ref}
        data-in-view={inView}
        className="chat-preview-conversation flex flex-col gap-3 bg-linear-to-br from-indigo-50 via-slate-50 to-violet-100/80 p-3.5 sm:gap-4 sm:p-5 dark:from-indigo-950/60 dark:via-slate-950 dark:to-violet-950/70"
      >
        <p className="chat-preview-question max-w-full self-end rounded-2xl rounded-br-sm bg-indigo-700 px-3 py-2 text-sm leading-snug font-medium text-white shadow-sm dark:bg-indigo-600">
          <span className="sr-only">You: </span>
          Do you have programming books?
        </p>

        <div className="chat-preview-answer flex items-start gap-2.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-violet-200 bg-white text-violet-700 dark:border-violet-400/25 dark:bg-violet-950 dark:text-violet-200">
            <Sparkles className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1 pt-1">
            <p className="text-sm text-slate-700 dark:text-slate-300">
              <span className="sr-only">Library AI: </span>
              Here’s one from the catalog.
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-xl border border-violet-200/80 bg-white p-3 shadow-sm dark:border-violet-400/25 dark:bg-slate-900">
              <div className="mr-auto">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">Python Basics</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">John Smith</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-md bg-violet-50 px-2 py-1 font-mono text-[11px] font-medium text-violet-800 dark:bg-violet-400/15 dark:text-violet-200">
                <MapPin className="size-3" aria-hidden="true" />
                Shelf A3
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-violet-100 px-3.5 py-3 sm:px-5 dark:border-violet-400/15">
        <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Capstone project</span>
        <a
          href="#local-library-chatbot"
          aria-label="View the Library AI project"
          className="group inline-flex items-center gap-1 text-xs font-semibold text-violet-800 hover:underline dark:text-violet-200"
        >
          View project
          <ArrowUpRight className="size-3.5 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" aria-hidden="true" />
        </a>
      </div>
    </figure>
  )
}
