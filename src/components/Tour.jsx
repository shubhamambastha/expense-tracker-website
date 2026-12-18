import PhoneMockup from "./PhoneMockup"
import video from "../assets/video/brag.mp4"
import poster from "../assets/video/brag-poster.webp"
import addTransaction from "../assets/screens/add-transaction.webp"
import spending from "../assets/screens/spending-breakdown.webp"
import recurring from "../assets/screens/recurring-bills.webp"
import budgets from "../assets/screens/budgets.webp"
import transactions from "../assets/screens/transactions.webp"
import accounts from "../assets/screens/accounts.webp"

const screens = [
  { src: addTransaction, label: "Log an expense in a few taps" },
  { src: spending, label: "See where the money went" },
  { src: recurring, label: "Bills and subscriptions, ahead of time" },
  { src: budgets, label: "Budgets that warn you early" },
  { src: transactions, label: "Every transaction, searchable" },
  { src: accounts, label: "Cash, bank and cards together" },
]

export default function Tour() {
  return (
    <section id="tour" className="mx-auto max-w-6xl px-6 py-24">
      <div className="text-center">
        <h2 className="text-balance text-3xl font-medium tracking-tight md:text-4xl">
          See it in action
        </h2>
        <p className="mx-auto mt-3 max-w-md text-balance text-text-muted">
          Thirty seconds, from payday to knowing what you can spend today.
        </p>
      </div>

      <video
        src={video}
        poster={poster}
        controls
        playsInline
        preload="none"
        width={1280}
        height={720}
        className="mt-12 aspect-video w-full rounded-2xl border border-border bg-surface"
      />

      <ul className="-mx-6 mt-16 flex snap-x snap-mandatory scroll-px-6 gap-6 overflow-x-auto px-6 pb-4">
        {screens.map((s) => (
          <li key={s.label} className="w-[220px] shrink-0 snap-start">
            <PhoneMockup src={s.src} alt={s.label} className="w-full" />
            <p className="mt-4 text-center text-sm text-text-muted">{s.label}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
