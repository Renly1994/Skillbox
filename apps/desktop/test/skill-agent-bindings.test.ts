import assert from "node:assert/strict"
import test from "node:test"
import { agentRegistry, getSharedSkillReaders } from "../src/main/agent-registry"
import {
  getAdaptedAgentNames,
  getAgentFilterNames,
  getSkillAgentCoverageNames,
  getSkillListAgentNames,
} from "../src/renderer/lib/skill-agent-bindings"

test("项目内的 Agent Skill 不冒充全局适配", () => {
  const skill = {
    scope: "global" as const,
    agents: ["Claude Code", "ZCode", "通用 Skill 目录"],
    locations: [
      { scope: "global" as const, agents: ["ZCode"] },
      { scope: "global" as const, agents: ["通用 Skill 目录"] },
      { scope: "project" as const, agents: ["Claude Code"] },
    ],
  }

  assert.deepEqual(getAdaptedAgentNames(skill), ["ZCode"])
  assert.deepEqual(getAgentFilterNames(skill), ["ZCode", "通用 Skill 目录"])
  assert.deepEqual(getSkillListAgentNames(skill), ["ZCode", "通用 Skill 目录"])
})

test("项目 Skill 仍显示它的项目 Agent 归属，但不标记为全局适配", () => {
  const skill = {
    scope: "project" as const,
    agents: ["Claude Code"],
    locations: [
      { scope: "project" as const, agents: ["Claude Code"] },
    ],
  }

  assert.deepEqual(getAdaptedAgentNames(skill), [])
  assert.deepEqual(getAgentFilterNames(skill), [])
  assert.deepEqual(getSkillListAgentNames(skill), ["Claude Code"])
})

test("同一 Agent 的多个全局目录只计一次适配", () => {
  const skill = {
    scope: "global" as const,
    agents: ["OpenCode"],
    locations: [
      { scope: "global" as const, agents: ["OpenCode"] },
      { scope: "global" as const, agents: ["OpenCode"] },
    ],
  }

  assert.deepEqual(getAdaptedAgentNames(skill), ["OpenCode"])
})

test("直接读取通用目录的 Agent 可筛选，但不显示可取消的适配", () => {
  const skill = {
    scope: "global" as const,
    agents: ["Zed", "通用 Skill 目录"],
    locations: [
      { scope: "global" as const, agents: ["Zed", "通用 Skill 目录"] },
    ],
  }

  assert.deepEqual(getAgentFilterNames(skill), ["Zed", "通用 Skill 目录"])
  assert.deepEqual(getAdaptedAgentNames(skill), [])
  assert.deepEqual(getSkillAgentCoverageNames(skill), ["Zed"])
})

test("T3 Code 和 Orca 按全局来源去重，保留底层 Agent 的独立开关", () => {
  const readers = [agentRegistry["t3-code"], agentRegistry.orca]
  const locations = [
    { scope: "global" as const, agents: ["Claude Code"] },
    { scope: "global" as const, agents: ["Codex CLI", "OpenCode"] },
    { scope: "global" as const, agents: ["通用 Skill 目录"] },
  ]
  const names = (entries: typeof locations) =>
    getSharedSkillReaders(readers, entries).map((agent) => agent.displayName)
  for (const location of locations) assert.deepEqual(names([location]), ["T3 Code", "Orca"])
  const skill = { scope: "global" as const, agents: [], locations, sharedAgents: names(locations) }
  assert.deepEqual(skill.sharedAgents, ["T3 Code", "Orca"])
  assert.deepEqual(getAdaptedAgentNames(skill), ["Claude Code", "Codex CLI", "OpenCode"])
  assert.deepEqual(getSkillAgentCoverageNames(skill), ["Claude Code", "Codex CLI", "OpenCode", "T3 Code", "Orca"])
  assert.deepEqual(getSharedSkillReaders([readers[1]], locations), [readers[1]])
  assert.deepEqual(getSharedSkillReaders([], locations), [])
  assert.deepEqual(getSharedSkillReaders(readers, [
    { scope: "project", agents: ["通用 Skill 目录"] },
    { scope: "custom", agents: ["Claude Code"] },
    { scope: "global", agents: ["WorkBuddy"] },
  ]), [])
})

test("Agent 覆盖包含项目 Agent，但排除通用目录", () => {
  const skill = {
    scope: "project" as const,
    agents: ["Cursor", "通用 Skill 目录"],
    locations: [
      { scope: "project" as const, agents: ["Cursor", "通用 Skill 目录"] },
    ],
  }

  assert.deepEqual(getSkillAgentCoverageNames(skill), ["Cursor"])
})
