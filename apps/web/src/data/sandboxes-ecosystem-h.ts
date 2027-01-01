import type { Sandbox } from "../types/sandbox";

/**
 * Catalog entries verified from issue #145, the January 2, 2027 discovery pass.
 *
 * Kept in a separate module so the catalog files stay under Biome's 1 MiB lint
 * limit; spread into ECOSYSTEM_SANDBOXES from sandboxes-ecosystem.ts like the
 * other parts. Every populated field comes from the vendor's own site or
 * documentation, or the project's own repository.
 */
export const ECOSYSTEM_SANDBOXES_H: Sandbox[] = [
  {
    id: "kookabox",
    slug: "kookabox",
    name: "KookaBox",
    description:
      "Cloud Linux sandboxes where AI agents run untrusted code, using gVisor by default or a KVM microVM with sudo and Docker, controlled over MCP, an HTTP API, SDKs or a CLI.",
    logo: "KB",
    logoBg: "#111827",
    logoTextColor: "#F9FAFB",
    website: "https://kookabox.dev",
    documentation: "https://docs.kookabox.dev",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Code Sandbox", "MicroVM", "Code Execution"],
    runtime: {
      firecracker: null,
      docker: null,
      gvisor: true,
      other: [
        "Light boxes, the default, are isolated with gVisor",
        "Full Linux boxes are KVM microVMs with their own Linux kernel, sudo and apt; Docker can be installed inside them with start-docker. The vendor does not name the microVM monitor",
        "Default image is Ubuntu 24.04 with Python 3.12, Node.js 24, npm, git, curl and a C/C++ compiler; other images provide a browser, a desktop, coding agents or data tools",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: false,
      desktop: true,
      mobile: null,
      browser: true,
      egressControl: true,
      autoSleep: true,
      api: true,
      sdk: true,
      cli: true,
      mcp: true,
      webhook: null,
    },
    lifecycle: {
      idleBilling: "usage_metered",
      pauseRetains: "memory",
      sessionLimit:
        "Optional time limit of at least 60 seconds, set when creating a box or later; when it expires the box stops, or is deleted if on_timeout is delete. Without a time limit a box runs until stopped or asleep. In the free preview every box sleeps after at most 1 hour without use",
    },
    sdkLanguages: ["Python", "TypeScript"],
    pricing: {
      model: ["Free Tier", "Pay as you go", "Subscription", "Enterprise"],
      freeTier: true,
      pricingUrl: "https://kookabox.dev/pricing/",
      verifiedAt: "2027-01-01",
      costSummary:
        "Free during the preview, with no card required: 2 boxes at once sharing 2 GB of memory and 5 GB of disk; plans cannot be bought yet. Announced opening prices, in Australian dollars, bill each second a box runs: per hour, a Light box costs A$0.00691 per vCPU and A$0.00404 per GB of memory, and a Full Linux box costs A$0.01037 per vCPU and A$0.00606 per GB. Disk above the included amount is A$0.07 per GB a month. Pay as you go starts with an A$10 top-up; Pro is A$29 a month, Scale A$99 a month and Enterprise from A$599 a month. After the preview, the first box is free for an hour, and adding a card gives A$2 of credit for 30 days.",
      billingUnit: "per second while running, plus disk above the included amount",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu:
        "1 vCPU per box in the free preview; 2 vCPUs on Pay as you go, 4 on Pro and Scale, up to 16 on Enterprise",
      maxRam:
        "2 GB shared across boxes in the free preview; up to 4 GB per box on Pay as you go, 8 GB on Pro and Scale, up to 32 GB on Enterprise",
      storageLimit:
        "5 GB shared by all boxes and snapshots in the free preview (usually 2 GB per box by default)",
      bootTime: "Not published",
      networkIsolation:
        "Boxes can reach the public internet but not other boxes, the host server or private networks. Each box can be limited to a list of up to 100 websites over HTTP and HTTPS, or given no website access; the server enforces the rule outside the box.",
      operatingSystems: ["Ubuntu 24.04"],
    },
    overview:
      "KookaBox gives an existing AI agent, such as Claude Code, Codex or Cursor, a separate Linux box in the cloud over MCP, or lets a program create one through the HTTP API, the Python and TypeScript SDKs or the kookabox command line. Default Light boxes use gVisor; Full Linux boxes are microVMs for workloads that need sudo, system packages or Docker. Files remain when a box sleeps, pauses or stops, and a box can be saved as a snapshot or copied, although copies carry files and settings rather than running programs. Web servers in a box can be shared through public or private preview links on kookabox.app. The service is a free preview open to everyone and is intended for tests rather than production: the vendor states that it makes no backups, has no security certificates such as SOC 2 or ISO 27001, and has not had an outside security test. Its client SDKs are public, but the hosted service itself is not listed here as open source.",
    keyFeatures: [
      "Default gVisor Light boxes and optional Full Linux KVM microVMs",
      "MCP connection for Claude, Claude Code, Codex, Cursor and VS Code",
      "HTTP API, Python and TypeScript SDKs, and a command line tool",
      "Snapshots, copies, sleep, pause and stop with files kept",
      "Egress allowlists and encrypted secrets",
      "Public and private preview links on kookabox.app",
      "Browser and live desktop images",
    ],
    openSource: false,
    featured: false,
    status: "beta",
    alternatives: ["e2b", "daytona"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "firecracker-vs-docker-vs-gvisor"],
    createdAt: "2027-01-01",
    updatedAt: "2027-01-01",
  },
];
