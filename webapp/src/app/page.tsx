const introFacts = [
  "7 monthly income streams broken down in plain language",
  "Beginner-friendly action steps for each idea",
  "Red flags so you know exactly what to avoid",
];

const investments = [
  {
    name: "Dividend Growth ETFs",
    subtitle: "Own a basket of companies that raise payouts every year",
    time: "1:45",
    setup:
      "Open a brokerage account, automate a monthly deposit, and buy a low-cost ETF like SCHD or VIG.",
    payout:
      "Funds distribute dividends monthly or quarterly; reinvest them with DRIP until you need the cash.",
    caution:
      "Avoid chasing ultra-high yields - if the payout looks too good to be true, the company may cut it soon.",
  },
  {
    name: "REIT Index Funds",
    subtitle: "Real estate income without tenant headaches",
    time: "3:05",
    setup:
      "Use a tax-advantaged account when possible and buy diversified REIT ETFs like VNQ or SCHH.",
    payout:
      "Most REITs pay monthly thanks to rental contracts; expect 3–5% annual yield.",
    caution:
      "Interest rates move REIT prices; keep a long-term horizon and reinvest dividends to smooth volatility.",
  },
  {
    name: "High-Yield Savings & Money Market Funds",
    subtitle: "Ultra-liquid cash that currently pays 4–5% APY",
    time: "4:32",
    setup:
      "Pick an FDIC- or NCUA-insured bank or a brokerage money market fund, then schedule automatic transfers.",
    payout:
      "Interest credits monthly with zero lock-up, perfect for emergency funds or short-term goals.",
    caution:
      "Rates can fall quickly when the Fed cuts; keep expectations modest and don’t tie up long-term goals here.",
  },
  {
    name: "Peer-to-Peer Business Lending",
    subtitle: "Fund small businesses and earn interest every 30 days",
    time: "6:01",
    setup:
      "Diversify across dozens of loans on platforms like Worthy or Mainvest to spread risk.",
    payout:
      "Borrowers repay principal plus interest monthly; reinvest payments to compound.",
    caution:
      "Some borrowers default - never go all-in, and read platform underwriting standards carefully.",
  },
  {
    name: "Covered Call ETFs",
    subtitle: "Generate option premium without daily trading",
    time: "7:24",
    setup:
      "Look for low-fee funds such as JEPI or QYLD inside a tax-sheltered account to minimize taxes.",
    payout:
      "Option premiums are distributed monthly; combine with dividend reinvestment for smoother cash flow.",
    caution:
      "Upside growth is capped - pair with growth investments so you don’t miss bull markets entirely.",
  },
  {
    name: "Utility Company DRIPs",
    subtitle: "Essential services that pay like clockwork",
    time: "8:36",
    setup:
      "Enroll in dividend reinvestment plans directly with companies like NextEra or Duke Energy for reduced fees.",
    payout:
      "Utilities often pay quarterly but many now offer monthly options - DRIPs compound shares automatically.",
    caution:
      "Regulation can limit growth. Review each company’s debt load before investing.",
  },
  {
    name: "Turnkey Rentals with Property Management",
    subtitle: "Own doors, outsource the day-to-day",
    time: "9:58",
    setup:
      "Partner with vetted turnkey providers, run the numbers with a conservative cash-flow calculator, and secure financing.",
    payout:
      "Rent checks arrive monthly while managers handle repairs and tenant screening.",
    caution:
      "Vacancies and maintenance surprises happen - budget a 10% reserve and insist on transparent reporting.",
  },
];

