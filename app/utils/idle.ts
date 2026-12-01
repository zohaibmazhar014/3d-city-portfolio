export function afterFirstPaint(fn: () => void) {
  if (typeof window === 'undefined') return

  const run = () => {
    const idle = window.requestIdleCallback
    if (typeof idle === 'function') idle(() => fn(), { timeout: 450 })
    else window.setTimeout(fn, 0)
  }

  requestAnimationFrame(() => requestAnimationFrame(run))
}
