export {}

declare global {
  interface DetectedAgent {
    name: string
    displayName: string
    shortCode: string
    isSharedSkillDirectory: boolean
  }

  interface InstalledSkill {
    sharedAgents?: string[]
    heat?: import("../shared/skill-heat").SkillHeat
    name: string
    description: string
    path: string
    canonicalPath: string
    agents: string[]
    agentShortCodes: string[]
    scope: "global" | "project" | "custom"
    projectName: string | null
    projectNames: string[]
    locations: SkillLocation[]
    hasSupportingFiles: boolean
    supportingFiles: Array<{
      relativePath: string
      size: number
    }>
    versionMismatches: Array<{
      agentName: string
      agentDisplayName: string
      agentPath: string
      changes: Array<{
        relativePath: string
        kind: "modified" | "only-agent" | "only-master"
      }>
      totalChanges: number
    }>
    source?: string
    sourceType?: string
    hasLinkedSource?: boolean
    installedAt?: string
    updatedAt?: string
  }

  interface InstallResult {
    skillName: string
    agent: string
    success: boolean
    path: string
    error?: string
  }

  interface SkillVersionChange {
    relativePath: string
    kind: "added" | "modified" | "removed"
  }

  interface SkillVersionEntry {
    id: string
    number: number
    createdAt: string
    reason: "initial" | "edit" | "update" | "restore" | "manual"
    fingerprint: string
    archiveSize: number
    fileCount: number
    changes: SkillVersionChange[]
  }

  interface SkillVersionStorageInfo {
    path: string
    versionCount: number
    sizeBytes: number
    maxVersionsPerSkill: number
  }

  interface SkillStorageInfo {
    path: string
    compatibilityPath: string
    isLinked: boolean
    warning?: string
  }

  interface SkillUpdateCheck {
    available: boolean
    source: string
    changes: Array<{
      relativePath: string
      kind: "modified" | "only-agent" | "only-master"
    }>
  }

  interface SkillLocation {
    path: string
    canonicalPath: string
    scope: "global" | "project" | "custom"
    projectName: string | null
    agents: string[]
  }

  interface SkillRemovalRequest {
    name: string
    targets: Array<Pick<SkillLocation, "path" | "canonicalPath" | "scope" | "projectName">>
  }

  interface SkillRemovalResult {
    skills: InstalledSkill[]
    removedPaths: string[]
    collections: Record<string, string[]>
    errors: Array<{ path: string; message: string }>
  }

  interface SkillInstallProgress {
    key: string
    source: string
    skillId: string
    agentNames: string[]
    status: "running" | "completed" | "failed"
    stage: "preparing" | "resolving" | "downloading" | "fallback" | "installing" | "complete" | "failed"
    completed: number
    total: number
    downloadedBytes: number
    totalBytes: number
    error?: string
    startedAt: number
    updatedAt: number
  }

  // Remote server types
  interface RemoteServer {
    id: string
    label: string
    host: string
    port: number
    username: string
    skillsBasePath: string
    sshKeyPath: string | null
    lastSyncAt: string | null
    lastSyncError: string | null
    createdAt: string
    skillCount?: number
  }

  interface RemoteSkill {
    id: string
    serverId: string
    name: string
    description: string | null
    remotePath: string
    content: string | null
    contentHash: string | null
    syncedAt: string
  }

  interface SyncResult {
    added: number
    updated: number
    removed: number
    unchanged: number
    error?: string
  }

  interface PushPlanEntry {
    folderName: string
    name: string
    localPath: string
    remotePath: string
    remoteDir: string
    reason: "added" | "updated" | "deleted" | "unchanged"
    localHash?: string
    remoteHash?: string
  }

  interface UpdateState {
    status:
      | "idle"
      | "checking"
      | "available"
      | "downloading"
      | "downloaded"
      | "not-available"
      | "error"
    version: string
    availableVersion?: string
    downloadedVersion?: string
    progressPercent?: number
    message?: string
  }

  interface MigrationAgentSummary {
    name: string
    displayName: string
    skillCount: number
  }

  interface ImportPackagePreview {
    cancelled: boolean
    filePath?: string
    fileName?: string
    skillCount?: number
    importableCount?: number
    duplicateCount?: number
    availableAgents?: MigrationAgentSummary[]
    missingAgents?: MigrationAgentSummary[]
    unknownAgents?: MigrationAgentSummary[]
    newAgents?: Array<{ name: string; displayName: string }>
  }

  interface MigrationProgress {
    operation: "export" | "import"
    stage: "preparing" | "packing" | "writing" | "importing" | "adapting" | "refreshing" | "complete"
    current: number
    total: number
    percent: number
    skillName?: string
    message: string
  }

  type TranslationProviderPreset = "deepseek" | "openai" | "anthropic" | "custom"
  type TranslationApiFormat = "openai-chat" | "anthropic-messages"

  interface TranslationConfigInput {
    preset: TranslationProviderPreset
    name: string
    baseUrl: string
    apiFormat: TranslationApiFormat
    model: string
    apiKey?: string
  }

  interface TranslationConfigView extends Omit<TranslationConfigInput, "apiKey"> {
    apiKeyConfigured: boolean
    usage: {
      requests: number
      inputTokens: number
      outputTokens: number
      totalTokens: number
    }
  }

  interface SkillTranslationResult {
    content: string
    cached: boolean
    cacheKey: string
    usage?: {
      inputTokens?: number
      outputTokens?: number
      totalTokens?: number
    }
  }

  interface SkillTranslationPreference {
    identity: string
    cacheKey: string
    sourceHash: string
    sourceDescription: string | null
    translatedDescription: string | null
    showTranslation: boolean
  }

  interface SkillTranslationState {
    content: string
    cacheKey: string
    showTranslation: boolean
  }

  // MCP library types
  type McpServerType = "stdio" | "http"
  type McpConfigFormat = "json-mcpServers" | "codex-toml" | "opencode-json"

  interface McpAgentInfo {
    id: string
    displayName: string
    shortCode: string
    configPath: string
    format: McpConfigFormat
    installed: boolean
    configExists: boolean
    writable: boolean
    writeStrategy?: "json" | "codex-cli" | "openclaw-cli"
    parseError?: string
  }

  interface McpConnection {
    agentId: string
    configPath: string
    type: McpServerType
    command?: string
    args?: string[]
    cwd?: string
    envKeys?: string[]
    headerKeys?: string[]
    url?: string
    signature: string
    raw: string
  }

  interface McpServerEntry {
    name: string
    type: McpServerType
    command?: string
    args?: string[]
    cwd?: string
    url?: string
    hasEnv: boolean
    connections: McpConnection[]
    consistent: boolean
  }

  interface McpLibrary {
    servers: McpServerEntry[]
    agents: McpAgentInfo[]
    scannedAt: number
    errors: Array<{ agentId: string; configPath: string; message: string }>
  }

  interface McpServerInput {
    name: string
    type: McpServerType
    command?: string
    args?: string[]
    cwd?: string
    env?: Record<string, string>
    url?: string
    headers?: Record<string, string>
    transport?: "http" | "sse"
  }

  interface McpWriteResult {
    ok: boolean
    error?: string
    written: string[]
    backups: string[]
  }

  interface ActivityEvent {
    id: number
    ts: string
    kind: string
    message: string
  }

  interface ElectronAPI {
    setAppLanguage: (locale: "zh-CN" | "en-US") => void
    detectAgents: () => Promise<DetectedAgent[]>
    listInstalled: () => Promise<InstalledSkill[]>
    rescanSkills: () => Promise<InstalledSkill[]>
    exportSkillsPackage: (request: {
      scope: "selected" | "all" | "global" | "project"
      selectedPaths?: string[]
    }) => Promise<{
      cancelled: boolean
      filePath: string | null
      skillCount: number
    }>
    inspectImportSkillsPackage: () => Promise<ImportPackagePreview>
    importSkillsPackage: (archivePath: string) => Promise<{
      cancelled: boolean
      imported: number
      skipped: number
      adapted: number
      pending: number
      errors: string[]
    }>
    installSkill: (
      source: string,
      skillId: string,
      agents: string[],
      scope: string,
    ) => Promise<InstallResult[]>
    listSkillInstallTasks: () => Promise<SkillInstallProgress[]>
    dismissSkillInstallTask: (key: string) => Promise<void>
    installSkillViaCli: (
      source: string,
    ) => Promise<{ success: boolean; output: string; error?: string }>
    searchCatalog: (
      query: string,
      limit?: number,
      offset?: number,
    ) => Promise<{ skills: { id: string; skillId: string; name: string; installs: number; source: string }[]; count: number }>
    fetchTrending: () => Promise<
      {
        id: string
        skillId: string
        name: string
        installs: number
        source: string
        isOfficial?: boolean
      }[]
    >
    fetchSkillSummary: (
      source: string,
      skillId: string,
    ) => Promise<string | null>
    fetchSkillContent: (
      source: string,
      skillId: string,
    ) => Promise<string | null>
    createSkill: (data: {
      name: string
      description?: string
      content?: string
      agentNames?: string[]
    }) => Promise<{ name: string; path: string; targets: string[] }>
    removeSkill: (request: SkillRemovalRequest) => Promise<SkillRemovalResult>
    linkSkillSources: (
      skills: Array<{ name: string; canonicalPath: string; source: string }>,
    ) => Promise<{
      linked: number
      errors: Array<{ name: string; canonicalPath: string; message: string }>
    }>
    chooseSkillSourceDirectory: () => Promise<string | null>
    listLinkedSkillSources: (skills: Array<{ name: string; canonicalPath: string }>) =>
      Promise<Array<{ canonicalPath: string; source: string }>>
    checkSkillUpdate: (skill: {
      name: string
      canonicalPath: string
    }) => Promise<SkillUpdateCheck>
    updateSkill: (skill: {
      name: string
      canonicalPath: string
    }) => Promise<{
      updated: boolean
      changes: SkillUpdateCheck["changes"]
    }>
    listSkillVersions: (skill: {
      name: string
      canonicalPath: string
    }) => Promise<SkillVersionEntry[]>
    createSkillVersion: (
      skill: { name: string; canonicalPath: string },
      reason?: SkillVersionEntry["reason"],
    ) => Promise<{ created: boolean; version: SkillVersionEntry }>
    readSkillVersionFile: (
      skill: { name: string; canonicalPath: string },
      versionId: string,
      relativePath?: string,
    ) => Promise<string | null>
    restoreSkillVersion: (
      skill: { name: string; canonicalPath: string },
      versionId: string,
    ) => Promise<void>
    skillVersionStorageInfo: () => Promise<SkillVersionStorageInfo>
    chooseSkillVersionStorage: () => Promise<SkillVersionStorageInfo | null>
    setSkillVersionRetention: (value: number) => Promise<SkillVersionStorageInfo>
    openSkillVersionStorage: () => Promise<void>
    skillStorageInfo: () => Promise<SkillStorageInfo>
    chooseSkillStorage: () => Promise<SkillStorageInfo | null>
    openSkillStorage: () => Promise<void>
    readSkillContent: (path: string) => Promise<string>
    listSupportingFiles: (
      path: string,
    ) => Promise<Array<{ relativePath: string; size: number }>>
    readSupportingFile: (path: string, relativePath: string) => Promise<string>
    writeSkillContent: (filePath: string, content: string) => Promise<void>
    openInFinder: (filePath: string) => Promise<void>
    removeFromAgent: (request: SkillRemovalRequest, agentName: string) => Promise<void>
    addToAgent: (
      skillName: string,
      canonicalPath: string,
      agentName: string,
    ) => Promise<void>
    syncAgentCopyToMaster: (
      skillName: string,
      masterPath: string,
      agentName: string,
      agentPath: string,
    ) => Promise<{
      previousMasterBackupPath: string
      sourceCopyBackupPath: string
      warning?: string
    }>

    // Remote servers
    serversList: () => Promise<RemoteServer[]>
    serversCreate: (data: {
      label: string
      host: string
      port?: number
      username: string
      skillsBasePath?: string
      sshKeyPath?: string | null
    }) => Promise<RemoteServer>
    serversUpdate: (
      id: string,
      fields: {
        label?: string
        host?: string
        port?: number
        username?: string
        skillsBasePath?: string
        sshKeyPath?: string | null
      },
    ) => Promise<RemoteServer | null>
    serversDelete: (id: string) => Promise<void>
    serversTest: (id: string) => Promise<{ ok: boolean; error?: string }>
    serversSync: (id: string) => Promise<SyncResult>
    serversSkills: (serverId: string) => Promise<RemoteSkill[]>
    serversReadSkill: (serverId: string, remotePath: string) => Promise<string>
    serversWriteSkill: (
      serverId: string,
      remotePath: string,
      content: string,
    ) => Promise<{ ok: boolean }>
    serversCount: () => Promise<number>
    serversPushPreview: (serverId: string, mirror: boolean) => Promise<{
      toAdd: PushPlanEntry[]
      toUpdate: PushPlanEntry[]
      toDelete: PushPlanEntry[]
      unchanged: PushPlanEntry[]
      mirror: boolean
    }>
    serversPushApply: (
      serverId: string,
      preview: unknown,
    ) => Promise<{
      added: number
      updated: number
      deleted: number
      unchanged: number
      errors: { folderName: string; message: string }[]
    }>

    // Settings
    settingsGet: <T>(key: string, defaultValue: T) => Promise<T>
    settingsSet: (key: string, value: unknown) => Promise<void>
    settingsAll: () => Promise<Record<string, unknown>>

    // Translation
    translationGetConfig: () => Promise<TranslationConfigView>
    translationRevealApiKey: () => Promise<string>
    translationSaveConfig: (config: TranslationConfigInput) => Promise<TranslationConfigView>
    translationClearConfig: () => Promise<TranslationConfigView>
    translationGetState: (input: { identity: string; content: string }) => Promise<SkillTranslationState | null>
    translationListViews: () => Promise<SkillTranslationPreference[]>
    translationSetView: (input: {
      identity: string
      content: string
      cacheKey: string
      sourceDescription?: string | null
      translatedDescription?: string | null
      showTranslation: boolean
    }) => Promise<SkillTranslationPreference>
    translateSkillContent: (content: string) => Promise<SkillTranslationResult>

    // Favorites
    favoritesList: () => Promise<string[]>
    favoritesToggle: (name: string) => Promise<boolean>
    favoritesAddMany: (names: string[]) => Promise<string[]>

    updatesGetState: () => Promise<UpdateState>
    updatesCheck: () => Promise<UpdateState>
    updatesDownload: () => Promise<UpdateState>
    updatesInstall: () => Promise<void>
    updatesReleaseNotes: () => Promise<{
      version: string
      name: string
      body: string
      url: string
      publishedAt: string
    } | null>
    appGetVersion: () => Promise<string>

    // MCP library
    mcpListLibrary: () => Promise<McpLibrary>
    mcpSetConnection: (
      serverName: string,
      agentId: string,
      enable: boolean,
      sourceAgentId?: string,
    ) => Promise<McpWriteResult>
    mcpSyncServer: (
      serverName: string,
      sourceAgentId: string,
      targetAgentIds: string[],
    ) => Promise<McpWriteResult>
    mcpAddServer: (
      input: McpServerInput,
      agentIds: string[],
    ) => Promise<McpWriteResult>
    mcpRemoveServer: (serverName: string) => Promise<McpWriteResult>
    mcpOpenConfig: (configPath: string) => Promise<void>
    activityList: (limit?: number) => Promise<ActivityEvent[]>
    onMcpUpdated: (callback: (library: McpLibrary) => void) => () => void

    onSkillsUpdated: (
      callback: (skills: InstalledSkill[]) => void,
    ) => () => void
    onSkillHeatUpdated: (
      callback: (updates: import("../shared/skill-heat").SkillHeatUpdate[]) => void,
    ) => () => void
    onMigrationProgress: (
      callback: (progress: MigrationProgress) => void,
    ) => () => void
    onSkillInstallProgress: (
      callback: (progress: SkillInstallProgress) => void,
    ) => () => void
    onPendingAgentRestored: (
      callback: (result: { restored: number; agents: string[] }) => void,
    ) => () => void
    onUpdateState: (callback: (state: UpdateState) => void) => () => void
  }

  interface Window {
    electronAPI: ElectronAPI
  }
}