const timeline = [
  {
    label: "Intro Energy",
    time: "0:00–0:45",
    description:
      "Hook viewers with the lifestyle vision: money arriving while you sleep, then preview the roadmap ahead.",
  },
  {
    label: "Mindset Reset",
    time: "0:45–1:45",
    description:
      "Clarify that passive income requires upfront capital, systems, or both - no lottery tickets here.",
  },
  {
    label: "Core Breakdown",
    time: "1:45–10:45",
    description:
      "Walk through the seven monthly-paying strategies, share action steps, and highlight risk controls.",
  },
  {
    label: "Beginner Blueprint",
    time: "10:45–12:00",
    description:
      "Help viewers stack the ideas into a simple plan: automate deposits, diversify, review quarterly.",
  },
  {
    label: "Call to Action",
    time: "12:00–12:30",
    description:
      "Send them to the checklist download, invite comments, and encourage responsible investing.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 pb-24 pt-16 sm:px-10 lg:px-16">
        <div className="absolute inset-x-0 top-0 -z-10 h-[480px] bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.35),transparent_65%)]" />

        <section className="rounded-3xl border border-white/10 bg-white/5 px-8 py-12 backdrop-blur">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-400/10 px-4 py-1 text-sm font-medium uppercase tracking-[0.2em] text-sky-200">
                Passive Income Playbook
              </span>
              <h1 className="text-4xl font-semibold leading-tight text-slate-50 sm:text-5xl">
                Passive Income: <span className="text-sky-300">7 Investments</span> That Pay You Monthly
              </h1>
              <p className="text-lg text-slate-300">
                Craft a video that makes viewers feel the freedom of cash flow while you sleep. Use this script as your
                on-camera teleprompter, slide deck outline, and call-to-action roadmap.
              </p>
              <ul className="grid gap-3 text-base text-slate-300 sm:grid-cols-2">
                {introFacts.map((fact) => (
                  <li
                    key={fact}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3"
                  >
                    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-500/20 text-sm font-semibold text-sky-200">
                      •
                    </span>
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative w-full max-w-sm self-stretch overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-slate-900 via-slate-950 to-black p-6 shadow-2xl">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Teleprompter Beats</p>
                <div className="space-y-3 text-sm text-slate-200">
                  <p>
                    &ldquo;Have you ever dreamed of making money while you sleep? Imagine checking your bank account and
                    seeing cash roll in even though you didn’t lift a finger. That’s the magic of passive income.&rdquo;
                  </p>
                  <p>
                    &ldquo;By the end of this episode, you’ll know where to start, what to avoid, and the seven
                    monthly-paying investments that make your money work harder than you do.&rdquo;
                  </p>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950 to-transparent" />
            </div>
          </div>
        </section>

        <section className="grid gap-8 rounded-3xl border border-white/10 bg-white/5 px-8 py-12 backdrop-blur lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-slate-50">What is Passive Income?</h2>
            <p className="text-lg text-slate-300">
              Passive income isn’t a lottery ticket; it’s the payoff for front-loading effort or capital so money keeps
              showing up later. Think of it like planting a tree: you water the seed today, nurture it as it grows, and
              eventually enjoy fruit long after the hard work is done.
            </p>
            <div className="space-y-4 text-slate-300">
              <p>
                Use this segment to reframe expectations. Emphasize that real passive income comes from systems, not
                shortcuts: automated transfers, diversified portfolios, and disciplined reinvestment.
              </p>
              <p>
                Set the tone by sharing a personal story - maybe the first time a dividend hit your account overnight.
                Then transition to the playbook you’re about to deliver.
              </p>
            </div>
          </div>
          <div className="grid gap-4">
            <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
              <h3 className="text-xl font-semibold text-slate-100">Segment Checklist</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full border border-sky-400/40 bg-sky-500/10 text-xs font-semibold text-sky-200">
                    1
                  </span>
                  Define passive income versus active hustle; anchor expectations.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full border border-sky-400/40 bg-sky-500/10 text-xs font-semibold text-sky-200">
                    2
                  </span>
                  Share a quick metaphor or story that paints the lifestyle picture.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full border border-sky-400/40 bg-sky-500/10 text-xs font-semibold text-sky-200">
                    3
                  </span>
                  Tease the seven investments so viewers stay hooked for the countdown.
                </li>
              </ul>
            </div>
            <div className="rounded-3xl border border-emerald-400/40 bg-emerald-500/10 p-6 text-sm text-emerald-100">
              <p className="font-semibold uppercase tracking-[0.3em] text-emerald-200">On-Camera Prompt</p>
              <p className="mt-3 text-base">
                &ldquo;Passive income is the cash flow that keeps working after you’ve done the work. It’s not instant,
                but once it’s rolling, it feels like waking up to payday - every month.&rdquo;
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-12 rounded-3xl border border-white/10 bg-white/5 px-8 py-12 backdrop-blur">
          <header className="space-y-4">
            <p className="text-sm uppercase tracking-[0.4em] text-slate-400">1:45–10:45</p>
            <h2 className="text-3xl font-semibold text-slate-50">7 Investments That Pay You Monthly</h2>
            <p className="max-w-3xl text-lg text-slate-300">
              Deliver each idea like a mini-story: open with the promise, show viewers how to start today, and close
              with a caution so they trust you. Use lower-thirds, supporting B-roll, or slides with bullet points pulled
              straight from these cards.
            </p>
          </header>
          <div className="grid gap-6 md:grid-cols-2">
            {investments.map((investment) => (
              <article
                key={investment.name}
                className="group flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-lg transition duration-200 hover:border-sky-400/50 hover:bg-slate-900"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                    <span>{investment.time}</span>
                    <span>Segment</span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-semibold text-slate-50">{investment.name}</h3>
                    <p className="text-sm text-slate-300">{investment.subtitle}</p>
                  </div>
                  <div className="space-y-3 text-sm leading-relaxed text-slate-300">
                    <p>
                      <span className="font-semibold text-sky-200">Game Plan:</span> {investment.setup}
                    </p>
                    <p>
                      <span className="font-semibold text-sky-200">Cash Flow:</span> {investment.payout}
                    </p>
                    <p>
                      <span className="font-semibold text-rose-200">Watch Out:</span> {investment.caution}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-black px-8 py-12 backdrop-blur">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-semibold text-slate-50">Beginner Blueprint</h2>
              <p className="text-lg text-slate-300">
                Tie the episode together with a simple action map viewers can screenshot. Use it as your mid-video
                retention booster and end-of-show recap.
              </p>
              <ol className="space-y-4 text-base text-slate-200">
                <li className="flex gap-4">
                  <span className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-sky-500/20 text-sm font-semibold text-sky-200">
                    1
                  </span>
                  Automate a split deposit: 50% into dividend ETFs, 30% into a high-yield savings buffer, 20% into your
                  highest-conviction play.
                </li>
                <li className="flex gap-4">
                  <span className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-sky-500/20 text-sm font-semibold text-sky-200">
                    2
                  </span>
                  Reinvest payouts for the first 12 months while tracking progress in a simple spreadsheet or budgeting
                  app.
                </li>
                <li className="flex gap-4">
                  <span className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-sky-500/20 text-sm font-semibold text-sky-200">
                    3
                  </span>
                  Schedule quarterly review days to rebalance, refill reserves, and celebrate small wins with your
                  audience.
                </li>
              </ol>
            </div>
            <div className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-sm text-slate-300">
              <h3 className="text-xl font-semibold text-slate-50">B-Roll & Visual Prompts</h3>
              <ul className="space-y-3">
                <li>• Slow zoom on a phone lock screen displaying an overnight dividend notification.</li>
                <li>• Screen recordings of automating transfers inside a banking app.</li>
                <li>• Spreadsheet shot tracking monthly cash flow stacking over time.</li>
                <li>• Ending montage: you enjoying free time while the cash flow ticker keeps counting.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 px-8 py-12 backdrop-blur">
          <header className="space-y-4">
            <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Episode Timeline</p>
            <h2 className="text-3xl font-semibold text-slate-50">Keep Viewers Hooked</h2>
            <p className="text-lg text-slate-300">
              Use this rundown to plan camera angles, music shifts, and lower-third graphics before you hit record.
            </p>
          </header>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {timeline.map((item) => (
              <div key={item.label} className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{item.time}</p>
                <h3 className="mt-3 text-xl font-semibold text-slate-50">{item.label}</h3>
                <p className="mt-2 text-sm text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-sky-400/40 bg-sky-500/10 px-8 py-12 text-slate-100">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-4">
              <h2 className="text-3xl font-semibold">Call to Action Script</h2>
              <p className="text-lg text-slate-200">
                Stick the landing with a confident CTA that pushes viewers to keep learning while respecting their
                trust.
              </p>
            </div>
            <div className="rounded-3xl border border-white/20 bg-slate-950/60 p-6 text-sm text-slate-200 shadow-lg">
              <p className="leading-relaxed">
                &ldquo;If you’re ready to make your money clock in for you, grab the Passive Income Starter Checklist
                linked below. Drop a comment with the cash-flow stream you’re starting this month, and subscribe so you
                never miss the next wealth-building play.&rdquo;
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
