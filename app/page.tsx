import Link from 'next/link';
import { ArrowRight, Thermometer, TreePine, Flame, Wind, Sun, Bolt, Waves, ShieldAlert } from '@/components/Icons';

export default function LandingPage() {
  return (
    <div className="relative isolate overflow-hidden bg-slate-50 dark:bg-slate-950">
      
      {/* Background Micro-Decoration */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
        <div className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-emerald-500 to-cyan-500 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72rem]"></div>
      </div>

      {/* Hero Section */}
      <section className="relative px-6 pt-14 lg:px-8">
        <div className="mx-auto max-w-4xl py-20 sm:py-28 lg:py-36 text-center">
          
          <div className="inline-flex items-center space-x-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400 mb-6 backdrop-blur-sm animate-pulse">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
            <span>Every action counts towards a cooler planet</span>
          </div>

          <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 lg:text-6xl dark:text-white">
            Understand. Track. <br />
            <span className="bg-gradient-to-r from-emerald-600 to-cyan-500 bg-clip-text text-transparent dark:from-emerald-400 dark:to-cyan-400">
              Combat Climate Change
            </span>
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Climate Insight offers real-time statistics, actionable green living guides, and a personal tracker to monitor your sustainable habits. Join the movement to safeguard our environment.
          </p>

          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              href="/dashboard"
              className="rounded-xl bg-slate-900 dark:bg-emerald-500 px-5 py-3 text-base font-semibold text-white shadow-md hover:bg-slate-800 dark:hover:bg-emerald-400 transition-all hover:scale-[1.02] flex items-center gap-1.5"
            >
              Explore Climate Data <ArrowRight size={16} />
            </Link>
            <Link
              href="/actions"
              className="rounded-xl border border-slate-900/10 dark:border-white/10 px-5 py-3 text-base font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-900/5 dark:hover:bg-white/5 transition-all"
            >
              Track Your Action
            </Link>
          </div>

        </div>
      </section>

      {/* Causes Section */}
      <section className="py-20 bg-white dark:bg-slate-900/40 border-y border-slate-900/5 dark:border-white/5">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white lg:text-4xl">
              What Drives Climate Change?
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              Human industrialization and consumption have accelerated the concentration of greenhouse gases, warming our planet at an unprecedented rate.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-12 lg:max-w-none lg:grid-cols-4">
              
              <div className="flex flex-col bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-shadow">
                <dt className="text-xl font-bold leading-7 text-slate-900 dark:text-white flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600 dark:text-orange-400">
                    <Flame size={20} />
                  </span>
                  Fossil Fuels
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  <p className="flex-auto">Burning coal, oil, and gas releases massive amounts of carbon dioxide (CO₂) and nitrous oxide, trapping heat in the atmosphere.</p>
                </dd>
              </div>

              <div className="flex flex-col bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-shadow">
                <dt className="text-xl font-bold leading-7 text-slate-900 dark:text-white flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <TreePine size={20} />
                  </span>
                  Deforestation
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  <p className="flex-auto">Cutting down forests to clear land destroys carbon sinks that naturally absorb carbon dioxide. The logged carbon is released back into the air.</p>
                </dd>
              </div>

              <div className="flex flex-col bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-shadow">
                <dt className="text-xl font-bold leading-7 text-slate-900 dark:text-white flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <Wind size={20} />
                  </span>
                  Heavy Industry
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  <p className="flex-auto">Manufacturing, cement production, chemical refining, and mining consume intensive energy and emit highly potent fluorinated gases.</p>
                </dd>
              </div>

              <div className="flex flex-col bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-shadow">
                <dt className="text-xl font-bold leading-7 text-slate-900 dark:text-white flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <Sun size={20} />
                  </span>
                  Agriculture
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  <p className="flex-auto">Intensive livestock farming generates methane (CH₄)—a greenhouse gas 28 times more heat-trapping than CO₂ over a century scale.</p>
                </dd>
              </div>

            </dl>
          </div>
        </div>
      </section>

      {/* Effects Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white lg:text-4xl">
              The Critical Consequences
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              A warming planet is not just about hotter summers. It is causing catastrophic disruptions across ecosystems and human populations globally.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:mt-20 lg:max-w-none lg:grid-cols-3">
            
            {/* Effect 1 */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-rose-500/5 to-rose-500/10 p-8 border border-rose-500/10 flex flex-col justify-between h-72">
              <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/10 rounded-bl-full -z-10"></div>
              <div>
                <Thermometer className="text-rose-500 dark:text-rose-400 mb-4" size={32} />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Extreme Thermal Heat</h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  Global heatwaves are becoming more intense and frequent. This triggers prolonged droughts, wild soil erosion, and deadly forest wildfires.
                </p>
              </div>
              <span className="text-sm font-semibold text-rose-600 dark:text-rose-400 tracking-wider uppercase">Rising Temperatures</span>
            </div>

            {/* Effect 2 */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-blue-500/5 to-blue-500/10 p-8 border border-blue-500/10 flex flex-col justify-between h-72">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-bl-full -z-10"></div>
              <div>
                <Waves className="text-blue-500 dark:text-blue-400 mb-4" size={32} />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Glacial Melt & Rising Sea</h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  Warmer waters and melting ice sheets increase ocean levels, threatening low-lying coastal cities, flooding habitats, and causing salt intrusion in agriculture.
                </p>
              </div>
              <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 tracking-wider uppercase">Ocean Ecosystems</span>
            </div>

            {/* Effect 3 */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-amber-500/5 to-amber-500/10 p-8 border border-amber-500/10 flex flex-col justify-between h-72">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-bl-full -z-10"></div>
              <div>
                <ShieldAlert className="text-amber-500 dark:text-amber-400 mb-4" size={32} />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Biodiversity Collapse</h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  Rapid habitat transformations force species into migration or extinction. Acidifying oceans bleach coral reefs, which support 25% of all marine life.
                </p>
              </div>
              <span className="text-sm font-semibold text-amber-600 dark:text-amber-400 tracking-wider uppercase">Habitat Disruption</span>
            </div>

          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        {/* Glow decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-3xl -z-10"></div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div>
              <span className="text-emerald-400 text-base font-semibold tracking-wider uppercase">The Path Forward</span>
              <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl mt-2">
                Climate Solutions Exist. <br />
                We Just Need to Act.
              </h2>
              <p className="mt-4 text-base text-slate-400 leading-relaxed">
                By transforming our carbon output and adopting eco-friendly policies, we can stabilize global temperatures and forge a sustainable, circular economy.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                    <Bolt size={18} />
                  </span>
                  <div>
                    <h4 className="text-xl font-bold text-white">100% Renewable Grid</h4>
                    <p className="text-base text-slate-400 mt-1">Expanding utility solar, offshore wind, and hydro power generation while phasing out coal-powered thermal plants.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                    <TreePine size={18} />
                  </span>
                  <div>
                    <h4 className="text-xl font-bold text-white">Reforestation & Soil Health</h4>
                    <p className="text-base text-slate-400 mt-1">Restoring native forests, protecting wetland buffers, and scaling regenerative agricultural practices.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                    <Sun size={18} />
                  </span>
                  <div>
                    <h4 className="text-xl font-bold text-white">Circular Material Cycles</h4>
                    <p className="text-base text-slate-400 mt-1">Redesigning consumer goods for zero-waste recycling, upgrading composting infrastructure, and eliminating plastics.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual CTA Card */}
            <div className="lg:ml-auto w-full max-w-md bg-slate-800 rounded-3xl p-8 border border-slate-700 shadow-2xl space-y-6">
              <div className="space-y-2">
                <span className="bg-emerald-500/20 text-emerald-300 text-sm px-2.5 py-1 rounded-full font-medium inline-block">
                  Interactive Tracker
                </span>
                <h3 className="text-2xl font-bold">Start Tracking Today</h3>
                <p className="text-base text-slate-400">
                  Every step you log counts towards reducing collective emissions. Start committing to carbon offsets.
                </p>
              </div>

              <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50 space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-450">Your Action List</span>
                  <span className="text-emerald-400">Live Counter</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full w-2/3 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"></div>
                </div>
                <p className="text-sm text-slate-400">Log commutes, dietary adjustments, and energy retrofits to measure impact.</p>
              </div>

              <Link
                href="/actions"
                className="block text-center w-full rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-semibold py-3.5 text-base transition-colors shadow-lg shadow-emerald-500/20"
              >
                Log Your First Action
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Solutions CTA */}
      <section className="py-24 text-center px-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white lg:text-4xl">
          Want to monitor real-time indicators?
        </h2>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
          Visit our Climate Statistics Board to inspect atmospheric CO₂ levels, rising temperatures, and renewable grid adoption.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/dashboard"
            className="rounded-xl bg-slate-900 dark:bg-emerald-500 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-slate-800 dark:hover:bg-emerald-400 transition-colors"
          >
            Launch Climate Dashboard
          </Link>
          <Link
            href="/tips"
            className="rounded-xl border border-slate-900/10 dark:border-white/10 px-6 py-3 text-base font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-900/5 dark:hover:bg-white/5 transition-colors"
          >
            Read Energy Tips
          </Link>
        </div>
      </section>
      
    </div>
  );
}
