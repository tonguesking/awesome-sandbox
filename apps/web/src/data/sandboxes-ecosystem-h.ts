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
  {
    id: "bloodhut",
    slug: "bloodhut",
    name: "Bloodhut",
    description:
      "Local sandboxes for agents, written in Blood, that start as a simulated shell in memory and turn into a Debian virtual machine with the same files when a command needs real Linux.",
    logo: "BH",
    logoBg: "#450A0A",
    logoTextColor: "#FECACA",
    website: "https://ogentoai.github.io/bloodhut/",
    documentation: "https://github.com/ogentoai/bloodhut#readme",
    github: "https://github.com/ogentoai/bloodhut",
    githubStars: 56,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "MicroVM", "Self-hosted", "Code Execution"],
    runtime: {
      firecracker: null,
      docker: null,
      gvisor: null,
      other: [
        "A simulated shell takes 12 KB and knows about sixty commands; it can touch only its own files in memory",
        "Other commands are rolled back and rerun in a real Linux virtual machine with Debian 12, Python, Node, git, gcc and Docker",
        "The front door is written in Blood; virtual machines are made by Mitosis, a microVM monitor, from a saved, already booted Linux system. The simulated shell is based on bloodkit",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: null,
      fork: true,
      gpu: null,
      desktop: null,
      mobile: null,
      browser: null,
      egressControl: true,
      autoSleep: null,
      api: true,
      sdk: null,
      cli: null,
      mcp: null,
      webhook: null,
    },
    lifecycle: {
      pauseRetains: "memory",
      resumeTime:
        "104 ms median, 115 ms at the 95th percentile, for a sleeping hut waking with its memory on an M1 Max (project measurement)",
      sessionLimit:
        "All huts, including sleeping ones, are lost when Bloodhut stops; each command can set timeout_ms",
    },
    pricing: {
      model: ["Open Source (MIT)"],
      freeTier: true,
      costSummary:
        "Free and open source under MIT. It runs locally on a Mac with Apple silicon, built from source with Blood 0.0.28, LLVM 22, ld.lld, the Xcode command line tools and 3 GB of disk.",
      billingUnit: "Free / self-hosted",
      pricingUrl: "https://github.com/ogentoai/bloodhut/blob/main/LICENSE",
      transparency: "official_verified",
      verifiedAt: "2027-01-01",
    },
    techSpecs: {
      maxVcpu: "1 processor per virtual machine",
      bootTime:
        "Project measurements on an M1 Max, from request to first answer: 0.10 ms median for a simulated hut; 2.4 ms for real Linux when a machine is waiting and 14 ms when it has to be made",
      networkIsolation:
        "A simulated hut cannot open host files, connections or processes. A new hut can be created with internet set to false. The README says nobody has reviewed the project's security and that a copy of a machine also contains the secrets that were in its memory.",
      operatingSystems: ["Debian 12"],
    },
    overview:
      "Bloodhut runs locally and exposes an HTTP API on localhost:7474, also opening a web page there. Agents create huts, run commands, read and write files, fork running huts and put them to sleep. A hut begins in a simulation that answers only the commands and options it has verified against Linux; anything else undoes the simulated work and runs the whole script in a virtual machine with the same files. Sleeping huts save their memory to disk, but stopping Bloodhut discards every hut. This is a first version for Macs with Apple silicon. Its Mitosis machine layer also runs on x86-64 Linux with KVM, but the project says Bloodhut was not tried there. Other stated limits are about 120 machines at once on macOS, no terminal programs such as vim, no streaming output and no exposed ports.",
    keyFeatures: [
      "Simulated 12 KB shell that falls back transparently to a Debian virtual machine",
      "Local HTTP API to create, run, fork, sleep and delete huts and transfer files",
      "Forks copy a hut together with its running background programs",
      "Sleep saves memory and wakes with programs still running",
      "First version for Apple silicon Macs; security not yet reviewed",
    ],
    openSource: true,
    featured: false,
    status: "beta",
    alternatives: ["bloodbox", "bloodvm"],
    relatedGuideIds: ["ai-agent-sandbox-guide"],
    createdAt: "2027-01-01",
    updatedAt: "2027-01-01",
  },
  {
    id: "bnuc",
    slug: "bnuc",
    name: "bnuc",
    description:
      "Experimental daemonless CLI written in Blood that runs Alpine Linux micro-VMs as AI agent sandboxes on Apple silicon macOS through Apple's Virtualization.framework.",
    logo: "BN",
    logoBg: "#0B1220",
    logoTextColor: "#F97316",
    website: "https://github.com/sumant1122/bnuc",
    documentation: "https://github.com/sumant1122/bnuc#readme",
    github: "https://github.com/sumant1122/bnuc",
    githubStars: 0,
    productType: "runtime_engine",
    categories: ["AI Agent Sandbox", "MicroVM", "Self-hosted", "Code Execution"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Each run boots its own Alpine Linux 6.12 aarch64 kernel through Apple's Virtualization.framework",
        "A Blood CLI plus a small signed Objective-C helper; no daemon",
        "Guests use an Alpine virt kernel and initramfs; a persistent root filesystem with apk is listed as a future idea",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: null,
      fork: null,
      gpu: null,
      desktop: null,
      mobile: null,
      browser: null,
      egressControl: true,
      autoSleep: null,
      api: false,
      sdk: null,
      cli: true,
      mcp: false,
      webhook: null,
    },
    lifecycle: {
      sessionLimit:
        "Hard wall-clock timeout of 30 seconds by default for batch runs, configurable with --timeout; interactive runs have no default timeout",
    },
    pricing: {
      model: ["Open Source (MIT)"],
      freeTier: true,
      costSummary:
        "Free and open source under MIT. It is built from source and needs macOS 15 or newer on Apple silicon, the Xcode command line tools and Blood 0.0.30.",
      billingUnit: "Free / self-hosted",
      pricingUrl: "https://github.com/sumant1122/bnuc/blob/main/LICENSE",
      transparency: "official_verified",
      verifiedAt: "2027-01-01",
    },
    techSpecs: {
      bootTime: "About 300 ms cold start (project measurement on an Apple M4)",
      networkIsolation:
        "No network device is attached by default; --net attaches NAT networking. Only host directories specified with --mount are shared through virtio-fs, and :ro mounts are enforced as read-only by the host.",
      operatingSystems: ["Alpine Linux 3.21 (aarch64)"],
    },
    overview:
      "bnuc is a single command line tool for running isolated commands or an interactive shell in a disposable Alpine micro-VM on an Apple silicon Mac. It downloads and caches the Alpine kernel and initramfs, injects a guest init script, and records run history in ~/.bnuc/runs.json. CPU count, memory and timeout are enforced outside the guest, with defaults of 2 vCPUs and 512 MiB of memory. The README labels it an early, experimental prototype built with the pre-alpha Blood compiler and intended for local experimentation. A warm VM pool, a persistent root filesystem and an HTTP or MCP API are future ideas and are not recorded as available features.",
    keyFeatures: [
      "Hardware-virtualized Alpine Linux micro-VM per run, with no daemon",
      "No network access unless --net is passed",
      "Scoped virtio-fs mounts with host-enforced read-only option",
      "Interactive shell with a full TTY and job control",
      "Configurable CPU, memory and wall-clock timeout",
      "Early prototype built from source",
    ],
    openSource: true,
    featured: false,
    status: "beta",
    alternatives: ["firecracker-macos", "microsandbox"],
    relatedGuideIds: ["firecracker-vs-docker-vs-gvisor"],
    createdAt: "2027-01-01",
    updatedAt: "2027-01-01",
  },
  {
    id: "fire",
    slug: "fire",
    name: "fire",
    description:
      "Self-hosted CLI that runs isolated Firecracker microVMs from operating system or Docker images and deploys functions that scale to zero, with an MCP server that lets AI agents run code in those VMs.",
    logo: "FI",
    logoBg: "#14152B",
    logoTextColor: "#FBBF24",
    website: "https://svviitzerland.github.io/fire/",
    documentation: "https://svviitzerland.github.io/fire/docs.html",
    github: "https://github.com/svviitzerland/fire",
    githubStars: 4,
    productType: "runtime_engine",
    categories: ["MicroVM", "Self-hosted", "AI Agent Sandbox", "Code Execution"],
    runtime: {
      firecracker: true,
      docker: false,
      gvisor: false,
      other: [
        "Each VM uses the official Firecracker kernel, a small init written in Rust, and the files of an operating system or Docker image",
        "Runs directly on Linux with KVM; on a Mac it runs inside a Lima Linux VM",
        "Every Firecracker process runs as its own unprivileged user, is confined to its own files with Landlock, and has memory and process limits in a cgroup",
      ],
    },
    builtOn: ["firecracker"],
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: null,
      fork: true,
      gpu: null,
      desktop: null,
      mobile: null,
      browser: null,
      egressControl: true,
      autoSleep: true,
      api: null,
      sdk: null,
      cli: true,
      mcp: true,
      webhook: null,
    },
    lifecycle: {
      sessionLimit:
        "One-shot VMs are deleted when their command ends; a stopped detached VM keeps its disk. Function VMs are deleted after 60 seconds idle by default, and function requests time out after 30 seconds by default",
    },
    pricing: {
      model: ["Open Source (Apache-2.0)"],
      freeTier: true,
      costSummary:
        "Free and open source under Apache-2.0. It runs on your own Linux server with KVM or on a Mac with an M3 or newer and macOS 15 or newer, with Lima.",
      billingUnit: "Free / self-hosted",
      pricingUrl: "https://github.com/svviitzerland/fire/blob/main/LICENSE",
      transparency: "official_verified",
      verifiedAt: "2027-01-01",
    },
    techSpecs: {
      bootTime:
        "198 ms to start a new VM, print a line of Python and clean up, on a 2-CPU AWS c8i-flex.large (project measurement, January 1, 2027)",
      storageLimit: "10 GiB disk per VM by default, configurable with --disk",
      networkIsolation:
        "Every VM has its own network and reaches the internet, but not the host server, the local network or other VMs. --lan allows access to the host and local network, and --offline cuts the VM off entirely.",
      operatingSystems: [
        "Linux (x86_64 or arm64, with KVM)",
        "macOS 15 or later (M3 or newer, with Lima)",
      ],
    },
    overview:
      "fire is a single Rust program for self-hosting functions like AWS Lambda and for running whole virtual machines. It deploys Python and JavaScript handlers, projects and Docker images into Firecracker microVMs, waking saved VMs on demand and removing them when idle. For direct code execution, fire run starts a disposable VM, or a detached one that can be stopped, restarted, given port mappings and forked with its memory and processes. The project provides instructions for AI agents and a stdio MCP server so agents can run code in VMs of their own. The README warns that fire is new, its security has not been reviewed from outside, and it should run the user's own code rather than be rented to strangers. It works on one server only and does not yet support IPv6, queues or Windows.",
    keyFeatures: [
      "Disposable or detached Firecracker microVMs from OS images and Docker images",
      "Fork detached VMs with their memory and processes",
      "Deploy functions and projects that sleep when idle, with rollback",
      "stdio MCP server for AI agents to run code in isolated VMs",
      "Per-VM network isolation with --lan and --offline options",
      "New project; security has not been reviewed externally",
    ],
    openSource: true,
    featured: false,
    status: "beta",
    alternatives: ["microsandbox", "firecracker", "bloodbox"],
    relatedGuideIds: ["firecracker-vs-docker-vs-gvisor"],
    createdAt: "2027-01-01",
    updatedAt: "2027-01-01",
  },
];
