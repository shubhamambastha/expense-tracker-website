import PhoneMockup from "./PhoneMockup"
import analytics from "../assets/screens/analytics-overview.webp"

export default function Showcase() {
  return (
    <section id="showcase" className="border-y border-border/60 bg-surface/30">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-16 px-6 py-24 md:flex-row-reverse md:justify-between">
        <div className="max-w-xl text-center md:text-left">
          <h2 className="text-balance text-3xl font-medium tracking-tight md:text-4xl">
            See where it actually goes
          </h2>
          <p className="mt-4 text-text-muted">
            Category breakdowns, month-over-month deltas, and a savings rate that's hidden
            entirely when it wouldn't mean anything. No misleading percentages, ever.
          </p>
          <ul className="mx-auto mt-6 w-fit space-y-3 text-left text-sm text-text-muted md:mx-0">
            <li className="flex items-center gap-3">
              <span className="h-1 w-1 rounded-full bg-text-muted" />
              Week, month, quarter and custom date ranges
            </li>
            <li className="flex items-center gap-3">
              <span className="h-1 w-1 rounded-full bg-text-muted" />
              Automatic alerts for categories trending up
            </li>
            <li className="flex items-center gap-3">
              <span className="h-1 w-1 rounded-full bg-text-muted" />
              Multi-currency support, 10 currencies included
            </li>
          </ul>
        </div>

        <PhoneMockup
          src={analytics}
          alt="Jebbo analytics: spent, income, net saved and daily average for the month, with changes vs last period"
          className="shrink-0"
        />
      </div>
    </section>
  )
}
