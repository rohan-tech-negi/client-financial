export type FontScale = 1 | 1.1 | 1.15 | 1.25

export type AccessibilitySettings = {
  fontScale: FontScale
  highContrast: boolean
  readableText: boolean
  highlightLinks: boolean
  enhancedFocus: boolean
  reduceMotion: boolean
}

export const A11Y_STORAGE_KEY = "ashok-bhandari-a11y-settings"

export const DEFAULT_A11Y_SETTINGS: AccessibilitySettings = {
  fontScale: 1,
  highContrast: false,
  readableText: false,
  highlightLinks: false,
  enhancedFocus: false,
  reduceMotion: false,
}

export type AccessibilityProfileId = "low-vision" | "readable" | "keyboard" | null

export const A11Y_PROFILES: Record<
  Exclude<AccessibilityProfileId, null>,
  AccessibilitySettings
> = {
  "low-vision": {
    fontScale: 1.25,
    highContrast: true,
    readableText: true,
    highlightLinks: true,
    enhancedFocus: true,
    reduceMotion: false,
  },
  readable: {
    fontScale: 1.15,
    highContrast: false,
    readableText: true,
    highlightLinks: false,
    enhancedFocus: false,
    reduceMotion: false,
  },
  keyboard: {
    fontScale: 1,
    highContrast: false,
    readableText: false,
    highlightLinks: true,
    enhancedFocus: true,
    reduceMotion: false,
  },
}

const FONT_SCALE_CLASSES: Record<FontScale, string> = {
  1: "a11y-font-100",
  1.1: "a11y-font-110",
  1.15: "a11y-font-115",
  1.25: "a11y-font-125",
}

export function applyAccessibilitySettings(settings: AccessibilitySettings): void {
  const root = document.documentElement

  Object.values(FONT_SCALE_CLASSES).forEach((cls) => root.classList.remove(cls))
  root.classList.add(FONT_SCALE_CLASSES[settings.fontScale])

  root.classList.toggle("a11y-high-contrast", settings.highContrast)
  root.classList.toggle("a11y-readable", settings.readableText)
  root.classList.toggle("a11y-highlight-links", settings.highlightLinks)
  root.classList.toggle("a11y-enhanced-focus", settings.enhancedFocus)
  root.classList.toggle("a11y-reduce-motion", settings.reduceMotion)
}

export function loadAccessibilitySettings(): AccessibilitySettings {
  if (typeof window === "undefined") {
    return DEFAULT_A11Y_SETTINGS
  }

  try {
    const raw = localStorage.getItem(A11Y_STORAGE_KEY)
    if (!raw) return DEFAULT_A11Y_SETTINGS
    const parsed = JSON.parse(raw) as Partial<AccessibilitySettings>
    return { ...DEFAULT_A11Y_SETTINGS, ...parsed }
  } catch {
    return DEFAULT_A11Y_SETTINGS
  }
}

export function saveAccessibilitySettings(settings: AccessibilitySettings): void {
  if (typeof window === "undefined") return
  localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(settings))
}

/** Inline script for layout — applies stored settings before React hydrates (avoids flash). */
export const A11Y_INIT_SCRIPT = `(function(){try{var k="${A11Y_STORAGE_KEY}";var r=localStorage.getItem(k);if(!r)return;var s=JSON.parse(r);var e=document.documentElement;var f={1:"a11y-font-100",1.1:"a11y-font-110",1.15:"a11y-font-115",1.25:"a11y-font-125"};["a11y-font-100","a11y-font-110","a11y-font-115","a11y-font-125"].forEach(function(c){e.classList.remove(c)});e.classList.add(f[s.fontScale]||"a11y-font-100");e.classList.toggle("a11y-high-contrast",!!s.highContrast);e.classList.toggle("a11y-readable",!!s.readableText);e.classList.toggle("a11y-highlight-links",!!s.highlightLinks);e.classList.toggle("a11y-enhanced-focus",!!s.enhancedFocus);e.classList.toggle("a11y-reduce-motion",!!s.reduceMotion);}catch(x){}})();`

export function settingsMatchProfile(
  settings: AccessibilitySettings,
  profileId: Exclude<AccessibilityProfileId, null>
): boolean {
  const profile = A11Y_PROFILES[profileId]
  return (Object.keys(profile) as (keyof AccessibilitySettings)[]).every(
    (key) => settings[key] === profile[key]
  )
}
