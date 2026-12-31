"use client"

import { useEffect, useState } from "react"

const PLATFORM_SCRIPT_URL = "https://elfsightcdn.com/platform.js"

let platformScriptPromise: Promise<void> | null = null

function loadElfsightPlatform(): Promise<void> {
  if (platformScriptPromise) return platformScriptPromise

  platformScriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${PLATFORM_SCRIPT_URL}"]`,
    )

    if (existing) {
      if (existing.dataset.loaded === "true") {
        resolve()
        return
      }
      existing.addEventListener("load", () => resolve(), { once: true })
      existing.addEventListener("error", () => reject(new Error("Elfsight script failed to load")), {
        once: true,
      })
      return
    }

    const script = document.createElement("script")
    script.src = PLATFORM_SCRIPT_URL
    script.async = true
    script.addEventListener(
      "load",
      () => {
        script.dataset.loaded = "true"
        resolve()
      },
      { once: true },
    )
    script.addEventListener(
      "error",
      () => {
        platformScriptPromise = null
        reject(new Error("Elfsight script failed to load"))
      },
      { once: true },
    )
    document.body.appendChild(script)
  })

  return platformScriptPromise
}

export function ElfsightWidget({
  appId,
  lazy = true,
}: {
  appId: string
  lazy?: boolean
}) {
  // The third-party script rewrites the placeholder node, so it must only exist
  // after hydration to keep the server and client markup identical.
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    let cancelled = false

    loadElfsightPlatform()
      .then(() => {
        if (cancelled) return
        // Pick up widgets that mounted after the platform script first scanned the DOM.
        const elfsight = (window as unknown as { ElfSightWidget?: { init?: () => void } })
          .ElfSightWidget
        try {
          elfsight?.init?.()
        } catch {
          // Re-initialization is best effort; the script already scans mounted widgets.
        }
      })
      .catch((error) => {
        console.warn("[v0] Elfsight widget failed to load:", error)
      })

    return () => {
      cancelled = true
    }
  }, [mounted])

  if (!mounted) return null

  return (
    <div
      className={`elfsight-app-${appId}`}
      data-elfsight-app-lazy={lazy ? "" : undefined}
    />
  )
}
