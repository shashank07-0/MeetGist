import { ArrowRight, Check, Mic, Monitor, FileText, CheckSquare , Sun , Moon } from 'lucide-react';

export default function LandingPage({ onGetStarted, onSignIn, theme, onToggleTheme }) {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-on-canvas selection:bg-accent-subtle selection:text-on-accent-subtle scroll-smooth">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-canvas/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 shrink-0 group cursor-pointer"
          >
            <span className="w-7 h-7 rounded-[6px] bg-accent text-on-accent inline-flex items-center justify-center transition-transform duration-150 group-hover:scale-105">
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12V4l5 4 5-4v8" />
              </svg>
            </span>
            <span className="text-[15px] font-semibold text-on-surface tracking-tight">MeetGist</span>
          </button>

          <nav aria-label="Landing navigation" className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-[13px] font-medium text-on-surface-subtle hover:text-on-surface transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-[13px] font-medium text-on-surface-subtle hover:text-on-surface transition-colors">
              How it works
            </a>
            <a href="#preview" className="text-[13px] font-medium text-on-surface-subtle hover:text-on-surface transition-colors">
              Preview
            </a>
          </nav>

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-[6px] text-muted hover:text-on-surface hover:bg-surface-subtle transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={onSignIn}
              className="text-[13px] font-medium text-on-surface hover:text-accent transition-colors px-2 py-1 cursor-pointer"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={onGetStarted}
              className="inline-flex items-center justify-center px-4 py-2 rounded-[6px] bg-primary text-on-primary border border-primary hover:bg-accent hover:border-accent text-[13px] font-medium transition-colors cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-[1320px] mx-auto px-6 lg:px-8 pt-14 pb-20 lg:pt-20 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col gap-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-accent-subtle border border-border text-on-accent-subtle">
                <span className="w-1.5 h-1.5 rounded-full bg-accent rec-pulse" />
                <span className="text-[12px] font-medium">Your meetings, organized intelligently.</span>
              </div>

              <h1 className="text-[36px] lg:text-[52px] leading-[1.12] font-semibold tracking-[-0.03em] text-on-canvas">
                Meetings happen. Ideas shouldn&apos;t get lost.
              </h1>

              <p className="text-[14px] lg:text-[15px] leading-relaxed text-muted max-w-lg">
                Capture every conversation, preserve important slides and turn discussions into meaningful action with AI.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onGetStarted}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[6px] bg-primary text-on-primary border border-primary hover:bg-accent hover:border-accent text-[13px] font-medium transition-all cursor-pointer"
                >
                  <span>Start for Free</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-[6px] bg-surface text-on-surface border border-border hover:border-border-strong hover:bg-surface-subtle text-[13px] font-medium transition-colors"
                >
                  Explore Features
                </a>
              </div>

              <div className="pt-4 border-t border-border flex flex-wrap items-center gap-6 text-muted">
                <div className="flex items-center gap-1.5 text-[12px] font-medium">
                  <Check className="w-4 h-4 text-accent" />
                  <span>Live speaker transcript</span>
                </div>
                <div className="flex items-center gap-1.5 text-[12px] font-medium">
                  <Check className="w-4 h-4 text-accent" />
                  <span>Auto-captured slides</span>
                </div>
                <div className="flex items-center gap-1.5 text-[12px] font-medium">
                  <Check className="w-4 h-4 text-accent" />
                  <span>Structured action items</span>
                </div>
              </div>
            </div>

            {/* Right 3D Floating Preview */}
            <div className="lg:col-span-7 scene-3d relative py-8 lg:py-4">
              <div className="absolute inset-4 rounded-[10px] bg-accent-subtle/60 border border-border -z-10" />

              <div className="float-stage bg-surface border border-border rounded-[10px] overflow-hidden mx-auto max-w-[600px]">
                <div className="px-4 py-2.5 bg-surface-subtle border-b border-border flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
                    <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
                    <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
                    <span className="ml-2 text-[12px] font-medium text-on-surface-subtle">Project Architecture Discussion</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface border border-border">
                    <span className="w-1.5 h-1.5 rounded-full bg-recording rec-pulse" />
                    <span className="text-[11px] font-medium text-on-surface tabular-nums">24:18</span>
                  </div>
                </div>

                <div className="grid grid-cols-12 bg-canvas/40">
                  <div className="col-span-7 p-3 border-r border-border flex flex-col gap-2">
                    <div className="aspect-video rounded-[6px] border border-border bg-surface p-3 flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[10px] text-muted">
                        <span className="font-medium text-on-surface">System Topology v2</span>
                        <span className="text-accent font-medium">Slide 4</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 my-auto">
                        <div className="h-9 rounded border border-border bg-canvas flex items-center justify-center text-[9px] font-medium text-on-surface-subtle">Client</div>
                        <div className="h-9 rounded border border-accent bg-accent-subtle flex items-center justify-center text-[9px] font-semibold text-on-accent-subtle">Edge Proxy</div>
                        <div className="h-9 rounded border border-border bg-canvas flex items-center justify-center text-[9px] font-medium text-on-surface-subtle">Read Replica</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      <div className="rounded border border-accent bg-accent-subtle/40 aspect-video flex items-center justify-center text-[9px] text-accent font-medium">Architecture</div>
                      <div className="rounded border border-border bg-surface aspect-video flex items-center justify-center text-[9px] text-muted">Latency</div>
                      <div className="rounded border border-border bg-surface aspect-video flex items-center justify-center text-[9px] text-muted">Rollout</div>
                    </div>
                  </div>
                  <div className="col-span-5 p-3 bg-surface flex flex-col gap-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-medium text-on-surface">Live Transcript</span>
                      <div className="flex items-end gap-0.5 h-3">
                        <span className="w-0.5 h-2 bg-accent rounded-full wave-bar" style={{ animationDelay: '0ms' }} />
                        <span className="w-0.5 h-3 bg-accent rounded-full wave-bar" style={{ animationDelay: '180ms' }} />
                        <span className="w-0.5 h-1.5 bg-accent rounded-full wave-bar" style={{ animationDelay: '320ms' }} />
                        <span className="w-0.5 h-2.5 bg-accent rounded-full wave-bar" style={{ animationDelay: '120ms' }} />
                      </div>
                    </div>
                    <div className="text-[11px] flex flex-col gap-2">
                      <div className="p-2 rounded bg-canvas border border-border">
                        <div className="flex items-center justify-between text-muted mb-0.5">
                          <span className="font-medium text-on-surface">Hannah Lin</span>
                          <span className="tabular-nums">23:41</span>
                        </div>
                        <p className="text-on-surface-subtle leading-snug">Routing reads to regional replicas cuts p95 latency below 45ms.</p>
                      </div>
                      <div className="p-2 rounded bg-urgent border-l-2 border-urgent-border">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="font-medium text-on-urgent">Architecture</span>
                          <span className="text-muted tabular-nums">24:05</span>
                        </div>
                        <p className="text-on-surface leading-snug">Edge proxy handles failover before Jan 15 freeze.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Card A */}
              <div className="float-layer-a hidden sm:flex items-center gap-3 bg-surface border border-border rounded-[8px] px-4 py-3 absolute -bottom-2 left-2 lg:-left-4 z-20">
                <div className="w-9 h-9 rounded-[6px] bg-accent text-on-accent flex items-center justify-center shrink-0">
                  <div className="flex items-end gap-0.5 h-4">
                    <span className="w-0.5 h-2 bg-on-accent rounded-full wave-bar" style={{ animationDelay: '0ms' }} />
                    <span className="w-0.5 h-4 bg-on-accent rounded-full wave-bar" style={{ animationDelay: '150ms' }} />
                    <span className="w-0.5 h-2.5 bg-on-accent rounded-full wave-bar" style={{ animationDelay: '300ms' }} />
                    <span className="w-0.5 h-3.5 bg-on-accent rounded-full wave-bar" style={{ animationDelay: '90ms' }} />
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-[12px] font-medium text-on-surface">Live Audio Capture</span>
                  <span className="text-[11px] text-muted">No bot joins your call</span>
                </div>
              </div>

              {/* Floating Card B */}
              <div className="float-layer-b hidden sm:flex flex-col gap-1.5 bg-surface border border-border rounded-[8px] p-3.5 w-[230px] absolute -top-2 right-2 lg:-right-3 z-20">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-accent">Action Item Extracted</span>
                  <span className="w-2 h-2 rounded-full bg-accent" />
                </div>
                <p className="text-[12px] font-medium text-on-surface leading-snug">Verify eu-west-1 IAM role propagation</p>
                <div className="flex items-center justify-between pt-1.5 border-t border-border">
                  <span className="text-[11px] text-muted">Marcus Chen</span>
                  <span className="text-[11px] font-medium text-on-accent-subtle bg-accent-subtle px-1.5 py-0.5 rounded-[4px] tabular-nums">Jan 10</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="border-t border-border bg-surface py-20 lg:py-24">
          <div className="max-w-[1320px] mx-auto px-6 lg:px-8 flex flex-col gap-14">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="text-[12px] font-medium text-accent uppercase tracking-wider">Capabilities</span>
              <h2 className="text-[28px] lg:text-[38px] leading-[1.15] font-semibold tracking-[-0.025em] text-on-surface">
                Everything important from every meeting.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Feature 1 */}
              <article className="bg-canvas border border-border rounded-[10px] p-8 flex flex-col justify-between gap-6 hover:border-border-strong transition-colors">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-[6px] bg-accent-subtle text-on-accent-subtle border border-border inline-flex items-center justify-center">
                      <Mic className="w-4 h-4" />
                    </span>
                    <div className="flex items-end gap-1 h-4 px-2.5 py-1 rounded-full bg-surface border border-border">
                      <span className="w-0.5 h-2 bg-accent rounded-full wave-bar" style={{ animationDelay: '0ms' }} />
                      <span className="w-0.5 h-3.5 bg-accent rounded-full wave-bar" style={{ animationDelay: '140ms' }} />
                      <span className="w-0.5 h-2 bg-accent rounded-full wave-bar" style={{ animationDelay: '280ms' }} />
                      <span className="w-0.5 h-3 bg-accent rounded-full wave-bar" style={{ animationDelay: '90ms' }} />
                    </div>
                  </div>
                  <h3 className="text-[18px] font-semibold text-on-surface mt-2">Live Transcription</h3>
                  <ul className="flex flex-col gap-1.5 text-[13px] text-muted">
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" />Real-time tab audio & mic mixing</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" />Timestamped conversation lines</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" />Keyword-based urgency detection</li>
                  </ul>
                </div>

                <div className="bg-surface border border-border rounded-[8px] p-4 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-medium text-on-surface">Hannah Lin</span>
                    <span className="text-[11px] text-muted tabular-nums font-mono">04:12</span>
                  </div>
                  <p className="text-[13px] text-on-surface-subtle">Let&apos;s keep the edge proxy stateless so regional failover stays instant.</p>
                </div>
              </article>

              {/* Feature 2 */}
              <article className="bg-canvas border border-border rounded-[10px] p-8 flex flex-col justify-between gap-6 hover:border-border-strong transition-colors">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-[6px] bg-accent-subtle text-on-accent-subtle border border-border inline-flex items-center justify-center">
                      <Monitor className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-surface border border-border text-on-surface-subtle">Auto-captured</span>
                  </div>
                  <h3 className="text-[18px] font-semibold text-on-surface mt-2">Automatic Slide Capture</h3>
                  <ul className="flex flex-col gap-1.5 text-[13px] text-muted">
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" />Capture presentation slides automatically</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" />Preserve important visual context</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" />Organize slides by meeting</li>
                  </ul>
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <div className="slide-3d-stack-1 w-48 aspect-video rounded-[6px] border border-border bg-surface p-3 flex flex-col justify-between shrink-0">
                    <span className="text-[10px] font-medium text-on-surface">p95 Latency Benchmarks</span>
                    <div className="flex items-end gap-1.5 h-10">
                      <span className="w-full h-10 bg-border-strong rounded-t-sm" />
                      <span className="w-full h-7 bg-border-strong rounded-t-sm" />
                      <span className="w-full h-4 bg-accent rounded-t-sm" />
                    </div>
                  </div>
                  <div className="slide-3d-stack-2 w-40 aspect-video rounded-[6px] border border-border bg-surface p-3 hidden sm:flex flex-col justify-between shrink-0">
                    <span className="text-[10px] font-medium text-muted">Q1 Rollout</span>
                    <div className="space-y-1.5">
                      <div className="h-1.5 w-full rounded bg-surface-subtle" />
                      <div className="h-1.5 w-3/4 rounded bg-accent-subtle" />
                    </div>
                  </div>
                </div>
              </article>

              {/* Feature 3 */}
              <article className="bg-canvas border border-border rounded-[10px] p-8 flex flex-col justify-between gap-6 hover:border-border-strong transition-colors">
                <div className="flex flex-col gap-2">
                  <span className="w-9 h-9 rounded-[6px] bg-accent-subtle text-on-accent-subtle border border-border inline-flex items-center justify-center">
                    <FileText className="w-4 h-4" />
                  </span>
                  <h3 className="text-[18px] font-semibold text-on-surface mt-2">AI Meeting Summaries</h3>
                  <ul className="flex flex-col gap-1.5 text-[13px] text-muted">
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" />Executive summaries</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" />Key discussion points</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" />Important decisions</li>
                  </ul>
                </div>

                <div className="bg-surface border border-border rounded-[8px] p-4 flex flex-col gap-2">
                  <span className="text-[11px] font-medium text-accent uppercase tracking-wider">Important Decision</span>
                  <p className="text-[13px] text-on-surface border-l-2 border-accent pl-3 leading-relaxed">
                    Approved read-replica routing at the edge proxy to bring p95 latency from 140ms down to 42ms.
                  </p>
                </div>
              </article>

              {/* Feature 4 */}
              <article className="bg-canvas border border-border rounded-[10px] p-8 flex flex-col justify-between gap-6 hover:border-border-strong transition-colors">
                <div className="flex flex-col gap-2">
                  <span className="w-9 h-9 rounded-[6px] bg-accent-subtle text-on-accent-subtle border border-border inline-flex items-center justify-center">
                    <CheckSquare className="w-4 h-4" />
                  </span>
                  <h3 className="text-[18px] font-semibold text-on-surface mt-2">Action Items</h3>
                  <ul className="flex flex-col gap-1.5 text-[13px] text-muted">
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" />Identify tasks automatically</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" />Extract responsibilities and owners</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" />Organize follow-ups cleanly</li>
                  </ul>
                </div>

                <div className="bg-surface border border-border rounded-[8px] divide-y divide-border">
                  <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-4 h-4 rounded-[4px] bg-accent text-on-accent inline-flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" />
                      </span>
                      <span className="text-[13px] text-muted line-through">Share Q1 latency benchmarks</span>
                    </div>
                    <span className="text-[11px] text-muted">Priya</span>
                  </div>
                  <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-4 h-4 rounded-[4px] border border-border-strong shrink-0" />
                      <span className="text-[13px] text-on-surface">Verify eu-west-1 IAM role propagation</span>
                    </div>
                    <span className="text-[11px] font-medium text-on-accent-subtle bg-accent-subtle px-2 py-0.5 rounded-[4px]">Marcus</span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="border-t border-border bg-canvas py-20 lg:py-24">
          <div className="max-w-[1320px] mx-auto px-6 lg:px-8 flex flex-col gap-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="text-[12px] font-medium text-accent uppercase tracking-wider">Workflow</span>
                <h2 className="text-[28px] lg:text-[38px] leading-[1.15] font-semibold tracking-[-0.025em] text-on-canvas">
                  From live conversation to clear follow-through.
                </h2>
              </div>
              <button
                type="button"
                onClick={onGetStarted}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent hover:underline cursor-pointer"
              >
                <span>Try the live workspace</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
              <svg className="hidden md:block absolute top-11 left-[16%] w-[68%] h-4 pointer-events-none" viewBox="0 0 600 16" fill="none">
                <line x1="0" y1="8" x2="600" y2="8" stroke="#315B48" strokeWidth="1.5" className="flow-line" />
              </svg>

              {[
                { num: '01', tag: 'Start', title: 'Start your meeting.', desc: 'Open your MeetGist workspace, share your Google Meet tab with audio, and start recording.' },
                { num: '02', tag: 'Capture', title: 'Capture speech and slides.', desc: 'Live audio is transcribed in real time while important slides are automatically saved to your timeline.' },
                { num: '03', tag: 'Deliver', title: 'Get structured summaries.', desc: 'End the session to receive an executive summary, key discussion points, and action items.' },
              ].map((step) => (
                <div key={step.num} className="bg-surface border border-border rounded-[10px] p-6 flex flex-col gap-4 relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-full bg-accent text-on-accent text-[13px] font-medium inline-flex items-center justify-center tabular-nums">
                      {step.num}
                    </span>
                    <span className="text-[12px] text-muted">{step.tag}</span>
                  </div>
                  <h3 className="text-[15px] font-semibold text-on-surface">{step.title}</h3>
                  <p className="text-[13px] text-muted leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Product Preview */}
        <section id="preview" className="border-t border-border bg-surface py-20 lg:py-24">
          <div className="max-w-[1320px] mx-auto px-6 lg:px-8 flex flex-col gap-10">
            <div className="text-center max-w-2xl mx-auto flex flex-col gap-2">
              <span className="text-[12px] font-medium text-accent uppercase tracking-wider">Product Preview</span>
              <h2 className="text-[28px] lg:text-[38px] leading-[1.15] font-semibold tracking-[-0.025em] text-on-surface">
                Built for calm focus during live calls.
              </h2>
              <p className="text-[14px] text-muted">
                Every control sits where you expect it: shared screen on the left, captured slides below, and a living transcript on the right.
              </p>
            </div>

            <div className="bg-canvas border border-border rounded-[10px] overflow-hidden shadow-[0_20px_50px_-15px_rgba(24,24,27,0.1)]">
              <div className="px-6 py-3 bg-surface border-b border-border flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-[15px] font-semibold text-on-surface">Project Architecture Discussion</span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-canvas border border-border text-[12px] font-medium">
                    <span className="w-2 h-2 rounded-full bg-recording rec-pulse" />
                    <span className="text-on-surface">Recording</span>
                    <span className="text-muted tabular-nums font-mono">24:18</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1.5 rounded-[6px] bg-surface border border-border text-[12px] text-on-surface">Share Screen</span>
                  <span className="px-3 py-1.5 rounded-[6px] bg-surface border border-border text-[12px] text-on-surface">Capture Slide</span>
                  <button
                    type="button"
                    onClick={onGetStarted}
                    className="px-3.5 py-1.5 rounded-[6px] bg-primary text-on-primary text-[12px] font-medium hover:bg-accent transition-colors cursor-pointer"
                  >
                    Open Live Room
                  </button>
                </div>
              </div>

              <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 flex flex-col gap-4">
                  <div className="aspect-video rounded-[8px] border border-border bg-surface p-6 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-[12px] text-muted">
                      <span className="font-medium text-on-surface">Core-API-Architecture.key</span>
                      <span className="text-[11px] font-medium text-on-accent-subtle bg-accent-subtle px-2 py-0.5 rounded-[4px]">Auto-capture on</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 my-auto">
                      <div className="h-20 rounded-[8px] border border-border bg-canvas flex items-center justify-center text-[12px] font-medium text-on-surface-subtle">API Gateway</div>
                      <div className="h-20 rounded-[8px] border-2 border-accent bg-accent-subtle/50 flex items-center justify-center text-[12px] font-semibold text-on-accent-subtle">Edge Proxy</div>
                      <div className="h-20 rounded-[8px] border border-border bg-canvas flex items-center justify-center text-[12px] font-medium text-on-surface-subtle">Read Replicas</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-2.5">
                    {['Architecture', 'p95 Latency', 'Rollout Plan', 'Cost Table'].map((label, idx) => (
                      <div key={label} className={`rounded-[6px] aspect-video bg-surface border flex items-center justify-center text-[11px] font-medium ${idx === 0 ? 'border-2 border-accent text-accent' : 'border-border text-muted'}`}>
                        {label}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-surface border border-border rounded-[8px] p-4 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between border-b border-border pb-2.5">
                      <span className="text-[14px] font-semibold text-on-surface">Live Transcript</span>
                      <span className="text-[11px] text-muted">3 speakers</span>
                    </div>
                    <div className="text-[12px] space-y-1">
                      <div className="flex justify-between text-muted">
                        <span className="font-medium text-on-surface">Hannah Lin</span>
                        <span className="font-mono">04:10</span>
                      </div>
                      <p className="text-on-surface-subtle">Read traffic terminates at the regional edge before hitting the primary cluster.</p>
                    </div>
                    <div className="bg-urgent border-l-2 border-urgent-border p-2.5 rounded-r-[6px] text-[12px] space-y-1">
                      <div className="flex justify-between">
                        <span className="font-medium text-on-urgent">Blocker · Marcus Chen</span>
                        <span className="text-muted font-mono">18:46</span>
                      </div>
                      <p className="text-on-surface">IAM role propagation in eu-west-1 is failing our smoke check before the Jan 15 freeze.</p>
                    </div>
                    <div className="text-[12px] space-y-1">
                      <div className="flex justify-between text-muted">
                        <span className="font-medium text-on-surface">Priya Nair</span>
                        <span className="font-mono">22:15</span>
                      </div>
                      <p className="text-on-surface-subtle">I&apos;ll attach the Q1 latency benchmarks to the summary after we wrap.</p>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-border flex gap-2">
                    <div className="flex-1 px-3 py-2 rounded-[6px] bg-canvas border border-border text-[12px] text-muted">
                      Add a note or highlight...
                    </div>
                    <span className="px-3.5 py-2 rounded-[6px] bg-primary text-on-primary text-[12px] font-medium">Add</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-accent text-on-accent py-20 px-6 lg:px-8 text-center">
          <div className="max-w-xl mx-auto flex flex-col items-center gap-5">
            <h2 className="text-[28px] lg:text-[38px] font-semibold tracking-[-0.025em]">
              Make every meeting count.
            </h2>
            <p className="text-[14px] text-accent-subtle">
              Turn live conversations and presentation slides into structured clarity for your entire team.
            </p>
            <button
              type="button"
              onClick={onGetStarted}
              className="mt-1 inline-flex items-center gap-2 px-6 py-3 rounded-[6px] bg-surface text-accent hover:bg-accent-subtle text-[13px] font-medium transition-colors cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-canvas py-6 px-6 lg:px-8">
        <div className="max-w-[1320px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-muted">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded bg-accent text-on-accent inline-flex items-center justify-center text-[10px] font-bold">M</span>
            <span className="font-semibold text-on-surface">MeetGist</span>
            <span>· © 2026 MeetGist</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="#features" className="hover:text-on-surface transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-on-surface transition-colors">How it works</a>
            <button type="button" onClick={onSignIn} className="hover:text-on-surface transition-colors cursor-pointer">Sign In</button>
          </div>
        </div>
      </footer>
    </div>
  );
}