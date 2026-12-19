import assert from "node:assert/strict"
import test from "node:test"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"

test("在技能库刷新后，重新进入首页立即读到最新的工作台技能", async (t) => {
  let update: (skills: unknown[]) => void
  const api = {
    onSkillsUpdated(listener: typeof update) {
      update = listener
      return () => {}
    },
    onSkillHeatUpdated: () => () => {},
  }
  Object.assign(globalThis, { window: { electronAPI: api } })
  t.after(() => { Reflect.deleteProperty(globalThis, "window") })
  const { subscribeToInstalledSkills, useInstalledSkills } = await import("../src/renderer/lib/installed-skills")
  const unsubscribe = subscribeToInstalledSkills()
  t.after(unsubscribe)
  const count = () => renderToStaticMarkup(createElement(function Coverage() {
    return String(useInstalledSkills()?.filter((skill) => skill.sharedAgents?.includes("Orca")).length)
  }))
  const skill = { sharedAgents: ["T3 Code", "Orca"] }
  update!([skill])
  assert.equal(count(), "1")
  update!([skill, skill, { sharedAgents: ["T3 Code"] }])
  assert.equal(count(), "2")
  update!([])
  assert.equal(count(), "0")
})
