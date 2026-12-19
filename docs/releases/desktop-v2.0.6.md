# Skillbox v2.0.6 更新通告

从技能库切回首页时，技能数量会同步更新。「覆盖最广的技能」只统计实际的 Agent 和编程工作台，通用目录不再多算一次。

## T3 Code 和 Orca

自 v2.0.5 起，Skillbox 支持 [T3 Code](https://github.com/pingdotgg/t3code) 和 [Orca](https://orca.dev/)，共可识别 48 个 Agent 和编程工作台。

- 首次启动 T3 Code 或 Orca 后，在 Skillbox 技能库点击「刷新」，即可按工作台筛选全局技能。来自多个目录的同名技能只计一次。
- 在技能市场选择其中一款或两款工作台，Skillbox 只向 `~/.agents/skills` 安装一份母本。工作台没有独立的移除开关。
- 筛选结果汇总通用目录、Claude Code、Codex CLI 和 OpenCode 的全局技能。每个会话能用哪些技能，由实际使用的 Agent 和环境决定。例如，使用 Claude Code 时，请在技能详情中启用 Claude Code。

## 下载与安装

- [Windows 安装包](https://github.com/Renly1994/Skillbox/releases/download/desktop-v2.0.6/Skillbox-Setup-2.0.6.exe)
- [Mac Apple 芯片安装包](https://github.com/Renly1994/Skillbox/releases/download/desktop-v2.0.6/Skillbox-2.0.6-arm64.dmg)
- [Mac Intel 芯片安装包](https://github.com/Renly1994/Skillbox/releases/download/desktop-v2.0.6/Skillbox-2.0.6-x64.dmg)
- [Linux AppImage](https://github.com/Renly1994/Skillbox/releases/download/desktop-v2.0.6/Skillbox-2.0.6-x86_64.AppImage) · [Debian 安装包](https://github.com/Renly1994/Skillbox/releases/download/desktop-v2.0.6/Skillbox-2.0.6-amd64.deb)

安装新版本前，请完全退出 Skillbox，然后覆盖安装。现有 Skill 和本地数据保留。

## Mac 更新与首次打开

下载对应芯片的 DMG，将 `SkillboxApp.app` 拖入「应用程序」文件夹并替换旧版，再重新打开。当前 Mac 安装包尚未完成 Apple 开发者签名与公证，应用内自动安装更新仍有限制，请手动下载安装。

首次打开时，如果系统提示无法验证开发者，请先核对下载来源和安装包校验值。仅在信任该版本时，按 [Apple 的说明](https://support.apple.com/zh-cn/102445) 在「系统设置」的「隐私与安全性」中确认打开。
