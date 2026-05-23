"use client"

import { useCallback, useEffect, useId, useRef, useState } from "react"
import { Accessibility, Minus, Plus, RotateCcw, X } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  A11Y_PROFILES,
  applyAccessibilitySettings,
  DEFAULT_A11Y_SETTINGS,
  loadAccessibilitySettings,
  saveAccessibilitySettings,
  settingsMatchProfile,
  type AccessibilityProfileId,
  type AccessibilitySettings,
  type FontScale,
} from "@/lib/accessibility"

const FONT_STEPS: FontScale[] = [1, 1.1, 1.15, 1.25]

const PROFILES: { id: Exclude<AccessibilityProfileId, null>; label: string }[] = [
  { id: "low-vision", label: "Low vision" },
  { id: "readable", label: "Readable text" },
  { id: "keyboard", label: "Keyboard focus" },
]

function ToggleRow({
  id,
  label,
  description,
  checked,
  onChange,
}: {
  id: string
  label: string
  description: string
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  return (
    <div className="flex items-start justify-between gap-3 py-2">
      <div className="min-w-0">
        <label htmlFor={id} className="text-sm font-medium text-gray-900 cursor-pointer">
          {label}
        </label>
        <p className="text-xs text-body-muted mt-0.5">{description}</p>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue focus-visible:ring-offset-2",
          checked ? "bg-primary-blue" : "bg-gray-300"
        )}
      >
        <span
          className={cn(
            "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition-transform mt-0.5",
            checked ? "translate-x-5 ml-0.5" : "translate-x-0.5"
          )}
        />
      </button>
    </div>
  )
}

export default function AccessibilityWidget() {
  const panelId = useId()
  const titleId = useId()
  const panelRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [settings, setSettings] = useState<AccessibilitySettings>(DEFAULT_A11Y_SETTINGS)
  const [hydrated, setHydrated] = useState(false)

  const updateSettings = useCallback((next: AccessibilitySettings) => {
    setSettings(next)
    applyAccessibilitySettings(next)
    saveAccessibilitySettings(next)
  }, [])

  useEffect(() => {
    const stored = loadAccessibilitySettings()
    setSettings(stored)
    applyAccessibilitySettings(stored)
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [open])

  const fontIndex = FONT_STEPS.indexOf(settings.fontScale)

  const decreaseFont = () => {
    if (fontIndex > 0) {
      updateSettings({ ...settings, fontScale: FONT_STEPS[fontIndex - 1] })
    }
  }

  const increaseFont = () => {
    if (fontIndex < FONT_STEPS.length - 1) {
      updateSettings({ ...settings, fontScale: FONT_STEPS[fontIndex + 1] })
    }
  }

  const applyProfile = (profileId: Exclude<AccessibilityProfileId, null>) => {
    if (settingsMatchProfile(settings, profileId)) {
      updateSettings(DEFAULT_A11Y_SETTINGS)
      return
    }
    updateSettings(A11Y_PROFILES[profileId])
  }

  const resetAll = () => {
    updateSettings(DEFAULT_A11Y_SETTINGS)
  }

  const activeProfile = PROFILES.find((p) => settingsMatchProfile(settings, p.id))?.id

  if (!hydrated) {
    return null
  }

  return (
    <div className="a11y-widget-root fixed bottom-5 right-5 z-[9990] flex flex-col items-end gap-3">
      {open && (
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="w-[min(100vw-2rem,22rem)] rounded-xl border border-gray-200 bg-white shadow-2xl overflow-hidden"
        >
          <div className="flex items-center justify-between gap-2 px-4 py-3 bg-primary-blue text-white">
            <div className="flex items-center gap-2 min-w-0">
              <Accessibility className="w-5 h-5 shrink-0" aria-hidden="true" />
              <h2 id={titleId} className="text-sm font-semibold font-heading truncate">
                Accessibility options
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                triggerRef.current?.focus()
              }}
              className="p-1.5 rounded-lg hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-blue"
              aria-label="Close accessibility options"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="px-4 py-3 max-h-[min(70vh,28rem)] overflow-y-auto space-y-4">
            <section aria-labelledby={`${panelId}-font`}>
              <h3 id={`${panelId}-font`} className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
                Text size
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={decreaseFont}
                  disabled={fontIndex <= 0}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-800 hover:bg-gray-50 disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue"
                  aria-label="Decrease text size"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="flex-1 text-center text-sm font-medium text-gray-800" aria-live="polite">
                  {Math.round(settings.fontScale * 100)}%
                </span>
                <button
                  type="button"
                  onClick={increaseFont}
                  disabled={fontIndex >= FONT_STEPS.length - 1}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-800 hover:bg-gray-50 disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue"
                  aria-label="Increase text size"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>

            <section aria-labelledby={`${panelId}-profiles`}>
              <h3 id={`${panelId}-profiles`} className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
                Quick profiles
              </h3>
              <div className="flex flex-wrap gap-2">
                {PROFILES.map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => applyProfile(id)}
                    aria-pressed={activeProfile === id}
                    className={cn(
                      "px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue focus-visible:ring-offset-2",
                      activeProfile === id
                        ? "bg-primary-blue text-white border-primary-blue"
                        : "bg-white text-gray-800 border-gray-200 hover:border-primary-blue/40"
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </section>

            <section aria-labelledby={`${panelId}-toggles`}>
              <h3 id={`${panelId}-toggles`} className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">
                Display
              </h3>
              <ToggleRow
                id={`${panelId}-contrast`}
                label="High contrast"
                description="Stronger contrast for text and backgrounds"
                checked={settings.highContrast}
                onChange={(highContrast) => updateSettings({ ...settings, highContrast })}
              />
              <ToggleRow
                id={`${panelId}-readable`}
                label="Readable text"
                description="Increased spacing and clear font"
                checked={settings.readableText}
                onChange={(readableText) => updateSettings({ ...settings, readableText })}
              />
              <ToggleRow
                id={`${panelId}-links`}
                label="Highlight links"
                description="Underline and emphasize links"
                checked={settings.highlightLinks}
                onChange={(highlightLinks) => updateSettings({ ...settings, highlightLinks })}
              />
              <ToggleRow
                id={`${panelId}-focus`}
                label="Enhanced keyboard focus"
                description="Visible outlines for keyboard navigation"
                checked={settings.enhancedFocus}
                onChange={(enhancedFocus) => updateSettings({ ...settings, enhancedFocus })}
              />
              <ToggleRow
                id={`${panelId}-motion`}
                label="Reduce motion"
                description="Minimize animations and transitions"
                checked={settings.reduceMotion}
                onChange={(reduceMotion) => updateSettings({ ...settings, reduceMotion })}
              />
            </section>

            <button
              type="button"
              onClick={resetAll}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-800 hover:bg-gray-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Reset all settings
            </button>
          </div>
        </div>
      )}

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-haspopup="dialog"
        aria-label={open ? "Close accessibility options" : "Open accessibility options"}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-blue text-white shadow-lg hover:bg-blue-800 hover:shadow-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue focus-visible:ring-offset-2"
      >
        {open ? (
          <X className="w-5 h-5" aria-hidden="true" />
        ) : (
          <Accessibility className="w-5 h-5" aria-hidden="true" />
        )}
      </button>
    </div>
  )
}
