// The canvas and the existing launch label are painted in the same frame.
// Element Timing can tell us when that frame reached the compositor. Keep
// its estimate separate from propagation, which uses only world positions.
export class DisplayClock {
  private label = document.querySelector<HTMLElement>('#launchname')
  private samples = new WeakMap<Element, { submitted: number; frame: { delay: number } }>()
  private observer?: PerformanceObserver
  private previous = 0
  private estimate = 0
  private lastSample = -Infinity
  private interval = 0
  private last?: { delay: number }
  constructor() {
    if (!window.PerformanceObserver?.supportedEntryTypes?.includes('element')) return
    this.observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const { element, renderTime } = entry as PerformanceEntry & { element?: Element; renderTime: number }
        const sample = element && this.samples.get(element)
        if (!sample || !renderTime) continue
        this.samples.delete(element)
        const delay = (renderTime - sample.submitted) / 1000
        if (!(delay > 0 && delay < 0.25)) continue
        sample.frame.delay = delay
        this.estimate = this.estimate ? 0.66 * this.estimate + 0.34 * delay : delay
      }
    })
    this.observer.observe({ type: 'element' })
  }
  tick(now: number) {
    const dt = (now - this.previous) / 1000
    if (dt > 0 && dt < 0.09) this.interval = this.interval ? 0.85 * this.interval + 0.15 * dt : dt
    this.previous = now
  }
  // Sample only frames with transients. For a volley, reuse one estimate
  // across nearby reports. A hidden HUD or unsupported browser needs only
  // the recent frame cadence. Never wait for a readback from the GPU.
  sample() {
    const now = performance.now()
    if (this.last && now - this.lastSample < 120) return this.last
    const frame = { delay: this.estimate || this.interval }
    this.lastSample = now
    this.last = frame
    const label = this.label
    if (this.observer && label && !document.body.classList.contains('clean')) {
      const text = document.createElement('span')
      text.setAttribute('elementtiming', 'afterflare-flash')
      text.style.display = 'inline-block'
      text.textContent = label.textContent
      this.samples.set(text, { submitted: now, frame })
      label.replaceChildren(text)
    }
    return frame
  }
}
