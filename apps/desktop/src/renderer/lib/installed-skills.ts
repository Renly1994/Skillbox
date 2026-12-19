import { useEffect, useState } from "react"
import { electronAPI } from "./electron-api"

// Shared installed-skills cache for secondary pages (dashboard, sidebars).
// Home owns the authoritative loading/rescan flow; every other consumer reads
// this module-level cache so navigating between pages does not refetch or
// flash loading states. Freshness comes from the skills:updated broadcast
// (file watcher + write operations).
let cache: InstalledSkill[] | null = null
let inflight: Promise<void> | null = null
const listeners = new Set<() => void>()

function notify() {
  for (const listener of listeners) listener()
}

// 切换到技能库后首页会卸载，仍需接收技能变更。整个窗口只订阅一次。
export function subscribeToInstalledSkills() {
  const unsubscribe = electronAPI.onSkillsUpdated((skills) => {
    cache = skills
    notify()
  })
  const unsubscribeHeat = electronAPI.onSkillHeatUpdated((updates) => {
    const byPath = new Map(updates.map(update => [update.canonicalPath, update.heat]))
    if (cache) cache = cache.map(skill => byPath.has(skill.canonicalPath) ? { ...skill, heat: byPath.get(skill.canonicalPath) } : skill)
    notify()
  })
  return () => {
    unsubscribe()
    unsubscribeHeat()
  }
}

export function useInstalledSkills(): InstalledSkill[] | null {
  const [, setVersion] = useState(0)
  useEffect(() => {
    const listener = () => setVersion((v) => v + 1)
    listeners.add(listener)
    if (!cache && !inflight) {
      inflight = electronAPI
        .listInstalled()
        .then((skills) => {
          // 若变更通知先到，保留较新的列表。
          cache ??= skills
        })
        .catch(() => {})
        .finally(() => {
          inflight = null
          notify()
        })
    }
    return () => {
      listeners.delete(listener)
    }
  }, [])
  return cache
}
