import type { Sandbox } from "../types/sandbox";

/**
 * Catalog entries verified from issue #99 (2026-12-18), issue #95
 * (2026-12-19), issue #102 (2026-12-19), issue #104 (2026-12-19), issue
 * #106 (2026-12-20), issue #108 (2026-12-21), issue #118 (2026-12-24), issue
 * #120 (2026-12-26), issue #134 (2026-12-29) and issue #136 (2026-12-30).
 *
 * Kept in a separate module so the catalog files stay under Biome's
 * 1 MiB lint limit; spread into ECOSYSTEM_SANDBOXES from
 * sandboxes-ecosystem.ts like the other parts.
 *
 * Every populated field comes from a first-party source: the vendor's site or
 * docs, or the project's own repository. Directory entries and discovery posts
 * were used only to find candidates. Candidates already listed elsewhere in the
 * catalog (Sanbox, SandboxAPI, Vela, Agent Substrate) are not repeated here.
 */
export const ECOSYSTEM_SANDBOXES_D: Sandbox[] = [
  {
    id: "ent",
    slug: "ent",
    name: "ent",
    description:
      "Apache-2.0 cloud computers for coding agents: each sandbox is a persistent Cloud Hypervisor microVM running Ubuntu 24.04 with Docker, sudo, an XFCE desktop and Chrome, managed by one Go binary with no Kubernetes.",
    logo: "EN",
    logoBg: "#0F1B14",
    logoTextColor: "#86EFAC",
    website: "https://ent.garden",
    documentation: "https://github.com/Askrike/ent/blob/main/docs/self-hosting.md",
    github: "https://github.com/Askrike/ent",
    githubStars: 6,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "Cloud Computer", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: false,
      other: [
        "Cloud Hypervisor microVM per sandbox, booting the kernel directly with its own disk, systemd, Docker and sudo",
        "Each disk is a qcow2 overlay on the worker's base image and each VM gets a TAP device on an isolated bridge with nftables NAT",
        "The guest agent listens on virtio-vsock for exec, PTYs, port forwarding and stats; nothing is reachable unless a port is published",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: null,
      desktop: true,
      mobile: true,
      browser: true,
      egressControl: null,
      autoSleep: true,
      api: true,
      sdk: false,
      cli: true,
      mcp: true,
      webhook: true,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      resumeTime: "About three seconds to boot a stopped sandbox's disk",
      sessionLimit:
        "No fixed session length; a sandbox stopped for 14 days is deleted with its files after a warning, and the idle auto-stop is configurable",
    },
    pricing: {
      model: ["Free Tier", "Pay as you go", "Subscription"],
      freeTier: true,
      pricingUrl: "https://ent.garden",
      verifiedAt: "2026-12-18",
      costSummary:
        "Self-hosting is free under Apache-2.0. Hosted ent.garden meters by the second while a sandbox runs, with disk, stopped sandboxes, traffic and previews free: Small (2 vCPU, 4 GB, 30 GB) $0.018/hour, Medium (4 vCPU, 8 GB, 50 GB) $0.036/hour and Large (8 vCPU, 16 GB, 100 GB) $0.072/hour, excluding VAT. New accounts get $1 of credit, about 55 hours on Small. Monthly plans are $20 (Small and Medium), $100 (up to Large) and $500 (every size), each granting its price plus a 5% bonus in included time; unused included time does not carry over. Claude Code runs on your own Claude subscription.",
      billingUnit: "per second while running, plus optional monthly plans",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "8 vCPU on the Large size",
      maxRam: "16 GB on the Large size",
      storageLimit: "100 GB on the Large size",
      bootTime: "About three seconds for a new or restarted sandbox, as stated by the vendor",
      networkIsolation:
        "Each VM sits on an isolated bridge behind nftables NAT and nothing inside is reachable from the network unless a port is published; GitHub tokens are fetched by a worker-side credential helper and never stored long-term in the VM, credentials reach the guest agent over vsock, and stored secrets are encrypted with AES-256-GCM with tokens kept only as hashes.",
      operatingSystems: ["Ubuntu 24.04 (XFCE desktop, Chrome, systemd)"],
    },
    overview:
      "ent takes the opposite deployment path from most agent sandboxes in this catalog: instead of calling a vendor API, you install one Go binary on a Linux server with KVM and get a private cloud of coding-agent machines. Each sandbox is a Cloud Hypervisor microVM booting Ubuntu 24.04 with systemd, Docker, passwordless sudo, an XFCE desktop at 1920x1080 and Chrome streamed over noVNC, so agents can install packages, run Docker Compose and drive a real browser rather than work inside a fixed container image. The control plane, CLI and worker are the same binary backed by SQLite, workers connect outward over WebSocket so they can sit behind NAT, and the dashboard, terminal, native desktop app, phone web app and iOS app all reach the same sessions. The agent-facing surface is unusually complete: signed-in Claude Code sessions with multiple subscriptions, a GitHub App that issues short-lived installation tokens, Playwright and Chrome DevTools MCP servers, an MCP server over stdio and Streamable HTTP, routines on cron, interval, GitHub and webhook triggers, preview URLs and disk-level forks. The caveats are maturity and scope: v0.1.0 shipped on 2026-12-15, the project is days old with a single-digit star count, it targets a trusted single team rather than hostile multi-tenant code, and you are running servers rather than consuming a managed service. ent also sells a hosted EU region in Finland, which is what the published per-second rates cover.",
    keyFeatures: [
      "Cloud Hypervisor microVM per sandbox with its own kernel, disk, systemd, Docker and sudo",
      "Ubuntu 24.04 with XFCE and Chrome streamed over noVNC",
      "Android 14 phone inside the sandbox for mobile testing",
      "One Go binary for control plane, CLI and worker, backed by SQLite, no Kubernetes",
      "Sandboxes keep running when the browser closes and their disk survives restarts",
      "Signed-in Claude Code sessions, multiple subscriptions and live session streaming",
      "GitHub App with short-lived installation tokens for git and gh",
      "MCP server over stdio and Streamable HTTP, plus Playwright and Chrome DevTools MCP",
      "Routines triggered by cron, interval, GitHub push or pull request, and webhook",
      "Versioned disk templates and disk-level forks",
      "Preview URLs with HTTPS and signed links, private by default",
      "Self-host on any Linux server with KVM, including behind NAT; hosted EU region available",
    ],
    sampleCode: {
      language: "bash",
      filename: "ent-quickstart.sh",
      code: `curl -fsSL https://ent.garden/install-cli.sh | sh
ent login https://ent.yourdomain.com && ent setup
ent new --repo you/app
ent claude`,
    },
    openSource: true,
    featured: false,
    rating: 4,
    status: "beta",
    alternatives: ["e2b", "exe-dev", "openborg"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "self-hosted-vs-cloud",
      "desktop-environments-guide",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-15",
    updatedAt: "2026-12-18",
  },
  {
    id: "gflux",
    slug: "gflux",
    name: "gflux",
    description:
      "GPL-2.0 application kernel for x86-64 Linux containers that runs a complete Linux 7.2 guest kernel per sandbox behind a private hardware page table, aiming for gVisor-style isolation without syscall reimplementation.",
    logo: "GF",
    logoBg: "#1E1B4B",
    logoTextColor: "#A5B4FC",
    website: "https://github.com/THU-OSLAB/gflux",
    documentation: "https://github.com/THU-OSLAB/gflux#readme",
    github: "https://github.com/THU-OSLAB/gflux",
    githubStars: 2,
    productType: "runtime_engine",
    categories: ["Code Sandbox", "Self-hosted", "Code Execution"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: false,
      other: [
        "Each sandbox runs a full Linux 7.2 kernel in user space rather than reimplementing a syscall subset as gVisor does",
        "A gflux.ko kernel module owns a private application page table and switches CR3 on syscalls, faults and interrupts using PCID NOFLUSH tags",
        "gflux-manager handles OCI bundle setup and container lifecycle, so it plugs into Docker and Kubernetes as an OCI runtime",
        "The confined host process is limited by a seccomp allowlist, Landlock and dropped capabilities",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: null,
      snapshot: null,
      fork: null,
      gpu: null,
      desktop: null,
      mobile: false,
      browser: null,
      egressControl: null,
      autoSleep: null,
      api: false,
      sdk: false,
      cli: true,
      mcp: false,
      webhook: false,
    },
    pricing: {
      model: ["Free Tier", "Open Source"],
      freeTier: true,
      pricingUrl: "https://github.com/THU-OSLAB/gflux",
      verifiedAt: "2026-12-18",
      costSummary:
        "GPL-2.0 and free to self-host. There is no hosted service or rate card: you build the guest kernel, the kernel module and gflux-manager, then load the module on your own x86-64 Linux host, so the cost is the machine and the operator time.",
      billingUnit: "your own x86-64 Linux host",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "Host-defined; the build example runs SMP with up to 4 CPUs",
      maxRam: "Host-defined",
      bootTime: "Not published",
      networkIsolation:
        "gflux covers the OCI network namespace feature, and the host process is confined with a seccomp allowlist, Landlock and dropped capabilities. The module validates published page-table ranges, RAM backing and permissions. The project states full OCI conformance is still unverified, and AppArmor or SELinux need separate guest boots with operator-supplied policy.",
      operatingSystems: [
        "Linux x86-64 host with a dedicated test VM (tested on Ubuntu 6.8.0-155-generic)",
      ],
    },
    overview:
      "gflux is a research-grade answer to a specific complaint about gVisor: reimplementing the Linux syscall surface leaves compatibility gaps and adds interception cost. Its alternative is to run a complete Linux 7.2 kernel per sandbox in user space, so container workloads see a real kernel, while a small kernel module keeps the application on a private hardware page table and switches address spaces directly on syscalls, faults and interrupts. That places gflux in the same conceptual slot as an application kernel, but with the isolation enforced by page tables and a validated kernel module rather than by a Go syscall layer. It ships OCI runtime plumbing through gflux-manager, and the repository reports passing scenarios for 39 selected OCI features and 389 Linux Test Project cases, plus PostgreSQL, Redis, SQLite, Nginx, Python, Node.js, OpenJDK and Go workloads; it also shows a Debian 13 GNOME desktop over RDP, which is a useful compatibility demonstration rather than a product feature. The limits are significant and stated by the project: full OCI conformance is unverified, the host needs a dedicated x86-64 VM with FSGSBASE, an IDT-based kernel, pti=off and ia32_emulation=0, and there are no releases, packages or adoption signals beyond two stars. Treat it as an early runtime engine to evaluate, not a drop-in sandbox service.",
    keyFeatures: [
      "Complete Linux 7.2 guest kernel per container instead of a syscall reimplementation",
      "Private application page table owned by the gflux.ko module",
      "CR3 switching with PCID NOFLUSH tags on syscalls, faults and interrupts",
      "OCI runtime support through gflux-manager, with Docker and Kubernetes scenarios tested",
      "39 selected OCI runtime features and 389 LTP cases reported passing",
      "Seccomp allowlist, Landlock and dropped capabilities around the host process",
      "Runs on bare metal or in a VM without nested virtualization",
      "Full OCI conformance still unverified and no releases published",
    ],
    sampleCode: {
      language: "bash",
      filename: "gflux-build.sh",
      code: `make -j"$(nproc)" build SMP=1 MAX_CPUS=4
make kmod
cargo build --release -p gflux-manager
./scripts/build-init.sh

sudo insmod host/kmod/gflux.ko
sudo target/release/gflux-manager run-bundle --bundle ./bundle \\
  --kernel build/linux/gflux-guest.elf --init build/init-x86/init --host-cpus 0`,
    },
    openSource: true,
    featured: false,
    rating: 3.2,
    status: "beta",
    alternatives: ["gvisor", "kata-containers", "firecracker"],
    relatedGuideIds: [
      "firecracker-vs-docker-vs-gvisor",
      "sandbox-escapes-guide",
      "self-hosted-vs-cloud",
    ],
    createdAt: "2026-12-16",
    updatedAt: "2026-12-18",
  },
  {
    id: "env-rl",
    slug: "env-rl",
    name: "Env-RL",
    description:
      "Apache-2.0 API and SDK from Google's gke-labs for remote stateful sandbox fleets built on Agent Substrate: gVisor actors with gRPC, HTTP and MCP access, checkpoint suspend and resume, forks and warm pools.",
    logo: "ER",
    logoBg: "#0B1B33",
    logoTextColor: "#93C5FD",
    website: "https://github.com/gke-labs/env-rl",
    documentation: "https://github.com/gke-labs/env-rl#readme",
    github: "https://github.com/gke-labs/env-rl",
    githubStars: 13,
    productType: "runtime_engine",
    categories: ["AI Agent Sandbox", "Self-hosted", "Code Execution"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: true,
      other: [
        "Each environment is an isolated gVisor actor running ate-env-guest, which executes commands, streams output and transfers files",
        "Environments run on Agent Substrate worker pools and control plane; callers do not manage Kubernetes directly",
        "Checkpoints and golden snapshots live in an object-storage snapshot store",
        "A port proxy reaches any TCP port inside an actor, and an MCP endpoint exposes read_file, write_file and shell",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: null,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: true,
      api: true,
      sdk: true,
      cli: true,
      mcp: true,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "memory",
      resumeTime:
        "A suspended environment checkpoints and frees its worker; the next guest call resumes it. No latency figure is published",
      sessionLimit:
        "SetEnvironmentTimeToLive bounds each environment; suspend and resume replace a fixed session clock",
    },
    sdkLanguages: ["Python", "Go"],
    pricing: {
      model: ["Free Tier", "Open Source"],
      freeTier: true,
      pricingUrl: "https://github.com/gke-labs/env-rl",
      verifiedAt: "2026-12-18",
      costSummary:
        "Apache-2.0 and free to self-host. Env-RL installs on top of an Agent Substrate cluster with a snapshot location, so the cost is the Kubernetes cluster, object storage and your engineering time; there is no hosted rate card and the project states it is not an officially supported Google product.",
      billingUnit: "your own Kubernetes cluster",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "Not published",
      maxRam: "Not published",
      bootTime:
        "Not published; new environments on a derived template restore that template's golden snapshot from object storage",
      networkIsolation:
        "gVisor actors sit behind the Agent Substrate atenet router with per-environment egress policies set through SetEnvironmentEgressPolicy; callers reach guests only through the ate-env-api gRPC service, HTTP port proxy or MCP endpoint.",
      operatingSystems: ["Linux guests on gVisor, orchestrated from a Kubernetes cluster"],
    },
    overview:
      "Env-RL is the API layer that turns Agent Substrate's density model into something an RL trainer or evaluation harness can actually call. Agent Substrate already runs stateful actors on a warm pool and snapshots idle ones out of memory; Env-RL adds environment lifecycle over gRPC and HTTP, Python and Go fleet SDKs, an MCP endpoint, a port proxy and a CLI, so a job can create thousands of sandboxes without touching Kubernetes. Each environment is a gVisor actor with a guest daemon that runs commands and moves files, and the interesting primitive for training is suspend: between steps a caller checkpoints the environment to object storage and frees the worker, then the next call restores it, which is what keeps long RL rollouts affordable. Templates can carry a golden snapshot so new environments start from a known image without rebuilding. The caveats are maturity and support: the README labels the API alpha and likely to change before v1.0, it depends on a clean Agent Substrate installation plus kubectl-ate, Go 1.27, ko and a pullable registry, and it explicitly says it is not an officially supported Google product, with examples marked unsupported. It is the piece to use when you want Substrate's density without writing control-plane code, not a managed service.",
    keyFeatures: [
      "Remote stateful sandbox fleets for RL trainers, evaluation harnesses and agent frameworks",
      "gRPC, HTTP, MCP and Python and Go SDK access, with no direct Kubernetes management",
      "Suspend-to-checkpoint frees the worker and the next call resumes the environment",
      "ForkEnvironment, environment templates and golden snapshots",
      "Fleet SDK with warm pools, lookahead warming and placement controls",
      "Per-environment egress policies and a port proxy for services inside an actor",
      "Built on Agent Substrate's gVisor actors and worker pools",
      "Alpha API, not an officially supported Google product",
    ],
    sampleCode: {
      language: "python",
      filename: "env_rl_fleet.py",
      code: `import os

from ate_env_rl import FleetConfig, SandboxFleet, Task

config = FleetConfig(
    endpoint="https://127.0.0.1:7777",
    auth_token=os.environ["SUBSTRATE_ENV_AUTH_TOKEN"],
)
with SandboxFleet(config) as fleet:
    handle = fleet.acquire(
        Task(id="t1", image="docker.io/library/python@sha256:<digest>")
    )
    print(handle.exec(["python3", "-c", "print(6 * 7)"]).stdout)
    handle.release()`,
    },
    openSource: true,
    featured: false,
    rating: 3.4,
    status: "beta",
    builtOn: ["agent-substrate"],
    alternatives: ["agent-substrate", "e2b", "microsandbox"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "idle-bill-guide",
      "self-hosted-vs-cloud",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-10-20",
    updatedAt: "2026-12-18",
  },
  {
    id: "gemini-managed-agents",
    slug: "gemini-managed-agents",
    name: "Gemini Managed Agents",
    description:
      "Gemini API managed agents with a hosted Linux sandbox per environment: Interactions API calls provision a sandbox with persistent files and packages, an egress proxy for credentials, and cron triggers.",
    logo: "GM",
    logoBg: "#0B1B33",
    logoTextColor: "#93C5FD",
    website: "https://aistudio.google.com/docs/managed-agents-quickstart",
    documentation: "https://aistudio.google.com/docs/agent-environment",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Code Execution"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Google hosts a Linux sandbox for each environment; the isolation technology is not documented",
        "The environment is decoupled from conversation context and can be reused across interactions or replaced with a fresh sandbox",
        "Environments can be self-hosted so tools run in your own infrastructure, with a documented reference architecture",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: true,
      api: true,
      sdk: true,
      cli: false,
      mcp: false,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      resumeTime:
        "A new environment provisions in up to about five seconds; resuming an offline one is not separately documented",
      sessionLimit:
        "Idle environments auto-snapshot and stop after 15 minutes, stay offline for 7 days and are then deleted by TTL",
    },
    sdkLanguages: ["TypeScript", "Python", "Go", "Java"],
    pricing: {
      model: ["Pay as you go"],
      freeTier: null,
      pricingUrl: "https://aistudio.google.com/docs/pricing",
      verifiedAt: "2026-12-18",
      costSummary:
        "Google does not bill for hosted environment compute during the preview period. Agent usage is billed as model tokens at the standard Gemini rates, and the docs point to the agent pricing section for the per-model rates; no separate sandbox rate, machine size or overage price is published yet.",
      billingUnit: "model tokens; hosted sandbox compute not billed during preview",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "Not published; each hosted environment gets a fixed CPU and memory allocation",
      maxRam: "Not published; each hosted environment gets a fixed CPU and memory allocation",
      storageLimit:
        "Sources are capped at 500 MB for a Git repository, 2 GB from Cloud Storage and 2 MB total for inline files",
      bootTime: "Up to about five seconds to provision a new environment",
      networkIsolation:
        "Egress goes through a proxy that applies domain allowlists and can inject server-side credentials so secrets never enter the sandbox; environment config accepts network rules, sources and environment variables. The underlying container or VM boundary is not documented.",
      operatingSystems: ["Linux"],
    },
    overview:
      "Gemini Managed Agents is Google's equivalent of a managed agent harness with the sandbox included: one Interactions API call provisions a Linux environment, runs the agent loop and returns the result, and the environment ID becomes the handle for everything the agent wrote. The design separates two kinds of state that are usually tangled, conversation context tracked by previous_interaction_id and environment state tracked by the environment ID, so a caller can keep the files and start a new conversation, or keep the conversation and start with a clean machine. Environments accept repository, Cloud Storage and inline sources, persist installed packages and files, and can be reached through the Environments API and SDK file operations; a port proxy and an egress proxy with domain allowlists and injected credentials sit around them, and cron triggers schedule recurring agent runs. The Antigravity agent is the default managed agent, and self-hosted environments are documented for teams that want tool execution in their own infrastructure. The caveats are preview status and published detail: schemas may change, isolation technology is not named, machine sizes are not published, hosted compute is free only during the preview, and inactive environments expire after seven days.",
    keyFeatures: [
      'Interactions API provisions a Linux sandbox with environment="remote"',
      "Files, installed packages and sandbox state persist across turns via the environment ID",
      "Conversation context and environment state are independently reusable",
      "Git repository, Cloud Storage and inline content sources",
      "Egress proxy with domain allowlists and server-side credential injection",
      "Cron-based triggers for recurring agent runs",
      "Environments API and official Python, TypeScript, Go, Java and C# clients",
      "Self-hosted environments for running tools in your own infrastructure",
      "Hosted environment compute not billed during the preview",
      "Preview status: schemas and limits may change",
    ],
    sampleCode: {
      language: "python",
      filename: "gemini_managed_agent.py",
      code: `from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})
interaction = client.interactions.create(
    agent="antigravity-preview-09-2026",
    input="Write fibonacci.txt with the first 20 Fibonacci numbers, then read it back.",
    environment="remote",
)

# Reuse the same sandbox for a follow-up turn
next_turn = client.interactions.create(
    agent="antigravity-preview-09-2026",
    previous_interaction_id=interaction.id,
    environment=interaction.environment_id,
    input="Plot the sequence and save chart.png.",
)
print(next_turn.output_text)`,
    },
    openSource: false,
    featured: false,
    rating: 3.9,
    status: "beta",
    alternatives: ["claude-managed-agents", "gemini-code-execution", "e2b"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "how-to-build-agent-environment",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-18",
    updatedAt: "2026-12-18",
  },
  {
    id: "rewindvm",
    slug: "rewindvm",
    name: "Rewind VM",
    description:
      "Deterministic KVM Linux VM from Lunch Time Surf that records every guest step, lets you scrub and rewind a run, and forks from any point to reproduce flaky builds and tests; MIT engine and CLI with a paid desktop app.",
    logo: "RW",
    logoBg: "#1C1917",
    logoTextColor: "#FED7AA",
    website: "https://rewindvm.dev",
    documentation: "https://github.com/fzakaria/rewindvm#readme",
    github: "https://github.com/fzakaria/rewindvm",
    githubStars: 322,
    productType: "runtime_engine",
    categories: ["MicroVM", "Self-hosted", "Code Execution"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "One-vCPU KVM virtual machine running guest code on the real CPU; guest time and interrupts advance only at VM-to-Rewind handoffs",
        "Read-only erofs root filesystem mapped into guest memory with a writable overlay, so command writes never reach the host disk",
        "Keyframes every quarter second of guest work, stored as content-addressed BLAKE3 and zstd pages with deduplication",
        "No network other than loopback; the timestamp counter and hardware RNG are hidden",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: null,
      snapshot: true,
      fork: true,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: false,
      sdk: null,
      cli: true,
      mcp: false,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      sessionLimit:
        "One run per invocation; the guest has no network beyond loopback and each command's effects stay in its overlay",
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://rewindvm.dev",
      verifiedAt: "2026-12-18",
      costSummary:
        "The engine, CLI and guest kernel patch are free: everything outside the desktop app is MIT, with the guest Linux kernel under GPL-2.0. The desktop app is free to use while evaluating and then $49 once for personal use or $99 per seat for commercial use, each including three years of updates; open-source work can request a free app licence. Building and running the VM yourself costs only the x86-64 host with KVM.",
      billingUnit: "free engine; one-time desktop app licence",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "One virtual CPU per VM",
      maxRam: "Not published",
      storageLimit:
        "Read-only erofs root image plus a writable overlay; no host disk writes from the workload",
      bootTime:
        "Not published; seeking restores the latest keyframe at or before a step and runs forward",
      networkIsolation:
        "No network other than loopback. The guest runs on stock KVM with one vCPU, time advances only on handoffs, and the timestamp counter and hardware RNG are hidden, which is what makes replay deterministic. The host needs /dev/kvm accessible; replay on AMD requires Zen 2 or newer and Intel-to-Intel replay is untried.",
      operatingSystems: ["Linux x86_64 guests on a Linux x86_64 KVM host"],
    },
    overview:
      "Rewind VM applies record-and-replay to the build problem rather than to the agent problem: instead of giving an agent a disposable machine, it gives a developer a deterministic one. A run happens in a single-vCPU KVM guest on the real CPU, but guest time, interrupts and randomness only advance when the VM hands control back to the host, so the same inputs produce the same events at the same steps on any supported host. Rewind keyframes the guest every quarter second of work, deduplicates the pages in a content-addressed store, and lets you drag a timeline to any step to inspect logs, processes, files, source lines and the kernel console; from there you can fork and rerun under a different schedule to see whether a failure reproduces. Nix builds are the flagship use case because pinned inputs, fixed paths and no network make a run nearly closed, and `rewind check` explores perturbed schedules to name the step that decides an outcome. The limits are inherent to the design and documented: one vCPU, Linux x86_64 only, no network, spinning threads need an exact branch counter to preempt, and cross-vendor replay is restricted. For agent work it is a debugging and reproducibility tool for the code an agent runs, not a multi-tenant sandbox service.",
    keyFeatures: [
      "Deterministic KVM Linux VM with guest time advanced only at handoffs",
      "Timeline scrubbing to any recorded step, with logs, processes, files and kernel console",
      "Fork from a step and rerun under a new schedule",
      "rewind check explores perturbed schedules to isolate a deciding step",
      "Nix builds treated as closed worlds with input-hashed run IDs",
      "Keyframes every quarter second, stored as deduplicated BLAKE3 and zstd pages",
      "Read-only erofs root with a writable overlay and no host disk writes",
      "No network beyond loopback; TSC and hardware RNG hidden",
      "Engine and CLI MIT, guest kernel GPL-2.0, optional paid desktop app",
    ],
    sampleCode: {
      language: "bash",
      filename: "rewind-quickstart.sh",
      code: `rewind run --root mylib.tar --cwd /src -- make check
rewind nix .#mylib
rewind check github:fzakaria/rewindvm#mylib
rewind fork <run> <step> --schedule 2
rewind open <run> <step> --compare <other run>`,
    },
    openSource: true,
    featured: false,
    rating: 3.6,
    status: "beta",
    alternatives: ["firecracker", "cloud-hypervisor", "gvisor"],
    relatedGuideIds: [
      "firecracker-vs-docker-vs-gvisor",
      "sandbox-escapes-guide",
      "how-to-build-agent-environment",
    ],
    createdAt: "2026-09-30",
    updatedAt: "2026-12-18",
  },
  {
    id: "rwx-sandboxes",
    slug: "rwx-sandboxes",
    name: "RWX Sandboxes",
    description:
      "Cloud sandboxes for coding agents from RWX: persistent isolated environments defined with the same .rwx YAML used for CI, started from content-based cache in seconds, synced with the local worktree, and stopped after 30 idle minutes.",
    logo: "RWX",
    logoBg: "#111827",
    logoTextColor: "#FCA5A5",
    website: "https://www.rwx.com/docs/sandboxes",
    documentation: "https://www.rwx.com/docs/sandboxes",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Code Sandbox", "Code Execution"],
    runtime: {
      firecracker: null,
      docker: null,
      gvisor: null,
      other: [
        "RWX describes isolated cloud environments but does not name the container or virtual-machine isolation technology",
        "Sandboxes use the same run definitions as CI, configured in .rwx/sandbox.yml",
        "Content-based caching and pre-warming keep startup in seconds; no Docker or OCI image is required",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: null,
      fork: null,
      gpu: null,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: null,
      autoSleep: true,
      api: false,
      sdk: false,
      cli: true,
      mcp: false,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "usage_metered",
      resumeTime:
        "Seconds, thanks to content-based caching; pre-warming with rwx sandbox start --wait is available when a cold start is not fast enough",
      sessionLimit:
        "Stops after 30 minutes without activity by default; both first-exec and inactivity timeouts are configurable per sandbox",
    },
    pricing: {
      model: ["Free Tier", "Pay as you go", "Enterprise"],
      freeTier: true,
      pricingUrl: "https://www.rwx.com/pricing",
      verifiedAt: "2026-12-18",
      costSummary:
        "Pro is usage-based at $0.00007 per second per vCPU for CI/CD, sandboxes and container image builds, billed by the second, and starts with $100 of free credit; the plan includes 100 GB of cache, unlimited parallelism, runs and users. Enterprise is custom with migration and an evaluation period. Test suite management is $10 per million results uploaded on Pro, with OSS projects eligible for free credits.",
      billingUnit: "per second per vCPU",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "Not published as a cap; agents can be sized for compute, memory or disk",
      maxRam: "Not published",
      storageLimit: "100 GB of cache included on Pro; per-sandbox disk is not published",
      bootTime:
        "Seconds, from content-based caching; pre-warming is available for immediate starts",
      networkIsolation:
        "RWX documents isolated cloud environments and per-worktree sandbox identity but does not publish the underlying isolation boundary, egress policy or credential handling.",
      operatingSystems: ["Linux (base image defined in .rwx/sandbox.yml, e.g. ubuntu:26.04)"],
    },
    overview:
      "RWX Sandboxes is a bet that the environment a coding agent needs is the environment CI already builds. Instead of a bespoke sandbox image and API, a sandbox is declared in .rwx/sandbox.yml with the same tasks, tool versions and background processes as the CI pipeline, and the CLI adds the missing local loop: `rwx sandbox exec` syncs local edits up, runs the command remotely, and syncs changes back down, while the sandbox itself persists between commands. Sandboxes are keyed by git branch and config path, so each worktree, including the ones Claude Code or Codex create, gets its own isolated environment without collisions, and content-based caching makes the second and later starts fast enough to use lazily. Background processes, preview URLs and port tunnels cover the dev-server case, and the 30-minute inactivity stop keeps idle agents from burning compute. The important gap is transparency: RWX does not publish whether the boundary is a container, microVM or something else, nor an egress policy, so a team that needs a documented isolation model should ask before relying on it for hostile code. Pricing is simple per vCPU-second with $100 of starter credit, and the product is a natural fit for teams already running RWX CI rather than a standalone answer for every sandbox use case.",
    keyFeatures: [
      "Sandboxes defined by the same .rwx YAML as CI",
      "Per-branch and per-worktree isolated sandboxes, including agent-created worktrees",
      "Local edits sync up before a command and back down after",
      "Content-based caching starts environments in seconds",
      "Pre-warming with rwx sandbox start --wait",
      "Managed background processes, preview URLs and port tunnels",
      "Sandboxes stop after 30 idle minutes by default, with configurable timeouts",
      "$0.00007 per second per vCPU and $100 of starter credit",
      "Underlying isolation technology and egress policy not documented",
    ],
    sampleCode: {
      language: "bash",
      filename: "rwx-sandbox.sh",
      code: `rwx sandbox init
rwx sandbox exec -- npm test
rwx sandbox background --key web --port 3000 -- npm run dev
rwx sandbox tunnel --key web --port 3000
rwx sandbox reset`,
    },
    openSource: false,
    featured: false,
    rating: 4,
    status: "active",
    alternatives: ["github-codespaces", "coder", "exe-dev"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "how-to-build-agent-environment",
      "idle-bill-guide",
    ],
    createdAt: "2026-12-18",
    updatedAt: "2026-12-18",
  },
  {
    id: "openborg",
    slug: "openborg",
    name: "OpenBorg",
    description:
      "MIT-licensed, self-hosted agent desktop: one Docker container per agent with its own Linux desktop, network, terminal, workspace and Chromium profiles, live takeover for sign-ins, MCP access and an optional hosted plan from $49 a month.",
    logo: "OB",
    logoBg: "#0C1A2B",
    logoTextColor: "#7DD3FC",
    website: "https://openborg.org",
    documentation: "https://github.com/ktamas77/openborg#readme",
    github: "https://github.com/ktamas77/openborg",
    githubStars: 9,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "Desktop Sandbox", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: false,
      other: [
        "Each agent gets a dedicated Linux container with its own desktop, network, terminal, workspace and Chromium data",
        "Runs with Docker Engine 28 or newer and Docker Compose on Intel or ARM hosts, including a laptop",
        "Linux deployments can cap per-agent browser and workspace storage and restrict outbound traffic to a list of hostnames",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: null,
      fork: null,
      gpu: null,
      desktop: true,
      mobile: false,
      browser: true,
      egressControl: true,
      autoSleep: null,
      api: null,
      sdk: false,
      cli: true,
      mcp: true,
      webhook: true,
    },
    pricing: {
      model: ["Free Tier", "Subscription"],
      freeTier: true,
      pricingUrl: "https://openborg.cloud/#plans",
      verifiedAt: "2026-12-18",
      costSummary:
        "Self-hosting is free under MIT: you pay for the host and for model usage through your own provider key. OpenBorg Cloud covers one private computer per subscription: Starter $49/month with 2 vCPU, 4 GiB RAM and 80 GiB disk plus weekly backups, Standard $69/month with daily backups, and Pro $129/month with 4 vCPU, 8 GiB and 160 GiB. Cloud plans are bring-your-own model key and provider usage is billed with no markup.",
      billingUnit: "per private computer per month, or free self-hosted",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "4 vCPU on the Pro cloud plan; self-hosted is bounded by the host",
      maxRam: "8 GiB on the Pro cloud plan; per-agent memory is configurable",
      storageLimit:
        "160 GiB on the Pro cloud plan; per-agent storage is capped on Linux deployments",
      bootTime: "Not published; the web workspace is served on port 4080",
      networkIsolation:
        "Each agent container gets its own network; Linux deployments can restrict outbound traffic to an allowlist of hostnames. OpenBorg targets a trusted single owner, and the README says agents have broad access to their own desktop and shell, so private takeover is advised for entering website passwords.",
      operatingSystems: ["Linux (container desktop, Chromium)"],
    },
    overview:
      "OpenBorg is the self-hosted answer to hosted agent desktops: a Docker Compose stack that gives every agent its own Linux desktop, terminal, workspace and Chromium profile, and lets a person watch the screen live, take the keyboard for a sign-in, and hand it back. The isolation story is container-shaped rather than hypervisor-shaped, with a separate network and browser data per agent, and the project is candid that it targets a trusted single owner rather than hostile tenants. Persistence is the main draw: conversations, browser profiles and workspace files survive restarts, named Chromium profiles keep work and personal logins apart within one agent, and agents can message and delegate to each other. The integration surface is broad for a young project, covering MCP keys with scoped permissions, Slack threads, connectors for GitHub, Slack, Google, DigitalOcean, Cloudflare and New Relic, routines on schedule or webhook, usage meters and spending limits, and desktop apps for macOS, Linux and Windows that can start a local instance in one click. The caveats: it is MIT-licensed with a managed cloud option, but the README lists sandboxed stdio MCP and validation on managed container platforms as planned rather than shipped, and the security model explicitly relies on the owner trusting the agent with their own desktop.",
    keyFeatures: [
      "One dedicated Linux container per agent, with its own desktop, network, terminal and workspace",
      "Live desktop viewing with keyboard and mouse takeover for sign-ins",
      "Persistent conversations, browser profiles and files across restarts",
      "Named Chromium profiles isolate work and personal logins within an agent",
      "Model choice per agent across Claude, GPT, Grok, Gemini, OpenRouter and compatible endpoints",
      "MCP keys with granular permissions over agents, messages and computers",
      "Slack conversations, connectors and a shared folder across agents",
      "Routines on cron, one-time or webhook triggers",
      "Usage and cost tracking with spending limits",
      "MIT self-hosted, plus OpenBorg Cloud from $49 a month",
    ],
    sampleCode: {
      language: "bash",
      filename: "openborg-install.sh",
      code: `mkdir openborg && cd openborg
curl -fsSLO https://github.com/ktamas77/openborg/releases/latest/download/compose.yaml
(umask 077; set -C; docker run --rm ktamas77/openborg node apps/control/new-env.ts > .env)
docker compose up -d
# open the workspace at http://localhost:4080`,
    },
    openSource: true,
    featured: false,
    rating: 4,
    status: "active",
    alternatives: ["agent-desktop", "e2b", "exe-dev"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "desktop-environments-guide",
      "self-hosted-vs-cloud",
    ],
    createdAt: "2026-11-29",
    updatedAt: "2026-12-18",
  },
  {
    id: "agent-desktop",
    slug: "agent-desktop",
    name: "Agent Desktop",
    description:
      "Cloud desktop for AI agents over MCP: each desktop is an Ubuntu microVM on Vercel Sandbox with Chrome, a shell and files, persistent browser sign-ins, checkpoints and live human takeover, paid per minute in credits.",
    logo: "AD",
    logoBg: "#111827",
    logoTextColor: "#FCD34D",
    website: "https://agentdesktop.xyz",
    documentation: "https://agentdesktop.xyz/docs.html",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Cloud Desktop", "Desktop Sandbox"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Ubuntu microVM on Vercel Sandbox, with Xvfb, Openbox, Google Chrome and a 1280x800 screen",
        "Driven over MCP Streamable HTTP; every MCP tool is also exposed as a JSON route",
        "The Chrome profile lives on the desktop disk and is closed cleanly before each stop",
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
      fork: false,
      gpu: false,
      desktop: true,
      mobile: false,
      browser: true,
      egressControl: null,
      autoSleep: true,
      api: true,
      sdk: false,
      cli: false,
      mcp: true,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "usage_metered",
      pauseRetains: "disk",
      resumeTime:
        "Later starts take about five seconds; a desktop whose image is being rebuilt installs itself once in about two minutes",
      sessionLimit:
        "A session runs at most 2 hours (4 hours on founding desktops) and stops 20 minutes after the last tool call or viewer activity",
    },
    pricing: {
      model: ["Free Tier", "Pay as you go"],
      freeTier: true,
      pricingUrl: "https://agentdesktop.xyz/docs.html",
      verifiedAt: "2026-12-18",
      costSummary:
        "Free: two 10-minute sessions a day per IP on a small desktop, capped at 40 free sessions a day across the service. Paid sessions are prepaid by the minute in credits bought by burning $AGDESK, priced at Vercel Sandbox list prices plus a 50% margin: one credit is one minute of a small desktop (2 vCPU, 4 GB), medium (4 vCPU, 8 GB) is 2 credits and large (8 vCPU, 16 GB) is 4. Tool calls are free while a session runs, unused whole minutes are refunded on early stop, and a one-time 30-minute small-desktop trial comes with a free API key.",
      billingUnit: "per minute of desktop time, prepaid in credits",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "8 vCPU on the large size",
      maxRam: "16 GB on the large size",
      storageLimit: "Not published, beyond retention rules for files and browser state",
      bootTime: "Ready in seconds from a prebuilt image; about five seconds on later starts",
      networkIsolation:
        "The boundary is the Ubuntu microVM on Vercel Sandbox. The docs do not publish an egress policy; the live view link carries a rotating token and password, and takeover is described as a signal between owner and agent rather than a hard lock.",
      operatingSystems: ["Ubuntu Linux (microVM, Openbox, Chrome)"],
    },
    overview:
      "Agent Desktop is a deliberately small product with an unusually clear security story: it sells one persistent desktop at a time to one agent, bills it by the minute, and tells you exactly what survives and what does not. A desktop is an Ubuntu microVM on Vercel Sandbox with Xvfb, Openbox, Chrome and noVNC at 1280x800, exposed as an MCP server over Streamable HTTP so Claude Code, Claude Desktop, Cursor, Codex, Gemini CLI or any MCP client can start it, drive the browser, take screenshots, click by coordinate, run shell commands and read or write files. The browser profile is closed cleanly before every stop, so cookies, local storage and sign-ins usually come back; installed software and files persist subject to retention, while running programs do not. The human-in-the-loop design is better than most: the owner watches a live view, takeover blocks every mutating tool with a 423 response while read-only tools keep working, and every tool call and takeover is audited for seven days with typed text truncated and secrets masked. Checkpoints save the whole desktop under a name, up to three per desktop. The limits are explicit and worth reading before depending on it: at most three desktops run at once across the entire service, two per wallet or IP, sessions cap at two hours, files expire after 14 days with a wallet or one day without, there is no GPU or audio, and one operator runs it in US East.",
    keyFeatures: [
      "Ubuntu microVM desktop on Vercel Sandbox with Chrome, shell and files",
      "MCP server over Streamable HTTP for Claude Code, Codex, Cursor, Gemini CLI and others",
      "Browser driver plus screen-level screenshots, clicks, typing and key presses",
      "Persistent Chrome profile, installed software and files across sessions",
      "Live view with human takeover that blocks mutating tools while active",
      "Named checkpoints, up to three per desktop or six on a founding desktop",
      "Seven-day audit trail with typed text truncated and secrets masked",
      "Free tier of two 10-minute sessions a day per IP",
      "Prepaid per-minute credits priced from Vercel list plus 50%",
      "Strict service-wide limits: three concurrent desktops for everyone",
    ],
    sampleCode: {
      language: "bash",
      filename: "agent-desktop-mcp.sh",
      code: `claude mcp add --transport http agentdesktop AGENTDESKTOP_MCP \\
  --header "Authorization: Bearer ck_..."
# tools: desktop_start, desktop_browser, desktop_screen,
# desktop_shell, desktop_file, desktop_snapshot, desktop_status, desktop_stop`,
    },
    openSource: false,
    featured: false,
    rating: 3.3,
    status: "beta",
    alternatives: ["agent-desktop-fleet", "openborg", "e2b"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "desktop-environments-guide", "idle-bill-guide"],
    createdAt: "2026-12-18",
    updatedAt: "2026-12-18",
  },
  {
    id: "fluid-sandboxes",
    slug: "fluid-sandboxes",
    name: "Fluid Sandboxes",
    description:
      "Persistent GPU sandboxes from Clusy: a dedicated NVIDIA T4 machine with root and SSH where pausing keeps GPU memory and running processes, resumes in seconds, and snapshots, rollbacks and forks are first-class, billed at $1.00 an hour by the second.",
    logo: "FL",
    logoBg: "#06121F",
    logoTextColor: "#38BDF8",
    website: "https://fluid.sh/",
    documentation: "https://fluid.sh/docs/sandboxes",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Cloud Computer", "Code Sandbox"],
    runtime: {
      firecracker: null,
      docker: false,
      gvisor: false,
      other: [
        "One NVIDIA T4 with 16 GB of GPU memory, 8 vCPUs, 16 GB of RAM and 20 GB of disk per sandbox; the machine is never shared and serves one workspace for its whole life",
        "You are root inside, but there is no Docker and no privileged mode; images must be public and glibc-based, with a linux/amd64 variant",
        "Outbound is open except SMTP ports 25, 465 and 587 and IRC port 6667; the cloud metadata service and private address ranges are unreachable, and nothing reaches a sandbox from outside except through Fluid's exec, shell, SSH, copy and port channels",
        "Pause saves processes with their memory, the GPU's memory and the files; snapshots and forks freeze the sandbox briefly and leave it running",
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
      gpu: true,
      desktop: null,
      mobile: false,
      browser: null,
      egressControl: false,
      autoSleep: true,
      api: null,
      sdk: false,
      cli: true,
      mcp: true,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "usage_metered",
      pauseRetains: "memory",
      resumeTime:
        "1.8 s for 8 GB of state and 4.2 s for a full T4 when the machine was kept; about two minutes for a cold start when no warm machine is free (vendor measurements, 13 December 2026)",
      sessionLimit:
        "No fixed lifetime and nothing deletes a sandbox for its age; 15 minutes of no use pauses it, and stop deletes its state and snapshots",
    },
    pricing: {
      model: ["Pay as you go"],
      freeTier: false,
      pricingUrl: "https://fluid.sh/pricing",
      verifiedAt: "2026-12-19",
      costSummary:
        "A T4 sandbox (8 vCPU, 16 GB RAM, 20 GB disk, one 16 GB GPU) costs $1.00 an hour while it runs, counted by the second with a 60-second minimum per machine allocation, paid from the workspace's prepaid compute credit. The first 120 seconds of each pause are free; after that the same $1.00 an hour applies until Fluid releases the machine, at most 10 minutes. Storage is $0.10 per GB per month above the first 50 GB. Only T4 sandboxes run in AWS us-west-2 at launch.",
      billingUnit: "per second while running, plus storage",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "8 vCPU, fixed",
      maxRam: "16 GB, fixed",
      storageLimit: "20 GB default disk, expandable up to 2,000 GB",
      bootTime:
        "A couple of seconds on a warm machine; about two minutes when a new machine must be allocated",
      networkIsolation:
        "Each sandbox is a machine of its own. Outbound traffic is open except SMTP ports 25, 465 and 587 and IRC port 6667; the cloud metadata service, private address ranges and other machines cannot be reached from inside, and inbound access exists only through Fluid's own exec, shell, SSH, copy and port channels. The machine holds no cloud credentials, and checkpoints are encrypted with a per-job key before storage.",
      operatingSystems: [
        "Ubuntu 24.04 (PyTorch and CUDA starters)",
        "Debian 13 and Debian 12 starters",
        "Any public linux/amd64 image built on glibc 2.17 or newer",
      ],
    },
    overview:
      "Fluid Sandboxes is the GPU-shaped member of the persistent-sandbox family: the unit is a whole T4 machine with root and SSH rather than a container, and the feature that matters is that a pause carries GPU memory. A training loop, a fine-tune or a model server can be frozen with its CUDA allocations intact, resumed on the same machine in under two seconds for a small footprint, or brought back onto a different free machine from storage when the kept machine has been released. Snapshots, rollback and fork are built on the same mechanism: a fork copies a running sandbox, giving each copy its own machine and its own 60-second minimum, and the vendor measured a fork of 8 GB of state at 12.1 seconds until the copy answered. The launch is deliberately narrow. T4 is the only GPU, one per sandbox, 8 vCPU and 16 GB of RAM are fixed, only AWS us-west-2 is served, and there are no volumes, no outbound rules, no public port URLs and no HTTP API or Python SDK for sandboxes yet; the CLI, its --json output and the MCP server are the programmatic surface, while the REST API covers jobs. There is also a hard workspace ceiling of 10 T4 sandboxes and 10 starts a minute. Read the limits page before designing around it: processes using CUDA unified memory or inter-process GPU memory cannot be carried through a pause and are explicitly left behind and named. Use it when the workload is an agent that needs a real NVIDIA GPU and a shell on the same machine for hours at a time, and use Fluid Jobs, the separate spot-GPU job product, when the work is a batch Python run instead.",
    keyFeatures: [
      "A dedicated NVIDIA T4 with 16 GB of GPU memory, never shared",
      "Root and SSH on an Ubuntu or Debian machine, or any public glibc image",
      "Pause keeps processes, GPU memory and files; resume in seconds on a kept machine",
      "Snapshot, roll back and fork a running sandbox into independent copies",
      "1.8 s resume and 12.1 s fork for 8 GB of state (vendor measurement, 13 December 2026)",
      "Idle pause after 15 minutes, with an adjustable idle timeout",
      "CLI, sandbox MCP tools and a REST API for jobs, all with JSON output",
      "Coding agents can create and drive sandboxes through Fluid's MCP server",
      "Outbound internet open except SMTP; metadata and private ranges blocked",
      "Per-second billing at $1.00 an hour with a 60-second minimum per allocation",
    ],
    sampleCode: {
      language: "bash",
      filename: "fluid-sandbox.sh",
      code: `curl -fsSL https://api.fluid.sh/install.sh | sh
fluid login
fluid sandbox create --name lab
fluid sandbox exec lab -- nvidia-smi
fluid sandbox snapshot lab --name warm
fluid sandbox fork lab --name lab-copy
fluid sandbox pause lab`,
    },
    openSource: false,
    featured: false,
    rating: 3.8,
    status: "beta",
    alternatives: ["modal", "runpod", "e2b"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "idle-bill-guide"],
    createdAt: "2026-12-19",
    updatedAt: "2026-12-19",
  },
  {
    id: "blazebox",
    slug: "blazebox",
    name: "BlazeBox",
    description:
      "E2E Networks' agent sandboxes: one independent microVM with its own kernel per sandbox, started warm from a memory snapshot, speaking OpenSandbox's own SDKs, CLI and MCP server, with outbound blocked by default and keys kept out of the sandbox.",
    logo: "BB",
    logoBg: "#1A0B05",
    logoTextColor: "#FB923C",
    website: "https://blazebox.ai/",
    documentation: "https://blazebox.ai/docs",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "MicroVM", "Code Sandbox"],
    compliance: ["ISO 27001", "SOC 2"],
    runtime: {
      firecracker: null,
      docker: null,
      gvisor: null,
      other: [
        "Each sandbox is an independent microVM with its own kernel; the docs do not name the underlying VMM",
        "Sandboxes start warm from a template's memory snapshot, and pausing keeps memory and disk",
        "BlazeBox serves OpenSandbox's published API, so the Python, TypeScript, Java/Kotlin, C# and Go SDKs, the osb CLI and the MCP server are OpenSandbox's own",
        "Every port inside a sandbox gets its own BlazeBox URL for HTTP, server-sent events and WebSockets",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: null,
      fork: null,
      gpu: null,
      desktop: false,
      mobile: false,
      browser: null,
      egressControl: true,
      autoSleep: null,
      api: true,
      sdk: true,
      cli: true,
      mcp: true,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "usage_metered",
      pauseRetains: "memory",
      resumeTime:
        "359 ms from resume request to running commands, and 108 ms to start, measured through the public API",
      sessionLimit:
        "Each sandbox is created with a timeout; when it runs out the sandbox is deleted",
    },
    pricing: {
      model: ["Pay as you go"],
      freeTier: false,
      pricingUrl: "https://blazebox.ai/pricing",
      verifiedAt: "2026-12-19",
      costSummary:
        "Billed per second with no monthly fee. Running rates in USD: Extra small (1 vCPU, 1 GiB RAM, 1 GiB disk) $0.05994/hour, Small (1 vCPU, 2 GiB, 2 GiB) $0.07466/hour, Medium (2 vCPU, 4 GiB, 2 GiB) $0.1492/hour and Large (4 vCPU, 8 GiB, 2 GiB) $0.2982/hour. A paused sandbox pays only for its disk, $0.000144/hour, and the first 1 GiB of disk is free, with $0.1051 per GiB-month above that. INR prices are also listed and exclude 18% GST.",
      billingUnit: "per second while running, plus disk while paused",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "4 vCPU on the Large size",
      maxRam: "8 GiB on the Large size",
      storageLimit: "2 GiB per sandbox on the Small, Medium and Large sizes; first 1 GiB free",
      bootTime: "108 ms to start and 359 ms to resume, measured through the public API",
      networkIsolation:
        "Every sandbox is its own microVM with its own kernel and no public IP. Outbound traffic is blocked by default and can be allowed by domain, wildcard domain or IP address, with rules changeable while the sandbox runs. OpenSandbox's Credential Vault adds API keys to approved outbound requests, so sandbox code never holds them. A deleted sandbox is removed within a second or two and cannot be restored.",
      operatingSystems: ["Linux microVM (OpenSandbox templates)"],
    },
    overview:
      "BlazeBox is a hosted implementation of the OpenSandbox API rather than a new SDK: you point OpenSandbox's Python, TypeScript, Java/Kotlin, C# or Go client, the osb command line or its MCP server at api-in.blazebox.ai with a project key, and the same code moves to another OpenSandbox server, including one you run, by changing the address, the key and the template IDs. That is an unusually clean exit story for a proprietary sandbox cloud. Underneath, each sandbox is an independent microVM with its own kernel and no public IP, started warm from a template's memory snapshot; pausing keeps memory and disk and drops compute billing to disk only, and resuming carries on with running processes intact. The network defaults suit untrusted agent code: outbound is closed until you allow destinations, and the Credential Vault injects keys into approved requests outside the sandbox. The vendor measured 108 ms to start and 359 ms to resume through the public API. The constraints are geographic and product-shaped: sandboxes run in India on E2E Networks' own servers, sizes top out at 4 vCPU and 8 GiB with a 2 GiB disk, there is no GPU, no user-facing snapshot or fork, and a sandbox is deleted when its timeout expires. E2E holds ISO 27001 certification and a SOC 2 report, and states that staff do not open customer sandboxes.",
    keyFeatures: [
      "One independent microVM with its own kernel per sandbox",
      "No public IP; outbound blocked by default, allowed by domain, wildcard or IP",
      "Credential Vault keeps API keys outside the sandbox",
      "Warm starts from a memory snapshot: 108 ms start, 359 ms resume",
      "Pause keeps memory and disk and bills only the disk",
      "OpenSandbox SDKs for Python, TypeScript, Java/Kotlin, C# and Go, plus osb CLI and MCP",
      "A per-port URL for HTTP, server-sent events and WebSockets",
      "Per-second billing with the first GiB of disk free",
      "Runs on E2E Networks' own servers in India",
      "E2E holds ISO 27001 certification and a SOC 2 report",
    ],
    sampleCode: {
      language: "bash",
      filename: "blazebox-quickstart.sh",
      code: `pip install opensandbox-cli
osb config init
osb config set connection.api_key bbin_...
osb config set connection.domain api-in.blazebox.ai
osb config set connection.protocol https
osb sandbox create --template btpl_... -t 10m --ready-timeout 2m
osb command run '<sandbox id>' -- python3 -c 'print(6 * 7)'
osb sandbox kill '<sandbox id>'`,
    },
    openSource: false,
    featured: false,
    rating: 4.2,
    status: "active",
    alternatives: ["e2b", "opensandbox", "daytona"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "egress-and-credential-isolation",
      "firecracker-vs-docker-vs-gvisor",
    ],
    createdAt: "2026-12-19",
    updatedAt: "2026-12-19",
  },
  {
    id: "testmu-embody",
    slug: "testmu-embody",
    name: "TestMu Embody",
    description:
      "TestMu AI's agent sandbox: Linux and macOS desktops, real iPhones and Android phones, the iOS Simulator and an Android emulator behind one hosted MCP server, leased by the minute and wiped after every lease.",
    logo: "TE",
    logoBg: "#0B1020",
    logoTextColor: "#A78BFA",
    website: "https://www.testmuai.com/embody/",
    documentation: "https://github.com/LambdaTest/embody#readme",
    github: "https://github.com/LambdaTest/embody",
    githubStars: 111,
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Mobile", "Cloud Desktop"],
    compliance: ["SOC 2 Type II", "ISO 27001"],
    runtime: {
      firecracker: null,
      docker: null,
      gvisor: null,
      other: [
        "Six machine templates: a Linux desktop VM, a macOS VM with Xcode, the iOS Simulator inside a macOS VM, an Android emulator, a real iPhone and a real Android phone",
        "One hosted MCP server over Streamable HTTP exposes the same five-tool loop (lease, look, act, wait, release) on every machine type",
        "Each lease gets its own machine, and the machine is wiped before the next agent gets it",
        "A separate browser skill connects Playwright or Puppeteer to cloud Chrome over CDP without the MCP server",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: false,
      fork: false,
      gpu: null,
      desktop: true,
      mobile: true,
      browser: true,
      egressControl: null,
      autoSleep: null,
      api: null,
      sdk: false,
      cli: true,
      mcp: true,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "usage_metered",
      pauseRetains: "none",
      resumeTime:
        "Leases are created rather than resumed; the emulator and simulator are ready in seconds, and lease creation waits up to 45 seconds",
      sessionLimit:
        "Lease TTL is 30 minutes by default and 60 seconds to 6 hours; the idle timeout is 10 minutes by default; free accounts cap leases at 30 minutes and paid plans at 2, 4 or 6 hours",
    },
    pricing: {
      model: ["Free Tier", "Subscription"],
      freeTier: true,
      pricingUrl: "https://www.testmuai.com/embody/",
      verifiedAt: "2026-12-19",
      costSummary:
        "Priced in credits per leased minute. Free: 500 credits once with no card, 1 parallel session, 30-minute sessions, older Macs plus simulator, emulator and Linux. Starter $9 a month ($7 billed annually) for 1,000 credits, 2 parallel sessions and 2-hour sessions; Builder $49 ($39) for 5,500 credits, 5 parallel and 4 hours; Team $149 ($119) for 20,000 credits, 20 parallel and 6 hours; Enterprise is quote-only. Top-ups are allowed on every paid plan, and releasing a machine stops its credits. The marketing page and the repository's trial guide disagree on the no-account trial allowance, stating 500 and 100 credits respectively for a 60-minute capped trial, so treat the trial size as provisional.",
      billingUnit: "per minute of a leased machine, prepaid in credits",
      transparency: "official_verified",
    },
    techSpecs: {
      bootTime:
        "Emulator and simulator are ready in seconds; lease creation and polling wait up to 45 seconds per call",
      networkIsolation:
        "Each lease gets its own machine behind a per-lease token, and another user's lease reads as not found on every tool and resource. Release ends access and a phone is wiped or a VM replaced. Each lease has a network rate limit and an internet quota set by the plan, and acceptable-use rules block shell or root access on phones, device-management changes, internal hosts and network scanning. Screenshots, UI trees and file content are not logged or stored by the MCP server.",
      operatingSystems: [
        "Ubuntu Linux desktop VM",
        "macOS VM with Xcode and the iOS Simulator",
        "Android emulator",
        "real iPhone",
        "real Android phone",
      ],
    },
    overview:
      "TestMu Embody is the answer to a specific gap in the agent-sandbox market: most sandboxes are a Linux shell, and some jobs need a Mac, a real iPhone or a real Android phone. Embody leases all of them through one hosted MCP server, so Claude Code, Cursor, Codex, VS Code or any Streamable HTTP client can ask for the machine the task needs, see the screen, tap and type, run commands on desktops and emulators, install builds, read device logs and release the lease. The loop is consistent across machine types, which is the real product: an agent does not need different integrations for a simulator and a physical phone. The phones come from TestMu AI's shared device pool and can queue, while the emulator and simulator start fastest; every lease is wiped before reuse, and a lease is billed per minute from ready, including idle time, with a 10-minute idle timeout as an orphan guard. The repository is Apache-2.0 for documentation and skill files only; the service is proprietary and billed in credits. It is a separate product from the existing Testmu AI Browser Cloud listing in this catalog: Browser Cloud sells a real Chrome session and does not run code the agent writes, while Embody sells whole desktops, phones, simulators and emulators plus an optional cloud Chrome skill. Pricing and access are documented per plan, with free accounts capped at 30-minute leases.",
    keyFeatures: [
      "Linux and macOS desktops, real iPhones and Android phones in one sandbox product",
      "iOS Simulator and Android emulator templates for fast iteration",
      "One hosted MCP server over Streamable HTTP for every machine type",
      "Same five-tool lease, look, act, wait and release loop everywhere",
      "Agents can start a 60-minute trial without an account, after asking the user",
      "Machines wiped after every lease",
      "Real phones taken from TestMu AI's shared pool, with queueing",
      "Exec, file transfer, app upload and control, device logs and screen recording",
      "Credits per minute, with $9, $49 and $149 monthly plans",
      "Docs and skill files Apache-2.0 on GitHub",
    ],
    sampleCode: {
      language: "bash",
      filename: "embody-mcp.sh",
      code: `claude mcp add --transport http embody https://embody-mcp.lambdatest.com/mcp
# then in Claude Code: /mcp -> embody -> Authenticate
# tools: lease_create, lease_get, look, act, wait_for, exec,
# file_transfer, app_upload, app_control, device_logs, lease_release`,
    },
    openSource: false,
    featured: false,
    rating: 4,
    status: "active",
    alternatives: ["orgo", "e2b", "testmu-ai-browser-cloud"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "desktop-environments-guide"],
    createdAt: "2026-12-19",
    updatedAt: "2026-12-19",
  },
  {
    id: "house-dev",
    slug: "house-dev",
    name: "house.dev",
    description:
      "A cloud VM per AI agent, driven entirely from a JSON-capable CLI: Ubuntu 24.04 with nine coding agents, Docker, Chrome and a desktop preinstalled, per-second billing from $0.018 an hour, free while stopped, with snapshots, forks and an AI key proxy.",
    logo: "HD",
    logoBg: "#111827",
    logoTextColor: "#FBBF24",
    website: "https://house.dev/",
    documentation: "https://docs.house.dev",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Cloud Computer", "Desktop Sandbox"],
    runtime: {
      firecracker: null,
      docker: true,
      gvisor: null,
      other: [
        "Each house is its own VM with its own kernel, disk, private IP address and hostname; the hypervisor is not named in the docs",
        "tuned-ubuntu-v5 image: Ubuntu 24.04.5 LTS, Linux 6.8, Docker 29.10.1 with BuildKit, Chrome 158 and nine coding agents",
        "Up to 4,096 processes per house, whatever its size",
        "A desktop and Chrome are viewable in the browser through expiring links",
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
      gpu: null,
      desktop: true,
      mobile: false,
      browser: true,
      egressControl: true,
      autoSleep: true,
      api: true,
      sdk: false,
      cli: true,
      mcp: false,
      webhook: true,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      resumeTime: "Not published; the homepage says a house starts in about a second",
      sessionLimit:
        "Auto-stop one hour after start or resume by default, with --ttl up to 30 days or --no-auto-stop; a stopped house keeps its disk for at least 14 days",
    },
    pricing: {
      model: ["Free Tier", "Subscription", "Pay as you go"],
      freeTier: true,
      pricingUrl: "https://house.dev/pricing",
      verifiedAt: "2026-12-19",
      costSummary:
        "A running house bills by the second at its size's price: small (2 vCPU, 4 GiB, 55 GB) $0.018/hour, default (4 vCPU, 8 GiB, 55 GB) $0.036/hour, large (8 vCPU, 16 GiB, 115 GB) $0.072/hour and xlarge (16 vCPU, 32 GiB, 255 GB) $0.20/hour. A stopped house costs nothing and its disk is kept for at least 14 days. Every account gets 2 free hours on a small house without a card; adding a card starts a one-time 7-day trial with 25 hours on any size. Plans Street $20 (10 houses at once), Village $100 (100) and Town $500 (500) are returned in full as monthly credit, which rolls over once; usage past the credit comes from a prepaid wallet. Each start past a plan's included allowance costs one hour of the house's size, extra snapshots cost $0.04 per GB per month after 24 hours, and the AI key proxy costs $1.00 per UTC day plus $1.00 per 1,000 requests.",
      billingUnit: "per second while running; stopped houses are free",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "16 vCPU on the xlarge size",
      maxRam: "32 GiB on the xlarge size",
      storageLimit: "255 GB on the xlarge size; 55 GB on small and default",
      bootTime: "About a second, as stated on the homepage",
      networkIsolation:
        "Each house is its own VM with its own kernel, private IP address and hostname. Ports are private by default: a share link carries a token and a browser without it gets 401. The site states that egress is restricted to an allowlist of hosts the account allows. The AI key proxy gives each house an Anthropic or OpenAI placeholder that works only while it runs, keeping the real keys out of the VM.",
      operatingSystems: ["Ubuntu 24.04.5 LTS (tuned-ubuntu-v5)"],
    },
    overview:
      "house.dev is built around a single agent-friendly primitive: a house is a whole Ubuntu VM that an agent can create, exec in, share a port from, snapshot, fork and stop, entirely through a CLI that prints JSON when a program reads its output. The image is unusually complete for a sandbox: Ubuntu 24.04.5 with Docker and BuildKit, Chrome, nine coding agents including Codex, OpenCode, Hermes and Kimi Code, and most common language toolchains, so an agent can start working without a provisioning step. The design choices all point at unattended work. Auto-stop fires an hour after start unless a TTL is set, the AI key proxy keeps real provider keys on house.dev's side, ports are private by default with tokenized links, and every command is recorded in house history. Sizes run from 2 vCPU and 4 GiB at $0.018 an hour to 16 vCPU and 32 GiB at $0.20, billed by the second, and a stopped house is free with its disk kept for at least 14 days. Snapshots and disk forks cover parallel runs, and the docs are candid that some sizes do not run yet. Note what is not claimed: the hypervisor is not named, the site says SOC 2 Type I compliance rather than a Type II report, and the egress allowlist is stated on the marketing site rather than documented as a configurable API in the CLI reference. It is young software with a fast-moving CLI surface, but the per-second economics and the depth of the image make it a strong fit for agents running long, parallel jobs.",
    keyFeatures: [
      "One VM per agent with its own kernel, disk, private IP and hostname",
      "Ubuntu 24.04.5 image with Docker, Chrome, a desktop and nine coding agents",
      "Everything drivable from the house CLI, with JSON output for programs",
      "Per-second billing from $0.018 an hour; stopped houses cost nothing",
      "Snapshots and disk forks for parallel runs, with a family history",
      "Auto-stop after one hour by default, TTL up to 30 days",
      "AI key proxy keeps real Anthropic and OpenAI keys out of the VM",
      "Private ports with tokenized links and onhouse.dev HTTPS URLs",
      "Signed webhooks for house, command, agent and snapshot events",
      "2 free hours without a card and a 7-day, 25-hour trial with a card",
    ],
    sampleCode: {
      language: "bash",
      filename: "house-quickstart.sh",
      code: `curl -fsSL https://house.dev/install | sh
house login
house start --size default
house exec 247-maple-st 'uname -a'
house prompt 247-maple-st --cwd first-task "Make node --test pass."
house host 247-maple-st 3000
house stop 247-maple-st`,
    },
    openSource: false,
    featured: false,
    rating: 4.2,
    status: "active",
    alternatives: ["e2b", "exe-dev", "coder"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "idle-bill-guide", "desktop-environments-guide"],
    createdAt: "2026-12-19",
    updatedAt: "2026-12-19",
  },
  {
    id: "virtax",
    slug: "virtax",
    name: "virtax",
    description:
      "boxd's source-available virtualization platform: its own Rust VMM on KVM, machines from OCI images or UEFI boot, memory snapshots as composable 'points', live migration, and clustered storage and networking under one API.",
    logo: "VX",
    logoBg: "#0B1418",
    logoTextColor: "#67E8F9",
    website: "https://virtax.dev/",
    documentation: "https://docs.virtax.dev",
    github: "https://github.com/boxd-sh/virtax",
    githubStars: 323,
    productType: "source_available",
    categories: ["MicroVM", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Its own VMM written in Rust on KVM; a machine starts from an OCI image like a container or boots its own operating system through UEFI",
        "A point captures a running machine's memory, processors, devices and disks; new machines start from a point in under 0.1 s",
        "Clustered control plane with Raft, NVMe over TCP shared storage, live migration, hibernate and wake, and eBPF networks with per-device egress rules",
        "Four primitives: machine, disk, network and point, composed through the vx CLI, TypeScript and Rust SDKs, or the gRPC control API",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: null,
      desktop: null,
      mobile: false,
      browser: null,
      egressControl: true,
      autoSleep: true,
      api: true,
      sdk: true,
      cli: true,
      mcp: false,
      webhook: null,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "memory",
      resumeTime:
        "Pause and resume 5.4 ms; wake from hibernation 0.093 s for a 2 GiB machine and 0.637 s for 8 GiB; start from a point 0.087 s (vendor benchmarks, December 2026)",
      sessionLimit: "No fixed lifetime; hibernate and wake or move machines between workers",
    },
    pricing: {
      model: ["Free Tier", "Subscription"],
      freeTier: true,
      pricingUrl: "https://virtax.dev/pricing",
      verifiedAt: "2026-12-19",
      costSummary:
        "Source-available with no per-VM fee. The Community license costs $0 per worker vCPU per month for individuals, homelabs, research, non-profits, schools, government institutions and companies under 25 people and $10M revenue, and a cluster runs without a key. Commercial licenses start at $25 per worker vCPU per month and fall per vCPU as the cluster grows; Custom covers large fleets. A vCPU is one CPU thread on a worker, not a vCPU assigned to a machine. Any company may evaluate it for 30 days, not in production, and you pay for your own servers and support separately.",
      billingUnit: "per worker vCPU per month, or free under the Community terms",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "Set per machine; the docs publish no ceiling",
      maxRam: "Bounded by worker memory and overcommit policy",
      storageLimit: "Disks live in the cluster's NVMe over TCP pool; no published quota",
      bootTime:
        "Cold boot from an OCI image 0.685 s; start from a point 0.087 s; EFI boot of Debian 12 11.6 s (vendor benchmarks)",
      networkIsolation:
        "A network is a set of machines that reach each other and nothing else. Egress rules act as an outbound firewall per net device, public ports and hosts admit only what you allow, and a node guard keeps VMs from reaching cluster workers, ingress and control nodes while the nodes can still reach the VMs. Live migration keeps addresses and open connections.",
      operatingSystems: [
        "Linux (OCI images or cloud images)",
        "Any OS booted through UEFI, including Windows",
      ],
    },
    overview:
      "virtax is boxd's lower-level bet: a virtualization platform you install on your own Debian-based servers, built around four primitives and one API. A machine is a VM with its own kernel; a disk is block storage that outlives machines and can be copied instantly with copy-on-write; a network is an isolated segment with an egress firewall; and a point is a snapshot that includes memory, from which any number of warm clones start. That last primitive is the interesting one for agent infrastructure: prepare a machine with the agent's tools, capture a point, and give each task a clone that resumes in about 0.1 seconds with the parent's memory. The cluster side is more than a single-node runtime. A Raft control plane places machines across workers, disks and memory live in an NVMe over TCP pool, machines hibernate and wake on another worker or migrate live with a pause in the tens of milliseconds, and eBPF carries networking and ingress. The vx CLI, TypeScript and Rust SDKs and the gRPC API all drive the same operations, and OpenTelemetry, backups and worker-drain runbooks are documented. Licensing is the part to read carefully: the core is PolyForm Noncommercial with a small-company exception, the edge and SDKs are Apache-2.0, and the kernel module is GPL-2.0-only. It is a separate platform from the existing boxd self-host listing rather than an update to it: boxd installs a managed sandbox product into your cloud, while virtax is a general virtualization substrate you compose yourself.",
    keyFeatures: [
      "Own Rust VMM on KVM, with OCI-image and UEFI boot",
      "Points: snapshots that include memory, cloned in under 0.1 s",
      "Fork running machines, roll back and template from points",
      "Live migration and hibernate/wake across workers",
      "Raft control plane with NVMe over TCP shared storage",
      "eBPF networks, ingress and per-device egress rules",
      "vx CLI, TypeScript and Rust SDKs, gRPC control API",
      "OpenTelemetry metrics, traces and logs, plus backup and drain runbooks",
      "Community license free for small companies, homelabs and research",
      "Source-available core with Apache-2.0 edge and SDKs",
    ],
    sampleCode: {
      language: "typescript",
      filename: "virtax-agent-sandbox.ts",
      code: `import { connect } from "virtax";

const client = await connect();
const tools = await client.machine.create({
  name: "agent tools",
  from: await client.image.oci("registry.example.com/agent:1.4"),
});
const point = await client.machine.capture(tools, { name: "warm" });
const sandbox = await client.machine.create({
  name: "task 42",
  from: await client.image.point(point),
});`,
    },
    openSource: false,
    featured: false,
    rating: 4.3,
    status: "active",
    alternatives: ["firecracker", "cloud-hypervisor", "boxd"],
    relatedGuideIds: [
      "firecracker-vs-docker-vs-gvisor",
      "self-hosted-vs-cloud",
      "how-to-build-agent-environment",
    ],
    createdAt: "2026-12-19",
    updatedAt: "2026-12-19",
  },
  {
    id: "lyngvi",
    slug: "lyngvi",
    name: "Lyngvi",
    description:
      "MIT-licensed, host-run sandbox for autonomous coding agents: one unprivileged Podman container per conversation with no default route, a blocklist-first allowlisting proxy, a fresh .git in an isolated volume, a secrets gateway and human-approved patch delivery.",
    logo: "LY",
    logoBg: "#101418",
    logoTextColor: "#4ADE80",
    website: "https://lyngvi.skaperiet.no/",
    documentation: "https://github.com/joachimhs/lyngvi#readme",
    github: "https://github.com/joachimhs/lyngvi",
    githubStars: 2,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: false,
      other: [
        "One Podman container per conversation on an internal network with no default route; every outbound connection goes through a Squid proxy",
        "The proxy evaluates an explicit blocklist of known exfiltration endpoints before an allowlist you own",
        "The session container runs with cap_drop ALL, no-new-privileges and your UID, with memory, CPU and PID limits",
        "A fresh .git lives in an isolated Podman volume; only the attachments directory is mounted from the host, read-only",
        "A read-only gateway sidecar holds internal-system tokens, so the agent sees a hostname and never a secret",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: null,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: false,
      sdk: false,
      cli: true,
      mcp: false,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      sessionLimit:
        "No vendor limit; a container exists per conversation and lives on the host you run",
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/joachimhs/lyngvi/blob/main/LICENSE",
      verifiedAt: "2026-12-19",
      costSummary:
        "MIT and free to self-host. You pay for the macOS or Linux host, its Podman runtime and whatever agent subscription, API key or local model you use. There is no hosted plan, licence fee or usage meter.",
      billingUnit: "your own infrastructure",
      transparency: "official_verified",
    },
    techSpecs: {
      bootTime: "Not published",
      networkIsolation:
        "The session container has no default route: unknown hosts fail at the Squid proxy, not at a firewall. The proxy denies a bundled blocklist of request-capture and exfiltration services before consulting the allowlist, and anything matching neither is denied. The container drops all capabilities, sets no-new-privileges, runs as your UID rather than root and has memory, CPU and PID limits. Host git history, hooks, config, remotes and credential helpers are never mounted; the agent works in a copy with a fresh .git in its own volume. Internal-system credentials live in a read-only gateway sidecar, and changes return as patches classified per file and reviewed before commit.",
      operatingSystems: ["macOS (JavaFX desktop app)", "Linux"],
    },
    overview:
      "Lyngvi is a security-first local sandbox for coding agents, and its four premises are unusually explicit: no direct network access, no access to your .git, secrets behind a gateway, and human-approved delivery. The agent works in a Podman container on an internal network with no default route, so egress is decided by a Squid proxy that checks a blocklist of known exfiltration endpoints before an allowlist you own. The container is locked down in the ways that matter on a shared host: all capabilities dropped, no-new-privileges, your UID, and memory, CPU and PID limits. The git attack surface is removed structurally rather than by policy, because the host repository is never mounted. When the agent finishes, changes come back as a patch, are classified per file on the host into apply, hold or reject, and are committed to a working branch; a push happens from your machine with your own credentials and never to main. The same core runs behind a JavaFX desktop app and a CLI, with built-in adapters for Claude Code, OpenCode and Antigravity and a config-file route for others, including local models through an OpenAI-compatible server. Nothing leaves the host: there is no hosted service and no account. The caveats are maturity and reach: the current release is 2.0.0-pre.3, the project has a single-digit star count, it needs Podman and a Squid/gateway stack on the host, and the isolation boundary is a hardened container rather than a VM. It is a strong fit for a developer who wants to run an agent unattended on a repository they care about without giving it their machine.",
    keyFeatures: [
      "One unprivileged Podman container per conversation",
      "No default route; egress only through a Squid allowlist with a blocklist checked first",
      "Host .git is never mounted; the agent gets a fresh .git in an isolated volume",
      "cap_drop ALL, no-new-privileges, your UID, and memory, CPU and PID limits",
      "Read-only gateway sidecar keeps internal-system tokens out of the container",
      "Per-file apply, hold or reject review before anything is committed",
      "Push from the host with your own credentials, never to main",
      "Built-in adapters for Claude Code, OpenCode and Antigravity",
      "JavaFX desktop app and a CLI over the same core",
      "MIT licensed; every component runs on your own machine",
    ],
    sampleCode: {
      language: "bash",
      filename: "lyngvi-first-run.sh",
      code: `./setup.sh --sandbox ~/sandboxes/shop init --repo ~/src/shop
./setup.sh build && ./setup.sh up
./setup.sh session new --title "Fix the login redirect" --preset dev
echo "Find and fix the login redirect bug" | ./setup.sh session ask 7f3a2c
./setup.sh session review 7f3a2c
./setup.sh session apply 7f3a2c --branch agent/fix-login`,
    },
    openSource: true,
    featured: false,
    rating: 3.6,
    status: "beta",
    alternatives: ["agent-box", "docker-sandboxes", "openborg"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "egress-and-credential-isolation",
      "self-hosted-vs-cloud",
    ],
    createdAt: "2026-12-19",
    updatedAt: "2026-12-19",
  },
  {
    id: "prison",
    slug: "prison",
    name: "Prison",
    description:
      "Apache-2.0 CLI that runs coding agents in isolated per-project micro-VMs, using Apple Virtualization.framework on macOS and Firecracker on Linux, with a secrets proxy, per-project egress rules, checkpoints and bundled agent adapters.",
    logo: "PR",
    logoBg: "#15121C",
    logoTextColor: "#C4B5FD",
    website: "https://github.com/gjazali/prison",
    documentation: "https://github.com/gjazali/prison#readme",
    github: "https://github.com/gjazali/prison",
    githubStars: 2,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "Self-hosted", "MicroVM"],
    runtime: {
      firecracker: true,
      docker: false,
      gvisor: false,
      other: [
        "Apple Virtualization.framework on macOS through the prison-vz helper, with virtiofs for mounts and virtio-vsock for the broker and port forwarding",
        "Firecracker on Linux with KVM, plus a BuildKit builder for on-demand guest images",
        "One micro-VM per project rather than per conversation",
        "Bundled Inmates for Claude Code, Codex, Antigravity, Cursor, GitHub Copilot, Kiro and OpenCode, with a plugin system for others",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: false,
      sdk: false,
      cli: true,
      mcp: false,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      sessionLimit:
        "No published limit; a box runs until prison down, and its state directory is kept until prison rm --state",
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/gjazali/prison/blob/main/LICENSE",
      verifiedAt: "2026-12-19",
      costSummary:
        "Apache-2.0 and free to self-host. You pay for the macOS or Linux host and for your agent subscription or API key. There is no hosted service, licence fee or usage meter.",
      billingUnit: "your own infrastructure",
      transparency: "official_verified",
    },
    techSpecs: {
      bootTime: "Not published",
      networkIsolation:
        "Each project gets its own micro-VM, with Apple Virtualization.framework on macOS and Firecracker on Linux. Egress is an explicit per-project host allowlist in prison.toml, and the file must be re-trusted with prison trust after every edit because it is also mounted into the box. A dedicated secrets manager terminates TLS with per-host certificates restricted by X.509 name constraints and injects credentials into approved requests, so processes inside never read them. sudo is off by default, and .git/hooks and .git/config are mounted read-only.",
      operatingSystems: ["macOS on Apple silicon", "Linux x86_64 and arm64"],
    },
    overview:
      "Prison takes the local-agent-sandbox idea and makes the boundary a real VM on both desktop platforms: Apple Virtualization.framework on Apple silicon, Firecracker on Linux, one micro-VM per project. That matters because the thing being contained is an interactive coding agent with a shell, and a VM boundary is stronger than a container sharing the host kernel. The ergonomics are deliberately terminal-first. prison up builds and starts a box, prison shell opens it, prison claude (or codex, agy, cursor, copilot, kiro, opencode) runs an agent inside it, and prison list, down and rm manage boxes and their state directories. A per-project prison.toml controls which Inmates are installed, published ports, shadowed directories, setup commands, checkpoint ignores, egress hostnames and required secrets; because the file is mounted into the box, Prison ignores it until prison trust re-approves the current contents. The security details are thoughtful: the secrets manager issues per-host certificates with X.509 name constraints rather than one broad MITM root, .git/hooks and .git/config are read-only, sudo is disabled by default, and checkpoints protect against destructive edits and history rewrites with a host-side backup of referenced commits. The caveats are maturity and reach: the project is weeks old with a single-digit star count, the architecture and Inmate-writing documentation are still to be published, Linux needs KVM, Firecracker, BuildKit and nfs-kernel-server, and it is macOS or Linux only. It is the closest open-source analogue to Docker Sandboxes for developers who want micro-VM isolation with their existing agent subscriptions.",
    keyFeatures: [
      "One micro-VM per project, not per container",
      "Apple Virtualization.framework on macOS and Firecracker on Linux",
      "Bundled agents: Claude Code, Codex, Antigravity, Cursor, Copilot, Kiro and OpenCode",
      "Per-project egress allowlist with a re-trust step after edits",
      "Secrets manager with per-host CAs and TLS injection",
      "sudo disabled by default; .git hooks and config mounted read-only",
      "Automatic and manual checkpoints with diff, restore and back/forward",
      "Ecosystem detector proposes setup, shadow and egress rules",
      "Homebrew, APT or source installs",
      "Apache-2.0, fully local, no sign-in or telemetry",
    ],
    sampleCode: {
      language: "bash",
      filename: "prison-quickstart.sh",
      code: `brew install gjazali/tap/prison
cd ~/src/my-project
prison config init
prison up
prison claude
prison shell
prison checkpoint take --label before-refactor
prison down`,
    },
    openSource: true,
    featured: false,
    rating: 3.6,
    status: "active",
    alternatives: ["docker-sandboxes", "agent-box", "lyngvi"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "egress-and-credential-isolation",
      "sandbox-escapes-guide",
    ],
    createdAt: "2026-12-19",
    updatedAt: "2026-12-19",
  },
  {
    id: "shedix",
    slug: "shedix",
    name: "shedix",
    description:
      "Cloud Linux machines for coding agents, sold in hours: a whole Ubuntu 24.04 machine with root, Docker, Claude Code and Codex per machine, an isolated network with only SSH inbound, and sleep that is free and keeps every file.",
    logo: "SX",
    logoBg: "#0A0F14",
    logoTextColor: "#5EEAD4",
    website: "https://shedix.dev/",
    documentation: "https://shedix.dev/docs",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Cloud Computer", "Code Sandbox"],
    runtime: {
      firecracker: null,
      docker: true,
      gvisor: false,
      other: [
        "Every machine is its own VM with its own disk, not a container sharing a kernel",
        "Ubuntu 24.04 with root, Docker, Claude Code and Codex, VS Code in the browser and a web terminal",
        "Machines sit on an isolated network: traffic between machines is dropped in both directions, only SSH is inbound, and outbound is open",
        "Machines sleep after an hour without use; sleep is free and keeps every file",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: null,
      fork: true,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: true,
      egressControl: false,
      autoSleep: true,
      api: true,
      sdk: false,
      cli: true,
      mcp: false,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      resumeTime:
        "Started within an hour of sleeping, a machine picks up exactly where it left off, running programs included; later starts restore files and restart servers and agent conversations, with no latency published",
      sessionLimit:
        "A machine sleeps after an hour without use; a machine left asleep for 30 days is deleted after two emails",
    },
    pricing: {
      model: ["Subscription", "Pay as you go"],
      freeTier: true,
      pricingUrl: "https://shedix.dev/pricing",
      verifiedAt: "2026-12-19",
      costSummary:
        "Sold in hours, counted by the second while a machine runs. Starter is $7 a month for 75 hours, Builder $21 for 250 hours and Pro $39 for 480 hours; extra hours cost $0.105, $0.096 and $0.09. Without a plan, hours are $0.105 each. The first 12 hours are free. An S machine (2 vCPU, 4 GB RAM, 30 GB disk) uses one hour per hour it runs, M (4 vCPU, 8 GB, 45 GB) two, L (8 vCPU, 16 GB, 60 GB) four and XL (16 vCPU, 32 GB, 75 GB) eight, with a one-minute minimum per start. Sleep is free; extra disk uses two minutes of hours per hour asleep, and egress beyond the first 10 GB a month uses one hour per GB.",
      billingUnit: "hours of machine time, by the second",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "16 vCPU on XL",
      maxRam: "32 GB on XL",
      storageLimit: "75 GB on XL; custom machines from 30 to 500 GB",
      bootTime: "Not published",
      networkIsolation:
        "Each machine is its own VM with its own disk and an isolated network. Traffic between machines is dropped in both directions, including within one account. Inbound is SSH only, with keys rather than passwords; outbound is open so agents can install packages and call APIs. Web terminal and VS Code links are encrypted and at random addresses, preview links are public on purpose, and API tokens are stored as SHA-256 hashes. Agent sign-ins stay in the machine's home folder and are never read, stored or proxied.",
      operatingSystems: [
        "Ubuntu 24.04",
        "Other free Linux images on plain machines (Debian, Rocky, AlmaLinux, CentOS, openSUSE)",
      ],
    },
    overview:
      "shedix sells a simple shape: one whole Ubuntu VM per coding agent, priced in hours rather than by the second, with sleep as the cost control. Each machine has root through sudo, Docker, Claude Code and Codex, VS Code in the browser and a web terminal, and the agent can drive it over curl and SSH through a published SKILL.md, so no client library is needed. The security model is spelled out in first-party docs: a VM rather than a container, an isolated network where machines cannot reach each other, SSH-only inbound, hashed tokens, and agent sign-ins left on the machine. The billing model is the most distinctive part. Plans bundle hours that reset monthly, bought hours never expire, only running time counts, and a machine that sleeps uses nothing while keeping its files; within an hour a resume even brings back running programs, and after that servers and agent conversations restart. Sizes scale linearly in hours rather than dollars: an M uses two hours per running hour and an XL eight, with a one-minute minimum per start. The caveats are access and maturity: shedix is in beta and letting people in from a waitlist, machines run in the United States, the product is a proprietary service with no public repository for the platform itself, and its capacity is meant for one agent per machine rather than large fleets. It fits developers who want an always-available, VM-isolated box for Claude Code or Codex and would rather pay a predictable monthly hours bundle than a per-second cloud bill.",
    keyFeatures: [
      "A whole Ubuntu 24.04 VM with root, Docker, Claude Code and Codex per machine",
      "Sleep after an hour without use; sleeping machines are free and keep every file",
      "Resume within an hour restores running programs, not just files",
      "Isolated network: machines cannot reach each other, only SSH is inbound",
      "VS Code in the browser, a web terminal and phone access",
      "API, CLI and agent skill over plain curl and SSH",
      "Plans from $7 a month for 75 hours, with bought hours that never expire",
      "Sizes from 2 vCPU and 4 GB to 16 vCPU and 32 GB, plus custom",
      "Copy or fork a machine, sign-ins included",
      "12 free hours without a card",
    ],
    sampleCode: {
      language: "bash",
      filename: "shedix-create.sh",
      code: `curl -fsSL https://shedix.dev/api/machines -X POST \\
  -H "Authorization: Bearer $SHEDIX_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d "{\\"size\\": \\"m\\", \\"stack\\": \\"web\\", \\"project\\": \\"acme/web\\"}"
# then: ssh into the returned IP, or run a coding agent there
# agents: teach them with https://shedix.dev/SKILL.md`,
    },
    openSource: false,
    featured: false,
    rating: 3.7,
    status: "beta",
    alternatives: ["exe-dev", "boxd", "coder"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "idle-bill-guide", "self-hosted-vs-cloud"],
    createdAt: "2026-12-19",
    updatedAt: "2026-12-19",
  },
  {
    id: "pc-place",
    slug: "pc-place",
    name: "PC Place",
    description:
      "Always-on Linux computers for AI agents: one KVM virtual machine per PC with its own kernel, root, systemd, Docker, an XFCE desktop and Google Chrome, E2B's and Daytona's SDKs answering unchanged, and per-PC internet controls, billed by the minute up to a monthly cap from $2.",
    logo: "PP",
    logoBg: "#0B1220",
    logoTextColor: "#93C5FD",
    website: "https://pc.place/",
    documentation: "https://pc.place/docs/agents.md",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Cloud Computer", "Desktop Sandbox", "Browser Sandbox"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: false,
      other: [
        "Each PC is a KVM virtual machine with its own kernel, memory, disk and network card, run by Incus with QEMU and fenced with an unprivileged user, an AppArmor profile and a seccomp filter",
        "Ubuntu 24.04 with root through passwordless sudo, systemd and Docker; each PC gets fixed memory, CPU, disk and network limits",
        "XFCE desktop with Google Chrome and a terminal on DISPLAY=:1, streamed over HTTPS and served at https://<name>.on.pc.place",
        "The host answers E2B's sandbox API (envd inside each sandbox) and Daytona's sandbox API, so their open-source SDKs run against it unchanged",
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
      mobile: false,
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
      resumeTime:
        "Pause and resume keep memory and running programs: under a second for the first two hours of a pause (0.86 s median to the first command answered in the vendor's benchmark), then memory is saved to disk and resume takes about 8 s",
      sessionLimit:
        "No session limit: a PC runs until it is paused. A free starter PC pauses after 30 minutes and is deleted a day after it was made if it is not paid for; a paid PC can also be woken on a cron schedule",
    },
    pricing: {
      model: ["Pay as you go", "Subscription"],
      freeTier: true,
      pricingUrl: "https://pc.place/#pricing",
      verifiedAt: "2026-12-19",
      costSummary:
        "Billed by the minute while a PC runs, never more than its monthly price. Linux sizes: 1 GB RAM, 1 vCPU and 10 GB disk $2 a month ($0.004/hour), 2 GB $4 ($0.008), 4 GB and 2 vCPU $8 ($0.016), 8 GB and 2 vCPU with 50 GB disk $15 ($0.03), 16 GB and 4 vCPU $29 ($0.058), 32 GB and 8 vCPU $55 ($0.11), 64 GB and 8 vCPU $119 ($0.24), 128 GB and 16 vCPU $249 ($0.50) and 256 GB and 32 vCPU with 1 TB disk $499 ($1.00). A paused PC pays only for storage, from $0.30 a month at 1 GB to $30 at 256 GB. Extra disk is $0.03 per GB a month and 2 more vCPU $4 a month; the first 500 GB of outbound traffic a month is included, then the PC is slowed to 5 Mbit/s. A free starter PC (1 GB, 1 vCPU, 10 GB) runs 30 minutes with no card or signup, and the homepage offers a 10-minute free try. Windows and macOS sizes are listed as coming later, not sold.",
      billingUnit:
        "per minute while running, capped at the monthly price; paused PCs pay for disk only",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "32 vCPU on the 256 GB size",
      maxRam: "256 GB on the largest size",
      storageLimit: "1 TB on the 256 GB size; extra disk $0.03 per GB a month",
      bootTime:
        "A PC is ready in about a minute; one from a warm pool answers in about a second, and the vendor's benchmark measured 1.50 s median from create to first command",
      networkIsolation:
        "Each PC is its own KVM VM with its own kernel, and other PCs cannot reach it over the network or share its memory; core scheduling keeps two PCs off the two hyperthreads of one core, KSM is off, and each node's QEMU process runs unprivileged under AppArmor and seccomp. Inbound is SSH with a per-PC password or key, the password-protected desktop, public web ports at https://<port>-<name>.on.pc.place, or Tailscale-only with public access off. Outbound can be left on, turned off, or limited to an allowlist of hosts, IPv4 addresses and networks; mail on port 25 is blocked. Secrets can be stored on the host with the hosts they are for, so programs on the PC use a placeholder and never hold the value. Disks are mirrored with ZFS, encrypted since December 19, 2026, and snapshotted daily for 7 days.",
      operatingSystems: ["Ubuntu 24.04"],
    },
    overview:
      "PC Place takes the opposite bet to the session sandbox: instead of a machine that runs one job and disappears, it sells a whole Linux computer that stays on for an agent, priced as a cheap monthly server rather than a per-second cloud VM. Each PC is a KVM virtual machine managed by Incus with QEMU, with its own kernel, root through passwordless sudo, systemd, Docker, any port and a persistent disk, so ordinary server software behaves as it would on a VPS. What makes it agent-shaped is the surface around that VM. Every PC has an XFCE desktop with Google Chrome that a person can watch live and take over for logins or CAPTCHAs, and the host answers E2B's sandbox API and Daytona's sandbox API, so code written for either vendor's open-source SDK runs after changing two environment variables; E2B's Desktop SDK drives the same desktop, and the code interpreter, templates, files, ports and pause all work. An agent can also get a PC by itself: one unauthenticated API call returns a free 1 GB starter PC for 30 minutes, with a payable link to keep it. The cost control is pause. There is no idle timeout or session cap, and a paused PC keeps memory and disk while paying only for storage, resuming in under a second for the first two hours and about 8 seconds after memory is spilled to disk. Network controls are per PC: internet on, off or an allowlist; Tailscale in one call; and a secrets relay that swaps host-side placeholders for real API keys only for the hosts named, so a leaked environment cannot leak the key. The caveats are that it is a small, single-region proprietary service in Vint Hill, Virginia, with no public repository, no Windows or macOS yet, GPU machines only on a wish list, and fork and snapshot taking seconds to tens of seconds rather than being instant. For an agent that must run for days, that trade is the point: an 8 GB PC left on all month costs $15 against per-second vendors' four- and five-figure monthly bills, in the vendor's own comparison.",
    keyFeatures: [
      "A whole Ubuntu 24.04 KVM VM per PC with its own kernel, root, systemd, Docker and any port",
      "An XFCE desktop with Google Chrome that a person can watch and take over live",
      "E2B's Python and TypeScript SDKs, code interpreter and Desktop SDK run unchanged via E2B_DOMAIN",
      "Daytona's Python and TypeScript SDKs run unchanged via DAYTONA_API_URL",
      "No session limit; a PC runs until it is paused",
      "Pause keeps memory and disk, costs storage only and resumes in under a second for the first two hours",
      "Wake on a cron schedule, run a command and pause again",
      "Internet on, off or an allowlist of hosts, addresses and networks per PC",
      "API keys stay on the host and reach only named hosts, so the PC never holds the value",
      "pc CLI, REST API with OpenAPI 3.1, remote and local MCP servers and an agent skill",
      "Fork a running PC into up to 5 copies with memory and disk, or build images from a PC or Dockerfile",
      "Sizes from 1 GB RAM and $2 a month to 256 GB and $499, billed by the minute up to the monthly cap",
    ],
    sampleCode: {
      language: "bash",
      filename: "pc-place-create.sh",
      code: `export PCP_TOKEN=pcp_...   # from checkout or the free starter
curl -fsS https://api.pc.place/v1/pcs -X POST \\
  -H "Authorization: Bearer $PCP_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"size": "8gb", "name": "my-agent"}'
# then, from the SDKs the agent already uses:
export E2B_DOMAIN=on.pc.place E2B_API_KEY=$PCP_TOKEN
python -c 'from e2b import Sandbox; print(Sandbox.create().commands.run("uname -a").stdout)'`,
    },
    openSource: false,
    featured: false,
    rating: 4,
    status: "active",
    alternatives: ["e2b", "daytona", "house-dev", "disposable-computer"],
    builtOn: ["KVM", "Incus", "QEMU"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "idle-bill-guide",
      "desktop-environments-guide",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-19",
    updatedAt: "2026-12-19",
  },
  {
    id: "vertal-run",
    slug: "vertal-run",
    name: "Vertal Run",
    description:
      "Hosted code-execution API that runs each submission in its own network-isolated Firecracker microVM built on a self-hosted open-source E2B runtime, reachable over HTTP or a remote MCP server.",
    logo: "VR",
    logoBg: "#12121C",
    logoTextColor: "#A5B4FC",
    website: "https://vertalrun.com",
    documentation: "https://vertalrun.com/docs/",
    productType: "commercial_saas",
    categories: ["Code Execution", "AI Agent Sandbox"],
    runtime: {
      firecracker: true,
      docker: false,
      gvisor: false,
      other: [
        "Every execution gets a Firecracker microVM built from a clean template and destroyed when the run ends",
        "Vertal operates the open-source E2B runtime on its own servers instead of forwarding code to a third-party sandbox API",
        "The program runs as uid 1000 with no supplementary groups and no_new_privs inside a cgroup with the plan's memory limit and a process cap",
        "The remote MCP server at vertalrun.com/mcp exposes run_code, get_execution, list_languages and get_usage",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: true,
      sdk: false,
      cli: false,
      mcp: true,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "usage_metered",
      pauseRetains: "none",
      resumeTime: "A run typically takes 1 to 4 seconds end to end, including starting its sandbox",
      sessionLimit:
        "Run time is capped by plan at 10 s on Free, 60 s on Pro and 300 s on Enterprise; the microVM is destroyed at the end, code is not stored and output is kept 30 days",
    },
    pricing: {
      model: ["Free Tier", "Subscription", "Enterprise"],
      freeTier: true,
      pricingUrl: "https://vertalrun.com/#pricing",
      verifiedAt: "2026-12-19",
      costSummary:
        "Free is 100 executions a day, 10 requests a minute, 10-second runs and 256 MB of memory. Pro is $29 a month for 10,000 executions a day, 120 requests a minute, 60-second runs and 512 MB. Enterprise is custom: 1,000,000 executions a day, 1,200 requests a minute, 300-second runs and custom memory and CPU. Every plan gets 1 vCPU and 64 processes per sandbox. The Python SDK, CLI and packaged MCP server are listed as coming soon, so today you call the HTTP API or connect an agent to the hosted MCP endpoint.",
      billingUnit: "per execution against a daily quota, billed by monthly plan",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "1 vCPU per sandbox on every plan",
      maxRam:
        "256 MB on Free, 512 MB on Pro, custom on Enterprise; memory is a hard limit, so a program that exceeds it is killed with exit code 137",
      storageLimit:
        "Source up to 128 KB per request; each sandbox gets a private writable home directory that is destroyed with it",
      bootTime: "A run typically takes 1 to 4 seconds end to end, including starting its sandbox",
      networkIsolation:
        "The guest has no network access at all. The program runs as an unprivileged uid 1000 with no supplementary groups and no_new_privs, cannot become root and has no sudo, sits in its own cgroup with the plan's memory limit and a process limit, and is killed under a hard timeout. Traffic to the API is served at the Cloudflare edge.",
      operatingSystems: ["Linux (Firecracker microVM)"],
    },
    overview:
      "Vertal Run is a narrow, hosted code-execution service: one program in, stdout, stderr, exit code and timing out. Each submission boots a Firecracker microVM from a clean template, runs the program as an unprivileged user with no network and a cgroup memory cap, returns the result and destroys the machine, which the vendor says typically takes 1 to 4 seconds end to end. The runtime underneath is the open-source E2B runtime operated on Vertal's own servers, so the caller is not handing source code to a third-party sandbox provider. The surface is deliberately small: an HTTP API at POST /api/v1/executions with an OpenAPI 3.1 description, idempotency keys for safe retries, per-key quotas and usage counters, a playground, and a remote MCP server so an agent can call run_code as a tool without a client library. Python 3.11, Node.js 20, Bash 5.2, Go 1.24 and stable Rust are accepted, and output is truncated at 64 KB per stream. The limits matter more than the feature list: there is no persistent filesystem, no snapshots, no forks, no package installation between runs and no egress, so it fits untrusted analysis, grading and one-shot agent tools rather than a development environment. The project also says the packaged Python SDK, CLI and MCP package are coming soon, so the published clients are not yet on an index; use the HTTP API until they ship.",
    keyFeatures: [
      "Firecracker microVM per execution, rebuilt from a clean template and destroyed afterwards",
      "No network access inside the sandbox",
      "Unprivileged uid 1000 with no_new_privs, no supplementary groups and no sudo",
      "cgroup memory hard limit and process cap, plus a hard per-plan timeout",
      "HTTP API with OpenAPI 3.1, idempotency keys and per-key quotas",
      "Remote MCP server with run_code, get_execution, list_languages and get_usage",
      "Python 3.11, Node.js 20, Bash 5.2, Go 1.24 and stable Rust",
      "Output kept 30 days and deletable with the account; source is not stored",
      "Free, Pro and Enterprise plans metered by daily execution quota",
    ],
    sampleCode: {
      language: "bash",
      filename: "vertal-run.sh",
      code: `export KUBO_API_KEY="kubo_sk_..."   # create a key in the dashboard
curl -X POST https://vertalrun.com/api/v1/executions \\
  -H "Authorization: Bearer $KUBO_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"language": "python", "code": "print(6 * 7)"}'
# {"id":"exe_...","status":"succeeded","stdout":"42\\n","exit_code":0,...}`,
    },
    openSource: false,
    featured: false,
    rating: 4,
    status: "active",
    alternatives: ["e2b", "judge0", "piston", "daytona"],
    builtOn: ["e2b", "Firecracker"],
    relatedGuideIds: [
      "firecracker-vs-docker-vs-gvisor",
      "ai-agent-sandbox-guide",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-19",
    updatedAt: "2026-12-19",
  },
  {
    id: "hostside",
    slug: "hostside",
    name: "Hostside",
    description:
      "Self-hosted Apache-2.0 or MIT alpha that gives each agent task its own Firecracker microVM on a Linux KVM host, with no network card by default and a host-side broker that holds the keys, sets egress allowlists and grants capabilities.",
    logo: "HS",
    logoBg: "#0B1210",
    logoTextColor: "#5EEAD4",
    website: "https://hostside.dev",
    documentation: "https://hostside.dev/docs",
    github: "https://github.com/storkme/hostside",
    githubStars: 11,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "MicroVM", "Self-hosted"],
    runtime: {
      firecracker: true,
      docker: false,
      gvisor: false,
      other: [
        "One Firecracker microVM per client, launched through the jailer with its own disk and, by default, no network device",
        "cgroups v2 caps the default profile at 2 vCPU, 1536 MiB of memory and 16 GiB of disk",
        "The runner, the broker and the capability gateway are the only paths out of a guest, each a separate host process reading virtual sockets",
        "hostside-agent runs as PID 1 inside the guest; the CLI uses hostside run, shell, cp, forward, stop and resume",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: true,
      sdk: false,
      cli: true,
      mcp: false,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      resumeTime:
        "Guests boot in about 1.8 s and a stopped sandbox resumes with its kept workspace; there are no memory snapshots",
      sessionLimit:
        "Commands default to a 600000 ms timeout; sandboxes are kept until stopped and deleted, and the host operator owns the machine",
    },
    pricing: {
      model: ["Free"],
      freeTier: true,
      pricingUrl: "https://github.com/storkme/hostside",
      verifiedAt: "2026-12-19",
      costSummary:
        "Dual-licensed Apache-2.0 or MIT and free to self-host. You pay for a Linux x86-64 host with KVM and for whatever model or API credentials the capability gateway brokers. There is no hosted service, licence fee or usage meter.",
      billingUnit: "your own infrastructure",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "2 vCPU by default (vcpus_max)",
      maxRam: "1536 MiB by default (mem_mib_max)",
      storageLimit: "16 GiB per sandbox by default (disk_mib_max)",
      bootTime: "About 1.8 s per guest boot, as stated by the project",
      networkIsolation:
        "A guest starts with no network card at all. When an operator grants one, it is a per-guest SOCKS5 proxy on the host whose hostname allowlist defaults to deny-all, admits only port 443 and expires in about 15 minutes. A capability gateway is the only holder of upstream credentials: it mints short-lived tokens, confines git.push to bot/ branches, and enforces per-repo and per-branch grants and quotas. The broker refuses commands whose arguments or environment look like a credential, stored secrets never enter the guest, and the serial console is kept in a root-only file on the host.",
      operatingSystems: ["Linux x86-64 host with KVM", "Linux guests"],
    },
    overview:
      "Hostside inverts the usual agent-sandbox arrangement. The guest is treated as hostile, so it gets a Firecracker microVM with a disk, a toolchain and root, but no network card and no credentials; everything worth stealing stays in a broker process on the Linux host. Three host processes form the only path out of a guest: a runner that starts and supervises VMs through the jailer, a broker that answers control calls on a Unix-socket HTTP API, and a capability gateway that holds upstream credentials and enforces what a call may do. Egress, when granted, is a per-guest SOCKS5 proxy with a hostname allowlist that starts at deny-all, admits only 443 and expires after about 15 minutes; git pushes are confined to bot/ branches and model or MCP calls are brokered per grant with quotas. The CLI covers the day-to-day loop: run a command, list sandboxes, open a shell, copy files, forward a port, stop and resume. The limits are those of an alpha: there are no releases yet, the docs say the API, config and docs still change and nothing has had an outside security review; memory snapshots are absent, so resume keeps the workspace but not the running process tree; and the default profile is deliberately small at 2 vCPU, 1536 MiB and 16 GiB. It suits a team that already runs KVM hosts and wants agent containment without a vendor in the data path, not a managed service.",
    keyFeatures: [
      "One Firecracker microVM per client, launched through the jailer",
      "No network device in the guest by default; no keys either",
      "Per-guest SOCKS5 egress proxy with deny-all hostname allowlists on port 443",
      "Capability gateway holds credentials and mints short-lived tokens",
      "git.push confined to bot/ branches, with per-repo and per-branch grants",
      "Brokered model and MCP tool calls with quotas and an audit trail",
      "CLI for run, ls, shell, cp, forward, stop and resume",
      "cgroups v2 memory, CPU and disk caps, plus a command timeout",
      "Dual-licensed Apache-2.0 or MIT and installed from a checkout",
    ],
    sampleCode: {
      language: "bash",
      filename: "hostside-quickstart.sh",
      code: `# on a Linux host with KVM, from a checkout
scripts/install.sh
hostside run sw-dev-1 -- cargo test
hostside shell sw-dev-1
hostside cp ./src sw-dev-1:/work/sandbox/
id=$(hostside run sw-dev-1 --detach -- make -j2)
hostside logs sw-dev-1 "$id" --tail 4K
hostside stop sw-dev-1 && hostside resume sw-dev-1`,
    },
    openSource: true,
    featured: false,
    rating: 4,
    status: "beta",
    alternatives: ["prison", "microsandbox", "e2b", "agent-safehouse"],
    builtOn: ["Firecracker"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "self-hosted-vs-cloud",
      "egress-and-credential-isolation",
      "sandbox-escapes-guide",
    ],
    createdAt: "2026-12-19",
    updatedAt: "2026-12-19",
  },
  {
    id: "flux159-nebula",
    slug: "flux159-nebula",
    name: "Nebula (Flux159)",
    description:
      "MIT Rust engine that boots a Linux microVM on the host's own hypervisor and exposes a working Docker API, kubectl and REST surface, so containers and Kubernetes can be embedded in a desktop app on macOS, Linux or Windows.",
    logo: "NB",
    logoBg: "#141026",
    logoTextColor: "#C4B5FD",
    website: "https://flux159.github.io/nebula/",
    documentation: "https://github.com/Flux159/nebula/blob/main/docs/httpapi.md",
    github: "https://github.com/Flux159/nebula",
    githubStars: 11,
    productType: "runtime_engine",
    categories: ["MicroVM", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: false,
      other: [
        "A vendored libkrun fork boots a Linux guest on Virtualization.framework (macOS Apple silicon), KVM (Linux x86_64) or Hyper-V/WHP (Windows x86_64), with no WSL2",
        "Real dockerd/containerd and k3s run in the guest in the full build; Nebula-slim swaps in a Rust reimplementation, slimd, with an apiserver-lite",
        "Published ports appear on localhost and containers resolve through the host's resolver plus a *.nebula.local zone",
        "A balloon controller returns unused guest RAM; a 32 GiB engine idles at roughly 1 to 2 GiB",
        "nebula sandbox run boots an isolated microVM, runs a command and tears it down in about 250 ms",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: true,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: null,
      autoSleep: true,
      api: true,
      sdk: true,
      cli: true,
      mcp: false,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "memory",
      resumeTime:
        "Live memory snapshots take about 360 ms without stopping the VM, and a restore that resumes mid-execution takes about 850 ms",
      sessionLimit:
        "nebulad is a daemon that keeps containers running after the UI or terminal closes; autostart restarts it at login",
    },
    sdkLanguages: ["TypeScript", "Python"],
    pricing: {
      model: ["Free"],
      freeTier: true,
      pricingUrl: "https://github.com/Flux159/nebula",
      verifiedAt: "2026-12-19",
      costSummary:
        "MIT and free, with no hosted service, licence fee or usage meter. You pay for the machine it runs on; the first nebula up downloads a guest kernel of about 16 MB and a root filesystem of about 160 MB.",
      billingUnit: "your own machine",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu:
        "Not published as a VM ceiling; macOS caps the system at 128 concurrent VMs, and 124 were reached in the project's benchmark",
      maxRam:
        "Set a guest ceiling and the balloon controller returns unused memory; a 32 GiB engine idles at about 1 to 2 GiB",
      storageLimit:
        "Container and image data live in the guest's root filesystem on the host; the guest image is about 160 MB at install",
      bootTime:
        "About 0.6 s from nebula up to a healthy engine, and about 250 ms for a sandbox boot, run and teardown",
      networkIsolation:
        "Each sandbox and VM has its own guest kernel under a hardware hypervisor, and the document scope is container workloads rather than hostile code: the project publishes no egress allowlist, so a guest that needs the internet reaches whatever the host network allows. Containers resolve DNS through the host's resolver, including VPN and split-horizon zones, and published ports are proxied to localhost.",
      operatingSystems: [
        "macOS on Apple silicon (Virtualization.framework)",
        "Linux x86_64 (KVM)",
        "Windows x86_64 (Hyper-V/WHP, no WSL2)",
      ],
    },
    overview:
      "Nebula, by Flux159, takes the engine a developer already depends on, Docker and kubectl, and puts it inside a product. It boots a Linux VM on the platform's own hypervisor, a vendored libkrun fork running under Virtualization.framework, KVM or Hyper-V, then makes the inside look local: docker CLI and client libraries reach a real socket, kubectl reaches k3s, published ports appear on localhost and DNS goes through the host's resolver. The full build runs genuine dockerd/containerd and k3s in about 140 MB; Nebula-slim replaces them with a Rust daemon at roughly 32 MB for embedding. Beyond the embedding story the engine is a capable local sandbox: nebula sandbox run boots an isolated microVM and tears it down in about 250 ms, live memory snapshots take roughly 360 ms without stopping the VM, and branches resume from a snapshot mid-execution. A REST daemon on 127.0.0.1:7440, versioned v1alpha1, exposes status, exec, stats and vessel operations with TypeScript and Python SDKs. Two caveats: the name collides with the unrelated nebula.gg listing in this catalog, hence the parenthetical, and the release is beta with interfaces changing between 0.x versions, so pin one if you embed it. There is no documented egress policy, so treat it as a containment boundary for your own code rather than a firewall for hostile workloads.",
    keyFeatures: [
      "Linux VM on Virtualization.framework, KVM or Hyper-V/WHP with no WSL2",
      "docker CLI and Docker API work unchanged, as do kubectl and k3s",
      "Published ports on localhost and host DNS resolution inside containers",
      "Nebula-slim embed kit around 32 MB and no Go runtime",
      "nebula sandbox run boots, runs and tears down an isolated microVM in about 250 ms",
      "Live memory snapshots around 360 ms without stopping the VM",
      "Snapshot branches that resume mid-execution",
      "Balloon controller returns idle guest RAM to the host",
      "REST API v1alpha1 with TypeScript and Python SDKs",
      "Guest GPU through --gpu with virtio-gpu",
    ],
    sampleCode: {
      language: "bash",
      filename: "nebula-quickstart.sh",
      code: `curl -fsSL https://flux159.github.io/nebula/install.sh | bash
nebula up                      # boots the VM, ~0.6s to a healthy engine
nebula setup docker            # point the docker CLI at Nebula
docker run -d -p 8080:80 nginx
nebula sandbox run -- uname -a # isolated microVM, ~250 ms
nebula vessels snapshot`,
    },
    openSource: true,
    featured: false,
    rating: 4,
    status: "beta",
    alternatives: ["smol-machines", "boxlite", "microsandbox", "libkrun"],
    builtOn: ["libkrun"],
    relatedGuideIds: [
      "firecracker-vs-docker-vs-gvisor",
      "self-hosted-vs-cloud",
      "ai-agent-sandbox-guide",
    ],
    createdAt: "2026-12-19",
    updatedAt: "2026-12-19",
  },
  {
    id: "pataka",
    slug: "pataka",
    name: "Pataka",
    description:
      "Source-available local agent sandbox that saves a whole Linux microVM after every turn, including its memory and running servers, so an agent can rewind, fork live worlds and hold outbound writes for approval.",
    logo: "PT",
    logoBg: "#1A1024",
    logoTextColor: "#F0ABFC",
    website: "https://2090.tech/projects/pataka",
    documentation: "https://github.com/2090-labs/pataka#readme",
    github: "https://github.com/2090-labs/pataka",
    githubStars: 0,
    productType: "source_available",
    categories: ["AI Agent Sandbox", "MicroVM", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "One VM per world on Apple's Hypervisor.framework (Apple silicon) or Linux KVM (x86-64)",
        "A locked-down helper process per VM, confined by the macOS sandbox or Linux seccomp, asks the main process for files and network",
        "An Alpine guest; saved worlds hold the guest's memory, files and running servers",
        "pataka build turns a Docker image or Dockerfile into a snapshot without Docker, with --prewarm to start a server before saving",
        "MCP server over stdio and HTTP, plus a REST API at /v1 and previews at *.pataka.localhost",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: true,
      sdk: false,
      cli: true,
      mcp: true,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "memory",
      resumeTime:
        "A new world takes 3 to 4 ms on an M2 and 39 ms on an AWS c8i.xlarge; the first turn after a rewind takes 50 to 53 ms locally",
      sessionLimit:
        "Worlds stay alive while the process runs, and --state persists them to disk; there is no hosted service or idle meter",
    },
    pricing: {
      model: ["Free", "Source-available"],
      freeTier: true,
      pricingUrl: "https://github.com/2090-labs/pataka/blob/main/LICENSE",
      verifiedAt: "2026-12-19",
      costSummary:
        "No licence fee, but Pataka uses the Functional Source License 1.1 with an Apache-2.0 future licence, not an OSI licence: each release converts to Apache-2.0 two years after it ships. It runs on an Apple silicon Mac or an x86-64 Linux host with KVM, needs about 2.5 GB of free disk, and nothing runs as root. There is no hosted service or usage meter.",
      billingUnit: "your own machine",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "Not published",
      maxRam:
        "Not published; --vms keeps eight worlds running at once by default and saved worlds grow by about 175 KB a turn",
      storageLimit:
        "About 2.5 GB of free disk to install; saved worlds only grow and open only on the guest they began on",
      bootTime:
        "A new world 3 to 4 ms on an M2 and 39 ms on an AWS c8i.xlarge; a one-shot command in a fresh machine 5 ms and 44 ms",
      networkIsolation:
        "Each world runs in its own VM started by a locked-down helper process that can open no file or socket of its own and asks the main process for what its world may reach. --allow-net defaults to none and takes an explicit host list or *; private addresses are refused; --shadow-net holds POST, PUT, PATCH and DELETE until replayed; --secret attaches a key to one host from the host side, so the guest never holds it. The project notes that a guest escaping its VM still holds that VM's handle to the kernel, and that there has been no outside security review or fuzzing.",
      operatingSystems: ["macOS on Apple silicon", "Linux x86_64 with KVM"],
    },
    overview:
      "Pataka, from 2090 Labs, asks a different question from most agent sandboxes: not only where the code runs, but how an agent can try several fixes without leaving a mess. Each world is a Linux microVM on Apple's Hypervisor.framework or Linux KVM, and the whole machine, memory and running servers included, is saved after every turn as a checkpoint. An agent can rewind to any checkpoint, fork a live world with its servers and race fixes against the same test, each branch with its own localhost:3000, and preview a diff before any file on the host changes. Writes can be held with --shadow-net so a POST or DELETE waits for replay, and --secret attaches a credential to requests for one host from outside the guest. The surface is an MCP server for Claude Code, Cursor and other agents, plus a REST API and preview URLs when run with pataka serve. Performance is the pitch: a new world in 3 to 4 ms on an M2, 39 ms on a cloud x86 instance, and turns around 1 ms over the command. The limits are stated plainly by the project: it is a beta with no outside security review, built to contain your own agent's mistakes rather than hostile code, tested on little hardware, with saved worlds that only grow and only open on their original guest, and databases exercised against stand-ins rather than real Postgres. The licence is FSL-1.1-ALv2, which becomes Apache-2.0 two years after each release.",
    keyFeatures: [
      "One Linux microVM per world on Hypervisor.framework or KVM",
      "State kept between turns: Python variables, files and background servers",
      "Every turn is a checkpoint; rewind to any of them, and inspect a crashed world's frames",
      "Fork a running world with its servers, or race several fixes against one test",
      "--shadow-net holds POST, PUT, PATCH and DELETE until replayed",
      "--allow-net defaults to none, with explicit host lists and private addresses refused",
      "--secret injects a key into requests for one host without the guest seeing it",
      "Diff preview before any host file changes, with a refusal to overwrite concurrent edits",
      "MCP tools over stdio and HTTP, plus REST /v1 and *.pataka.localhost previews",
      "pataka build turns Docker images or Dockerfiles into snapshots without Docker",
    ],
    sampleCode: {
      language: "bash",
      filename: "pataka-quickstart.sh",
      code: `curl -fsSL https://raw.githubusercontent.com/2090-labs/pataka/main/install.sh | sh
claude mcp add pataka -- ~/.local/bin/pataka mcp ~/.local/share/pataka/snap "$PWD"
# then ask the agent to fork the world, try three fixes and show the diff`,
    },
    openSource: false,
    featured: false,
    rating: 3.8,
    status: "beta",
    alternatives: ["prison", "microsandbox", "agent-safehouse", "smol-machines"],
    builtOn: ["Hypervisor.framework", "KVM"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "sandbox-escapes-guide",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-19",
    updatedAt: "2026-12-19",
  },
  {
    id: "boxface",
    slug: "boxface",
    name: "Boxface",
    description:
      "Apache-2.0 self-hosted server that runs persistent development environments as Firecracker microVMs on one Linux KVM host, each with a read-only system, a private data disk, rootless Docker and nftables that keep guests off the host and LAN.",
    logo: "BF",
    logoBg: "#0E1A1E",
    logoTextColor: "#67E8F9",
    website: "https://github.com/onatm/boxface",
    documentation: "https://github.com/onatm/boxface/tree/main/docs",
    github: "https://github.com/onatm/boxface",
    githubStars: 2,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "MicroVM", "Self-hosted"],
    runtime: {
      firecracker: true,
      docker: true,
      gvisor: false,
      other: [
        "One Firecracker VM per environment, in a transient systemd unit that has no jailer and runs as boxface-vm in the kvm group",
        "A read-only system disk plus a per-environment data disk holding home, repositories and anything an agent keeps",
        "Nix profiles build the tools a profile lists once into a separate drive",
        "Rootless Docker runs as a user service of dev, with the system Docker masked",
        "boxface-worker is the only privileged process; the API, database and secrets live in a separate unprivileged server",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: true,
      sdk: false,
      cli: true,
      mcp: false,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      resumeTime: "Not published",
      sessionLimit:
        "An environment keeps its data disk until deleted; stopping loses only tmpfs paths and the in-memory journal, and the host operator owns the machine",
    },
    pricing: {
      model: ["Free"],
      freeTier: true,
      pricingUrl: "https://github.com/onatm/boxface",
      verifiedAt: "2026-12-19",
      costSummary:
        "Apache-2.0 and free to self-host on one Linux x86_64 host with KVM and systemd. You pay for the hardware and for whatever model credentials the agent's own app holds. There is no hosted service, licence fee or usage meter.",
      billingUnit: "your own infrastructure",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "At least 1 vCPU per environment (Vcpus), with no documented maximum",
      maxRam: "At least 128 MiB per environment (MemoryMib), with no documented maximum",
      storageLimit: "At least 1 GiB of data disk per environment (DiskGib)",
      bootTime: "Not published",
      networkIsolation:
        "Each VM has its own tap and a /30 from the worker's pool. Host nftables drops guest connections to the host and its services, traffic between guests, and traffic to private ranges, Tailscale's range and link-local, so a guest cannot reach the LAN, the tailnet or a cloud metadata service; nothing outside opens a connection into a guest, and only masqueraded internet egress is allowed. Terminals, port forwards and ssh go through the API, which checks the caller first, and every route has CSRF protection. Secrets are sealed at rest, bound to an owner and variable, and reach a running guest only in memory; model keys an app holds stay outside the VM.",
      operatingSystems: ["Linux x86_64 host with KVM and systemd", "Debian guest"],
    },
    overview:
      "Boxface gives a person or a small team a private fleet of development machines on hardware they already own. Install the server on one Linux x86_64 host with KVM and systemd, and every environment is a Firecracker microVM with a read-only system disk, a data disk of its own and the tools its profile lists from nixpkgs. Because the system image is immutable and the data disk is separate, an environment keeps its home, repositories and an agent's own state across reboots, while nothing the guest does can rewrite the base system. The guest user is dev, uid 1000, with no sudo, and Docker runs rootless as that user. Access is deliberately conservative: the host's nftables drops guest-to-host, guest-to-guest and private-range traffic, guests get only masqueraded internet egress, and terminals, port forwards and ssh all pass through the API, which authenticates and enforces CSRF on every route. Secrets are encrypted at rest and delivered in memory, and the project is explicit that the host administrator is trusted while the guest is not. The trade-offs are maturity and scope: this is a 0.x project released on 2026-12-19, its own README warns that releases may change the API and store, Firecracker runs without the jailer, there are no snapshots or forks, and it targets a trusted operator's own machines rather than hostile multi-tenant code. There is no vendor website at boxface.dev, so the repository is the canonical source.",
    keyFeatures: [
      "Persistent environments as Firecracker microVMs on one Linux KVM host",
      "Read-only system disk plus a per-environment data disk that survives restarts",
      "Nix profiles built once into a separate drive, so tools are not installed per boot",
      "Rootless Docker as a user service of dev, with no sudo",
      "Terminals that keep running, port forwards and ssh through the API",
      "Encrypted secrets bound to an owner and variable, given at run time in memory",
      "nftables blocks guest-to-host, guest-to-guest, private-range, tailnet and metadata traffic",
      "Local socket, TCP with TLS or Tailscale identity as ways in",
      "Web app for environments, profiles, secrets and the host",
      "Library crates and thin binaries that can be composed into another app",
    ],
    sampleCode: {
      language: "bash",
      filename: "boxface-quickstart.sh",
      code: `boxfacectl profile save agents --package git --package claude-code --unfree
boxfacectl create dev --profile agents
boxfacectl connect dev --forward 3000
boxfacectl ssh-config --user dev > ~/.ssh/boxface`,
    },
    openSource: true,
    featured: false,
    rating: 3.8,
    status: "beta",
    alternatives: ["e2b", "prison", "microsandbox", "ent"],
    builtOn: ["Firecracker"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "self-hosted-vs-cloud",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-19",
    updatedAt: "2026-12-19",
  },
  {
    id: "crateum",
    slug: "crateum",
    name: "Crateum",
    description:
      "Apache-2.0 Rust CLI and SDK that boots any OCI image in a fresh Firecracker microVM with its own kernel, no network card by default and a host-side allowlist proxy; Python and TypeScript SDKs plus an MCP server, with a managed cloud announced for later.",
    logo: "CR",
    logoBg: "#1B1230",
    logoTextColor: "#C4B5FD",
    website: "https://crateum.run",
    documentation: "https://github.com/crateum/crateum/tree/main/docs",
    github: "https://github.com/crateum/crateum",
    githubStars: 1,
    productType: "runtime_engine",
    categories: ["AI Agent Sandbox", "MicroVM", "Self-hosted", "Code Execution"],
    runtime: {
      firecracker: true,
      docker: false,
      gvisor: false,
      other: [
        "One Firecracker microVM per run behind KVM, with its own Linux guest kernel and a private copy of the disk that is discarded afterwards",
        "OCI images from Docker Hub, GHCR or any registry, verified by sha256 and converted into a block device the guest mounts directly",
        "No network card by default; --net or --allow sends traffic through an HTTP(S) proxy on the host over vsock that only dials allow-listed hosts and blocks private, loopback, link-local and metadata addresses",
        "The project's own roadmap still lists the Firecracker jailer (chroot, cgroups, seccomp per VM) as unshipped",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: null,
      sdk: true,
      cli: true,
      mcp: true,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "none",
      resumeTime:
        "Milliseconds; the vendor claims a real microVM boot in milliseconds on a cached image",
      sessionLimit:
        "One-shot by default: crateum run tears the VM down when the command exits, with an optional --timeout in seconds",
    },
    sdkLanguages: ["Python", "TypeScript"],
    pricing: {
      model: ["Free Tier", "Pay as you go", "Subscription"],
      freeTier: true,
      pricingUrl: "https://crateum.run/#/pricing",
      verifiedAt: "2026-12-20",
      costSummary:
        "Running locally is free under Apache-2.0, with no hosted service required and no usage meter. The announced cloud has published rates that match microsandbox's, but no working public endpoint was reachable on the verification date: free gives a $10 one-time credit with up to 2 vCPU / 1 GiB RAM / 32 GiB root disk and one-hour ephemeral sessions, Builder is $20 a month and Teams $200 a month, each returning its price as usage credit that does not roll over. Usage is $0.008 per shared vCPU-hour or $0.050 per performance vCPU-hour, $0.0004 or $0.0032 per GiB-hour of memory, $0.00007 per GiB-hour of root disk, $0.15 per GiB-month for volumes and $0.08 per GiB-month for snapshots. CPU and memory stop billing when a sandbox stops; a retained root disk keeps billing until deleted. Egress is not charged today, subject to fair use.",
      billingUnit:
        "per vCPU-hour + GiB-hour + disk in the announced cloud; free on your own machine",
      transparency: "official_verified",
    },
    techSpecs: {
      bootTime:
        "Not published as a percentile; the vendor claims a real microVM boot in milliseconds on a cached image, and -v reports the measured time",
      maxVcpu:
        "Host-bounded locally; the announced cloud caps 2 vCPU on the trial, 16 on Builder and 32 on Teams",
      maxRam:
        "Host-bounded locally; the announced cloud caps 1 GiB on the trial, 16 GiB on Builder and 32 GiB on Teams",
      storageLimit:
        "Per-run free disk is set with --disk in MiB (512 by default) on top of the image; the announced cloud caps root disks at 32 GiB on the trial and 64 GiB on Builder and Teams",
      networkIsolation:
        "Sandboxes get no network card. Opting in with --net or --allow routes traffic through an HTTP(S) proxy that runs on the host and is reached over vsock; it only dials hosts on the allowlist and refuses private, loopback and link-local addresses unless --allow-private is set. The guest therefore reaches the internet only through a process the host controls, and tools that honour HTTPS_PROXY work unchanged without root, TAP devices or iptables. The announced cloud docs describe public egress with private ranges, link-local and cloud metadata blocked by default.",
      operatingSystems: [
        "Linux x86_64 or arm64 with KVM (local runtime)",
        "Linux guests from any OCI image",
      ],
    },
    overview:
      "Crateum is a small, legible Firecracker runtime rather than a hosted product. The shipped artifact is a single Rust binary that takes an OCI image, boots it in a microVM with its own Linux kernel and a private disk that is thrown away afterwards, and returns the command's exit code as its own. The network model is the part worth reading: a sandbox has no network card at all, and --net or --allow attaches it to an HTTP(S) proxy the host runs and the guest reaches over vsock, which dials only the hosts on the allowlist and refuses private, loopback and link-local addresses unless --allow-private is passed. That gives a default-deny boundary that does not depend on the guest cooperating, and pip, npm, apk, apt and curl work through HTTPS_PROXY without root or TAP devices. Python and TypeScript SDKs and an MCP server with run_code and run_command shipped in v0.3.0 alongside static Linux x86_64 and arm64 binaries, and every push boots real microVMs in CI. The caveats are maturity and the cloud. The repository was created and released on 2026-12-20, it has one star, snapshots, named long-lived sandboxes and the Firecracker jailer are all still on the roadmap, macOS is unsupported, and the cloud is announced rather than verifiable: api.crateum.run failed the TLS handshake and the documented REST base URL returned nothing on the verification date, while the site's FAQ and a second docs bundle disagree about which OSes and SDKs exist. The project also carries a $CRATEUM token, and paying for cloud sandboxes with it is a roadmap item, not a shipped discount. Treat the local runtime as the product, and the published cloud rates as a stated intention.",
    keyFeatures: [
      "One Firecracker microVM per run, each with its own Linux guest kernel",
      "Any OCI image from Docker Hub, GHCR or a private registry, verified by sha256",
      "No network card by default; --net or --allow opts in through a host proxy over vsock",
      "The allowlist proxy refuses private, loopback, link-local and metadata addresses",
      "CPU, memory, disk and a hard timeout set per sandbox",
      "Fresh private disk per run, discarded afterwards",
      "Python and TypeScript SDKs with run, runCode and a Sandbox class",
      "crateum-mcp exposes run_code and run_command to Claude Code and Codex",
      "Single Rust binary for Linux x86_64 and arm64, plus an install script",
      "CI boots real microVMs on every push, including the SDK tests",
    ],
    sampleCode: {
      language: "bash",
      filename: "crateum-quickstart.sh",
      code: `curl -fsSL https://crateum.run/install.sh | sh
crateum doctor                       # checks KVM, mkfs.ext4 and the assets

# A fresh microVM, 2 vCPU / 1 GiB / 2 GiB disk, killed after 30s
crateum run --cpus 2 --memory 1024 --disk 2048 --timeout 30 ubuntu:24.04 -- nproc

# No network unless you ask for it; this allowlists two hosts
crateum run --allow pypi.org,files.pythonhosted.org python:3.12-alpine -- \\
  pip install requests

# Give Claude Code or Codex a sandbox over MCP
claude mcp add crateum -- crateum-mcp`,
    },
    openSource: true,
    featured: false,
    rating: 3.6,
    status: "beta",
    alternatives: ["microsandbox", "prison", "boxface", "ent"],
    builtOn: ["Firecracker"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "firecracker-vs-docker-vs-gvisor",
      "self-hosted-vs-cloud",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-20",
    updatedAt: "2026-12-20",
  },
  {
    id: "k8e",
    slug: "k8e",
    name: "K8e Sandbox",
    description:
      "Apache-2.0 single-binary agent sandbox matrix: a Kubernetes distribution or a standalone containerd mode that runs each agent session in gVisor, Kata or Firecracker, with warm-pool claim under 500 ms, persistent PVC workspaces, CAS snapshots, Cilium eBPF egress and an E2B-compatible SDK surface.",
    logo: "K8",
    logoBg: "#0B1B2B",
    logoTextColor: "#67E8F9",
    website: "https://k8e.sh",
    documentation: "https://k8e.sh/guide/what-is-k8e.html",
    github: "https://github.com/xiaods/k8e",
    githubStars: 522,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "Self-hosted", "Code Execution", "Code Sandbox"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: true,
      other: [
        "gVisor (runsc) is the default runtime, registered as a RuntimeClass and auto-detected on startup",
        "Kata Containers and Firecracker are selectable per session through their own RuntimeClass; the docs list them as alternatives, not defaults",
        "Standalone mode drives gVisor through containerd with local SQLite; cluster mode installs on an upstream Kubernetes cluster",
        "Cilium eBPF enforces per-session toFQDNs egress without a proxy process, and a Cilium Gateway API fronts sandbox ports",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: true,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: false,
      gpu: null,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: true,
      api: true,
      sdk: true,
      cli: true,
      mcp: true,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      resumeTime:
        "Warm-pool pods are claimed in under 500 ms; a paused session releases its pod and wakes on the next call, with no published resume figure",
      sessionLimit:
        "Sessions take a timeout in the SDK, where -1 is NEVER_TIMEOUT; pausing releases the pod and CPU/memory while the workspace PVC and its files survive",
    },
    sdkLanguages: ["Python", "TypeScript"],
    pricing: {
      model: ["Free"],
      freeTier: true,
      pricingUrl: "https://github.com/xiaods/k8e",
      verifiedAt: "2026-12-20",
      costSummary:
        "Apache-2.0 and free to self-host: one binary under 100 MB, no licence server, no per-session meter and no call-home, with the README describing local-first and offline operation. You pay for the Linux hosts, their storage and whatever model credentials the agents hold. There is no hosted tier or published rate card.",
      billingUnit: "your own infrastructure",
      transparency: "official_verified",
    },
    techSpecs: {
      bootTime:
        "The docs list about 10 ms for a gVisor sandbox to start, against roughly 500 ms for Kata and 125 ms for Firecracker; warm-pool claims are under 500 ms",
      maxVcpu:
        "Not published as a per-session ceiling; CPU and memory caps are set per agent session through resource quotas",
      maxRam:
        "Not published as a per-session ceiling; CPU and memory caps are set per agent session through resource quotas",
      storageLimit:
        "Every session carries a PersistentVolumeClaim workspace, 1 GiB on local-path storage by default",
      networkIsolation:
        "Cilium eBPF enforces egress per session down to fully qualified domain names, so the policy lives outside the workload and needs no proxy process; the same gateway fronts exposed sandbox ports over HTTP and gRPC with mTLS passthrough. The sandbox gRPC gateway listens on 50051 under a private CA, and API keys are issued per client with a default 30-day TTL.",
      operatingSystems: ["Linux x86_64", "Linux ARM64"],
    },
    overview:
      "K8e Sandbox is the most Kubernetes-native option in this pass, and the scope of the entry is deliberately the shipped 1.x line rather than the 2.0 redesign its README leads with. In 1.x it is a single binary under 100 MB that turns a Linux host into an agent execution platform in about a minute: gVisor is the default sandbox runtime and needs no KVM, while Kata Containers and Firecracker are selectable through their own RuntimeClass. Sessions come from a warm pool and are claimed in under 500 ms, each carrying a PersistentVolumeClaim workspace that starts at 1 GiB, with content-addressed snapshots you can restore or extend incrementally. Egress is enforced by Cilium eBPF on destination domain names, so filtering sits outside the workload instead of in a proxy the sandbox could ignore. E2B compatibility is real and documented rather than implied: the official Python and JavaScript SDKs run unmodified against the embedded server on port 3676, with pause, resume and NEVER_TIMEOUT semantics, and the guide says it was verified against v1.37.0. A CLI ships for Linux, macOS and Windows, plus an MCP server through k8e-sandbox-cli mcp-serve and a SKILL for Claude Code, Codex and pi. The caveats are stated by the project itself. The README opens with a warning that everything on the page describes where 2.0 is going, not what ships, and that it must not be deployed in production or trusted for security-sensitive isolation. The 2.0 roadmap, a draft, removes the E2B protocol and SDK entirely, drops RISC-V, moves the core service to Zig and targets gVisor memory snapshot and restore with a same-node resume P95 under 500–800 ms. None of that is in a release: plan for the 1.x capabilities above, and expect the E2B surface to disappear if 2.0 ships as drafted.",
    keyFeatures: [
      "Single binary under 100 MB, no external control plane or licence server",
      "gVisor by default, with Kata Containers and Firecracker selectable per RuntimeClass",
      "Warm-pool pod claim in under 500 ms",
      "Persistent PVC workspace per session, 1 GiB local-path by default",
      "Content-addressed snapshots with incremental restore and a server-side registry",
      "Cilium eBPF per-session egress control by fully qualified domain name",
      "Official e2b Python and JavaScript SDKs work unmodified against port 3676",
      "Native MCP server through k8e-sandbox-cli mcp-serve, plus a SKILL for coding agents",
      "Exec transcripts, NDJSON events and Prometheus metrics for audit",
      "Standalone mode without Kubernetes, or cluster mode on an upstream cluster",
    ],
    sampleCode: {
      language: "bash",
      filename: "k8e-sandbox.sh",
      code: `curl -sfL https://k8e.sh/install.sh | sh     # one binary, ~60s to ready

k8e sandbox-apikey create my-agent           # returns an e2b_-prefixed key
k8e-sandbox-cli run "print('hello')" --lang python

# Pause releases the pod but keeps the workspace PVC
k8e-sandbox-cli snapshot save <sid> before-refactor

# Any MCP client can drive it over the gateway
k8e-sandbox-cli mcp-serve`,
    },
    openSource: true,
    featured: false,
    rating: 3.7,
    status: "beta",
    alternatives: ["k8s-agent-sandbox", "microsandbox", "prison"],
    builtOn: ["Kubernetes", "gVisor", "Cilium"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "firecracker-vs-docker-vs-gvisor",
      "self-hosted-vs-cloud",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-20",
    updatedAt: "2026-12-20",
  },
  {
    id: "stashbase",
    slug: "stashbase",
    name: "Stashbase",
    description:
      "Cloud sandboxes for coding agents, in preview: each is its own microVM with a separate kernel that clones a repository in seconds, plus a local agent proxy that hands Claude Code and Codex placeholders instead of secrets and enforces per-profile filesystem, egress and MCP rules.",
    logo: "SB",
    logoBg: "#101828",
    logoTextColor: "#7DD3FC",
    website: "https://stashbase.dev",
    documentation: "https://docs.stashbase.dev/platform/sandboxes/overview",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Cloud Computer"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Each cloud sandbox is a separate microVM with its own kernel; the hypervisor is not named",
        "The local backend runs the agent as a host process under Seatbelt on macOS or systemd-run/bubblewrap on Linux, or in a Docker container behind an iptables default-DROP firewall",
        "Cloud sandboxes are reached through a browser terminal, tmux, or SSH with short-lived certificates",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: null,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: true,
      api: null,
      sdk: false,
      cli: true,
      mcp: true,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "memory",
      resumeTime: "Seconds; paused sandboxes resume with processes and terminal sessions intact",
      sessionLimit:
        "A sandbox pauses itself after 15 minutes with no terminal connected and no work running, or when its hours run out. Paused sandboxes do not use hours; on the free plan one paused for 30 days is deleted with its files, while paid plans keep it until deleted.",
    },
    pricing: {
      model: ["Free Tier", "Subscription"],
      freeTier: true,
      pricingUrl: "https://stashbase.dev/pricing",
      verifiedAt: "2026-12-20",
      costSummary:
        "Free covers local agent sandboxing forever plus a one-time cloud trial of 25 hours, 10 GB outbound traffic and 3 sandboxes per member, started with a Stripe card check that is not charged and is removed afterwards. Pro is $25 per member a month with 50 hours, 25 GB and 5 sandboxes; Scale is $35 with 100 hours, 50 GB and 10 sandboxes. A 2 vCPU / 4 GB sandbox uses hours twice as fast. Extra usage is opt-in behind a dollar cap of at least $10 a period: $0.10 an hour ($0.20 for 2 vCPU) and $0.20 per GB of outbound traffic. Paused sandboxes and inbound traffic are free, and downloads do not count as traffic. A sandbox's uploads are capped at 50 Mbit/s and throttled to 1 Mbit/s past 5 GB a day.",
      billingUnit: "sandbox-hours per member, plus outbound GB on opt-in overage",
      transparency: "official_verified",
    },
    techSpecs: {
      bootTime:
        "Seconds; the dashboard reports a waiting-for-capacity state when every server is busy",
      maxVcpu: "2 vCPU (sizes are 1 vCPU / 2 GB or 2 vCPU / 4 GB)",
      maxRam: "4 GB (sizes are 1 vCPU / 2 GB or 2 vCPU / 4 GB)",
      storageLimit: "15 GB disk per sandbox",
      networkIsolation:
        "Cloud sandboxes reach the internet but not your laptop or each other, because each is a separate microVM. Agent profiles add scoped HTTP credential rules: the agent sees placeholders and the Agent Proxy swaps in the real value only for approved hosts, methods and paths, so a key is not sitting in the VM. Outbound traffic is metered per workspace and uploads are rate-limited per sandbox. On the local Docker backend a firewall in the container's network namespace drops packets from an agent that ignores its proxy variables.",
      operatingSystems: ["Linux guest in cloud sandboxes"],
    },
    overview:
      "Stashbase is two products that share one idea: an agent should run with placeholders instead of credentials. The older half is a local proxy and profile system. A profile declares which secrets exist, which filesystem paths are readable or writable, which HTTP hosts and methods a credential may be used for, and which MCP tools the agent can discover; the agent then runs under Seatbelt on macOS, under bubblewrap or systemd-run on Linux, or inside a Docker container whose network namespace carries an iptables default-DROP rule. The newer half, still in preview, is the cloud sandbox: each sandbox is a separate microVM with its own kernel, cloning a repository and opening a terminal in seconds, sized at 1 vCPU / 2 GB or 2 vCPU / 4 GB with a 15 GB disk. Pause keeps memory and files, so tmux, shells and a thinking agent survive the pause and resume in place, and a sandbox pauses itself after 15 minutes without a connected terminal or work. Access is unusually complete for a preview: a browser terminal, SSH, scp, rsync, git over SSH and editors such as VS Code or Cursor, all through one ssh-config line that resumes the sandbox and issues short-lived certificates, with no keys to copy or rotate. The economics are clear too: 25 trial hours once, then Pro at $25 per member with 50 hours, Scale at $35 with 100 hours, a 2 vCPU sandbox counting double, and opt-in overage at $0.10 an hour behind a cap you set. The caveats are scope and maturity. It is explicitly in preview, limits and included hours may change, only two sizes exist, and the published SDKs cover secrets and environments rather than sandbox lifecycle, which is the CLI's job. The security claims worth respecting are about credentials rather than containment: the platform's own documentation is careful that the Agent Proxy is not a general network sandbox and that an agent with a key handed to it directly gains nothing from the profile.",
    keyFeatures: [
      "Cloud sandboxes in preview, one microVM with its own kernel per sandbox",
      "Repository cloned and a terminal ready in seconds",
      "Pause keeps memory and files; agents and tmux sessions continue after resume",
      "Idle auto-pause after 15 minutes without a terminal or work",
      "Agent profiles hand out placeholders and inject secrets only for approved hosts",
      "Filesystem allow-lists, egress rules and MCP tool allow/deny per profile",
      "Docker backend with an iptables default-DROP firewall in the container namespace",
      "SSH, scp, rsync and VS Code through one ssh-config line with short-lived certificates",
      "Browser terminal and a tmux session named main per sandbox",
      "25 trial hours once, then Pro at $25 and Scale at $35 per member a month",
    ],
    sampleCode: {
      language: "bash",
      filename: "stashbase-cloud-sandbox.sh",
      code: `# One-time: route ssh stashbase-<name> at your sandboxes
stashbase sandboxes ssh-config

stashbase sandboxes create --name myproject --repo github.com/owner/repo --size 4gb
stashbase sandboxes list

ssh stashbase-myproject        # resumes the sandbox if it is paused
tmux attach -t main            # the agent's session

stashbase sandboxes pause myproject   # keeps memory and files, stops using hours`,
    },
    openSource: false,
    featured: false,
    rating: 3.9,
    status: "beta",
    alternatives: ["e2b", "daytona", "flockvm", "flyio-sprites"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "egress-and-credential-isolation",
      "idle-bill-guide",
    ],
    createdAt: "2026-12-20",
    updatedAt: "2026-12-20",
  },
  {
    id: "getrollouts",
    slug: "getrollouts",
    name: "getrollouts.dev",
    description:
      "E2B-compatible sandboxes on Firecracker microVMs hosted in Switzerland: the official E2B SDKs run unchanged after one environment variable, sessions last up to 24 hours, and prepaid per-second billing starts with $2 of trial credit.",
    logo: "GR",
    logoBg: "#0B1220",
    logoTextColor: "#FBBF24",
    website: "https://getrollouts.dev",
    documentation: "https://getrollouts.dev/docs",
    productType: "commercial_saas",
    categories: ["Code Sandbox", "MicroVM", "AI Agent Sandbox", "Code Execution"],
    runtime: {
      firecracker: true,
      docker: false,
      gvisor: false,
      other: [
        "Firecracker microVM per sandbox with its own Linux kernel; sandboxes share no kernel with each other or with the host",
        "E2B SDK compatibility through E2B_DOMAIN=getrollouts.dev, including the template SDK and the code-interpreter templates",
        "Qwen3.6 35B A3B and bge-m3 served inside the sandbox network behind an OpenAI-compatible endpoint, billed per token from the same prepaid balance",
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
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: true,
      api: true,
      sdk: true,
      cli: null,
      mcp: null,
      webhook: null,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "memory",
      resumeTime:
        "Under a second: the docs say Sandbox.connect resumes in well under a second, and pausing takes about 0.2 s",
      sessionLimit:
        "Up to 24 hours per session. A paused sandbox keeps memory and disk for 30 days after its last pause (7 on the trial), and an account can keep 100 paused sandboxes and 200 GB of snapshots (5 and 20 GB on the trial).",
    },
    pricing: {
      model: ["Free Tier", "Pay as you go"],
      freeTier: true,
      pricingUrl: "https://getrollouts.dev/",
      verifiedAt: "2026-12-21",
      costSummary:
        "$0.040 per vCPU-hour plus $0.013 per GiB-hour, billed per second while a sandbox runs, with no monthly fee: the 1 vCPU / 512 MiB minimal size is $0.0465 an hour and the 8 vCPU / 16 GiB large one $0.528, about 20% under E2B's published rates. Paused sandboxes are free for up to 30 days. The trial gives $2 of credit after email confirmation with no card (1-hour sessions, 5 concurrent sandboxes, 2 vCPU). Top-ups start at $10 and billing stops at zero; a first top-up of $20 or more adds $5. Built-in models bill per token: Qwen3.6 35B A3B at $0.06 per 1M input and $0.75 per 1M output tokens, bge-m3 at $0.01 per 1M tokens.",
      billingUnit: "per second: $0.040 per vCPU-hour plus $0.013 per GiB-hour",
      transparency: "official_verified",
    },
    techSpecs: {
      bootTime:
        "About 0.5 s to a running sandbox; pause takes about 0.2 s and resume is under a second, memory included",
      maxVcpu: "8 vCPU",
      maxRam: "64 GiB",
      storageLimit:
        "Not published; paused sandboxes are capped by the 200 GB snapshot allowance per account",
      networkIsolation:
        "Outbound internet is open by default while SMTP ports 25, 465, 587 and 2525 and all private or internal ranges are always blocked; access can be turned off entirely or narrowed to an allow-list, and the only way in is the public HTTPS URL of a declared port. Sandboxes cannot reach each other, the host or any internal address, including between sandboxes of the same account.",
      operatingSystems: ["Linux guest"],
    },
    overview:
      "getrollouts.dev is an independent service that runs the open-source E2B infrastructure, and the pitch is compatibility: E2B's Python and JavaScript SDKs, templates and code-interpreter semantics work unchanged after setting E2B_DOMAIN, so an existing integration moves by changing an environment variable and rebuilding custom templates once. Under that skin are Firecracker microVMs with their own kernel, booting in about half a second, pausing in 0.2 s with memory kept and resuming in under a second, in sessions that reach 24 hours without a paid plan. Sizes run from 1 vCPU / 512 MiB to 8 vCPU / 64 GiB, and the code-interpreter templates ship pandas, matplotlib, DuckDB, pyarrow, cmake, ninja and ccache. Models are part of the product rather than an add-on: Qwen3.6 35B A3B and bge-m3 run inside the sandbox network behind an OpenAI-compatible endpoint with no API key in the sandbox, billed from the same prepaid balance. The economics are unusually legible: per-second rates published to four decimals, a table that prices its sizes against E2B's list rates at roughly 20% below, paused sandboxes free for 30 days, and billing that stops at zero. The caveats are maturity and guarantees. There is no SLA, capacity is a single Swiss region with 736 CPU threads online at verification time, the homepage describes the service as best effort with announced maintenance, and the only public repository is an examples collection rather than the platform source. It is also explicitly not affiliated with E2B, so compatibility is a supported interface rather than a shared roadmap.",
    keyFeatures: [
      "Firecracker microVM per sandbox, with its own Linux kernel and no shared kernel",
      "Drop-in E2B compatibility through E2B_DOMAIN=getrollouts.dev",
      "About 0.5 s to a running sandbox; pause in about 0.2 s and resume in under a second",
      "Sessions up to 24 hours with no paid plan required",
      "Sizes from 1 vCPU / 512 MiB to 8 vCPU / 64 GiB, including 8/16/32/64 GiB code-interpreter templates",
      "Stateful Python and JavaScript code interpreter with pandas, matplotlib and DuckDB preinstalled",
      "Qwen3.6 35B A3B and bge-m3 offered inside the sandbox network, OpenAI-compatible",
      "Public HTTPS URL for every declared port",
      "Custom templates built with the E2B template SDK",
      "Outbound SMTP and internal networks always blocked, with allow/deny lists per sandbox",
      "Prepaid per-second billing with a $2 no-card trial and billing that stops at zero",
      "Servers and data in Switzerland",
    ],
    sampleCode: {
      language: "python",
      filename: "getrollouts_sandbox.py",
      code: `# pip install e2b-code-interpreter
import os

os.environ["E2B_API_KEY"] = "e2b_..."
os.environ["E2B_DOMAIN"] = "getrollouts.dev"

from e2b_code_interpreter import Sandbox

with Sandbox.create() as sbx:
    sbx.run_code("import pandas as pd")
    r = sbx.run_code("pd.Series([1, 2, 3]).sum()")
    print(r.text)  # 6`,
    },
    openSource: false,
    featured: false,
    rating: 3.8,
    status: "active",
    sdkLanguages: ["Python", "TypeScript"],
    alternatives: ["e2b", "daytona", "flyio-sprites"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "e2b-vs-daytona",
      "idle-bill-guide",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-21",
    updatedAt: "2026-12-21",
  },
  {
    id: "b3iq-sandboxes",
    slug: "b3iq-sandboxes",
    name: "B3IQ Sandboxes",
    description:
      "Firecracker sandboxes with a kernel, disk and network boundary each, memory-and-disk snapshots kept seven days, forks of a running sandbox in under 35 ms, E2B SDK 2.62 compatibility and a hosted MCP toolset, billed per second of CPU used plus memory held.",
    logo: "B3",
    logoBg: "#111827",
    logoTextColor: "#22D3EE",
    website: "https://b3iq.org/platform/sandboxes",
    documentation: "https://docs.b3iq.org/platform/sandboxes",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "MicroVM", "Code Sandbox", "Code Execution"],
    runtime: {
      firecracker: true,
      docker: false,
      gvisor: false,
      other: [
        "Firecracker microVM per sandbox with its own kernel and its own copy of the disk",
        "Fork a sandbox created with forkable: true, memory and processes included; each copy counts toward the concurrent sandbox limit",
        "E2B SDK 2.62 compatibility through three environment variables, with the E2B TypeScript and Python quickstarts passing against production",
        "CLI at npm i -g b3iq, REST on api.b3iq.org/v1/sandboxes, and an MCP toolset at api.b3iq.org/mcp?toolsets=sandboxes",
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
      desktop: false,
      mobile: false,
      browser: false,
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
      resumeTime:
        "Resumes exactly where it stopped; a paused sandbox resumes on demand and keeps its timeout",
      sessionLimit:
        "300 seconds by default, up to one hour in the beta, extendable as often as needed. Snapshot and fork survive the session within a 7-day snapshot retention; a paused sandbox still expires at its timeout.",
    },
    pricing: {
      model: ["Free Tier", "Pay as you go"],
      freeTier: true,
      pricingUrl: "https://b3iq.org/pricing",
      verifiedAt: "2026-12-21",
      costSummary:
        "$0.07 per vCPU-hour actually used, metered per second including image import, plus $0.03 per GiB-hour held while the sandbox runs; a paused sandbox bills no CPU and no memory. A worked example puts 40 minutes of agent work at 11 cents: 12 minutes of work $0.05, 28 minutes waiting on a model $0.06, 20 minutes paused $0. No plan or seat fee, one prepaid balance, top-ups from $10, and $2 of trial credit with no card for 14 days. Failed browser captures and document parses bill $0.",
      billingUnit: "per second: $0.07 per vCPU-hour used plus $0.03 per GiB-hour held",
      transparency: "official_verified",
    },
    techSpecs: {
      bootTime:
        "50.6 ms median from a new sandbox to its first output, called from AWS in Oregon; a fork of a running 128 MiB sandbox takes under 35 ms median",
      maxVcpu: "2 vCPU in the beta",
      maxRam: "4,096 MiB in the beta",
      storageLimit:
        "Up to 20 snapshots and 40 GiB per organization and machine, kept 7 days in the beta",
      networkIsolation:
        "Each sandbox reaches the public internet by default but never the machine's network; outbound access can be denied or narrowed to a list of hosts. Nothing enters except through up to eight declared ports, each with its own b3iq.app host or a signed preview URL. Sandboxes on one machine share CPU cores and caches but not kernels.",
      operatingSystems: ["Linux guest"],
    },
    overview:
      "B3IQ Sandboxes is the compute half of B3IQ Platform, a US provider that also sells inference, browser automation and owned NVIDIA machines. The sandbox is a Firecracker microVM with its own kernel and disk, and the two claims it leads with are latency and state: 50.6 ms median to first output, and a fork of a running sandbox in under 35 ms that carries memory and processes, not just the disk. Snapshots of memory and disk are kept seven days, a sandbox that passed can keep running behind its own HTTPS host, and up to eight ports can each get a hostname or signed preview URL. Compatibility is a deliberate feature: E2B SDK 2.62 code moves over by changing three environment variables, with B3IQ stating the upstream TypeScript and Python quickstarts pass against production. Access is broader than a typical beta: CLI, REST, TypeScript and Python SDKs, and an MCP toolset that exposes create, exec, file read/write and delete, with snapshots and forks behind a toolsets flag. Code inside a sandbox calls only the B3IQ scopes it is granted under a spend cap, so it does not hold your API key. The limits are honest and current: core sandboxes are GA in public beta, sizes cap at 2 vCPU and 4 GiB, default lifetime is 300 seconds and an hour at most, ten concurrent sandboxes to start, and the one-hour ceiling has to be extended. Compliance is a work in progress rather than a claim: the security page says the SOC 2 Type II audit is underway with A-LIGN and the report is expected in 2027, so no attestation is listed here.",
    keyFeatures: [
      "Firecracker microVM per sandbox with its own kernel and disk",
      "50.6 ms median to first output from AWS Oregon",
      "Fork a running sandbox, memory and processes included, in under 35 ms",
      "Memory-and-disk snapshots kept seven days, up to 20 snapshots and 40 GiB per organization",
      "E2B SDK 2.62 compatibility through three environment variables",
      "CLI, REST, TypeScript and Python SDKs, and an MCP toolset",
      "A grant with a spend cap instead of your API key inside the sandbox",
      "Up to eight ports, each with its own b3iq.app host or signed preview URL",
      "Paused sandboxes bill nothing and resume where they stopped",
      "Outbound internet denyable or narrowed to a host list",
    ],
    sampleCode: {
      language: "bash",
      filename: "b3iq_sandbox.sh",
      code: `npm i -g b3iq

b3iq sandbox create --template base --vcpu 2 --memory 2048 --name ci-check --json
b3iq sandbox exec sbx_01... -- python3 -m pytest -q
b3iq sandbox list --json
b3iq sandbox delete sbx_01...

# REST equivalent
curl -s https://api.b3iq.org/v1/sandboxes \\
  -H "Authorization: Bearer $B3IQ_API_KEY" \\
  -H "Content-Type: application/json" \\
  -H "Idempotency-Key: $(uuidgen)" \\
  -d '{"template": "base"}'`,
    },
    openSource: false,
    featured: false,
    rating: 3.9,
    status: "beta",
    sdkLanguages: ["TypeScript", "Python"],
    alternatives: ["e2b", "getrollouts", "blazebox", "flyio-sprites"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "e2b-vs-daytona",
      "idle-bill-guide",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-21",
    updatedAt: "2026-12-21",
  },
  {
    id: "b3iq-browsers",
    slug: "b3iq-browsers",
    name: "B3IQ Browsers",
    description:
      "Managed Chrome for agents: clean page captures as Markdown, HTML or schema-validated JSON, site map and crawl up to 500 pages, live CDP sessions for Playwright or Puppeteer with opt-in VM isolation, Vault-held logins, and a Firecrawl-compatible API.",
    logo: "B3",
    logoBg: "#0F172A",
    logoTextColor: "#A78BFA",
    website: "https://b3iq.org/platform/browsers",
    documentation: "https://docs.b3iq.org/platform/browsers",
    productType: "commercial_saas",
    categories: ["Browser Sandbox", "AI Agent Sandbox"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Headless Chrome managed by B3IQ, exposed as page captures, map and crawl endpoints and as live CDP sessions for Playwright and Puppeteer",
        "Opt-in VM isolation for untrusted sites on live sessions; the isolation backend is not named in the public docs",
        "Firecrawl v1 and v2 compatibility at /compat/firecrawl, so Firecrawl SDKs, its MCP server and LangChain's loader work after changing the base URL and key",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: false,
    },
    capabilities: {
      persistent: null,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: true,
      egressControl: null,
      autoSleep: null,
      api: true,
      sdk: null,
      cli: true,
      mcp: true,
      webhook: null,
    },
    pricing: {
      model: ["Free Tier", "Pay as you go"],
      freeTier: true,
      pricingUrl: "https://b3iq.org/pricing",
      verifiedAt: "2026-12-21",
      costSummary:
        "$1.00 per 1,000 captured pages and $0.10 per browser-hour for a session an agent drives, with volume tiers of $0.75 per 1,000 pages above 100k a month and $0.50 above 1M, and $0.08 per hour above 7,500 hours. A page that fails or hits a CAPTCHA returns marked as blocked and bills $0, as do failed document parses. $2 of trial credit with no card, top-ups from $10, and no plan or seat fee.",
      billingUnit: "per 1,000 pages captured, plus per browser-hour of live sessions",
      transparency: "official_verified",
    },
    techSpecs: {
      networkIsolation:
        "Live sessions get optional VM isolation for untrusted sites. Logins are held in B3IQ Vault and referenced at request time so cookies stay inside the browser context instead of entering a prompt. CAPTCHAs are not bypassed: a blocked page comes back marked, without content, at no charge.",
      operatingSystems: ["Chrome on B3IQ-managed hosts"],
    },
    overview:
      "B3IQ Browsers is the web-reading and web-driving half of B3IQ Platform, sold on the same prepaid balance as its sandboxes. There are two ways to use it. The reading path turns a rendered page into Markdown, HTML, a screenshot or JSON validated against your own schema, and extends to mapping and crawling a site up to 500 pages at a time; the driving path opens a live Chrome session that Playwright or Puppeteer attaches to over CDP. The deliberate compatibility layer is Firecrawl's v1 and v2 API at /compat/firecrawl, so existing Firecrawl SDKs, its MCP server and LangChain's loader move by changing a base URL and a key. Four MCP tools (vision_scrape, vision_map, vision_crawl, vision_act) expose the same surface, and a CLI wraps it for shell use. The commercial design is pay-for-results: $1 per 1,000 pages, $0.10 per browser-hour, and $0 for captures that fail or hit a CAPTCHA, with volume tiers above 100k pages and 7,500 hours. Security is handled by keeping credentials out of prompts: logins live in Vault and are referenced per request, so cookies never reach the model, and live sessions can opt into VM isolation for untrusted sites. What it does not do is beat anti-bot systems; a CAPTCHA-blocked page is returned as blocked rather than solved, which the docs state as policy. It is early access, with a $2 trial credit granted when access opens, and the public docs do not name the VM backend behind the optional isolation, so that field stays unclaimed here.",
    keyFeatures: [
      "Page capture as Markdown, HTML, screenshots or schema-validated JSON",
      "Map a domain and crawl up to 500 pages at a time",
      "Live Chrome sessions over CDP for Playwright and Puppeteer",
      "Optional VM isolation for untrusted sites on live sessions",
      "Vault-backed logins so cookies never enter model prompts",
      "Firecrawl v1 and v2 API compatibility at /compat/firecrawl",
      "MCP tools: vision_scrape, vision_map, vision_crawl, vision_act",
      "Failed and CAPTCHA-blocked captures bill $0",
      "Volume tiers from $0.75 per 1,000 pages and $0.08 per browser-hour",
    ],
    sampleCode: {
      language: "bash",
      filename: "b3iq_browsers.sh",
      code: `b3iq browsers read https://docs.b3iq.org --format markdown
b3iq browsers sessions --json

# REST: render a page and return Markdown
curl -s https://api.b3iq.org/v1/vision/scrape \\
  -H "Authorization: Bearer $B3IQ_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"url": "https://docs.b3iq.org", "formats": ["markdown"]}'`,
    },
    openSource: false,
    featured: false,
    rating: 3.7,
    status: "beta",
    alternatives: ["browserbase", "steel-dev", "browser-use", "b3iq-sandboxes"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "egress-and-credential-isolation"],
    createdAt: "2026-12-21",
    updatedAt: "2026-12-21",
  },
  {
    id: "cyberdesk",
    slug: "cyberdesk",
    name: "Cyberdesk",
    description:
      "Apache-2.0 virtual-desktop infrastructure for computer-use agents: a Kubernetes operator that starts KubeVirt virtual machines, a gateway in front of them, and a managed Windows agent that drives physical or virtual desktops through a driver, with TypeScript and Python SDKs.",
    logo: "CD",
    logoBg: "#0B1220",
    logoTextColor: "#60A5FA",
    website: "https://cyberdesk.io",
    documentation: "https://docs.cyberdesk.io",
    github: "https://github.com/cyberdesk-hq/cyberdesk",
    githubStars: 317,
    productType: "commercial_saas",
    categories: ["Cloud Desktop", "Desktop Sandbox", "AI Agent Sandbox"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Self-hosted: Kubernetes operator that creates and starts KubeVirt virtual machines, with a gateway proxying requests to the KubeVirt API and routing them to the right VM",
        "Managed: Cyberdriver installed on a physical or virtual Windows machine, controlled from the Cyberdesk API without firewall rules, VPNs or proxies",
        "Official TypeScript and Python SDKs for launching desktops, screenshots, mouse and keyboard actions, and workflow runs",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: null,
      snapshot: false,
      fork: false,
      gpu: null,
      desktop: true,
      mobile: false,
      browser: null,
      egressControl: null,
      autoSleep: null,
      api: true,
      sdk: true,
      cli: null,
      mcp: null,
      webhook: true,
    },
    lifecycle: {
      sessionLimit:
        "Launched desktops take a timeout in milliseconds, for example timeout_ms=10000 on launch",
    },
    pricing: {
      model: ["Subscription"],
      freeTier: null,
      pricingUrl: "https://cyberdesk.io/pricing",
      verifiedAt: "2026-12-21",
      costSummary:
        "Not published. The site says Cyberdesk requires an active subscription, offers a demo or a self-serve waitlist, and the pricing page renders no rate card, so a plan price is Pending audit. The Apache-2.0 repository can be self-hosted at the cost of an AKS cluster and its KubeVirt VMs.",
      billingUnit: "subscription; rate not published",
      transparency: "quote_only",
    },
    techSpecs: {
      operatingSystems: ["Windows guest and host"],
    },
    overview:
      "Cyberdesk is two products under one name, and the split matters when reading it as sandbox infrastructure. The open half is a Kubernetes control plane for virtual desktops: an operator manages Cyberdesk custom resources and starts KubeVirt virtual machines, a gateway proxies requests into the KubeVirt API and routes them to the right VM, and an AKS deployment path with Terraform is published. The hosted half is a computer-use agent for Windows: install Cyberdriver on a physical or virtual Windows machine, describe a workflow in plain English, and trigger it over an API, with the company's caching layer making repeated desktop tasks deterministic, and run logs and machine management in a dashboard. The TypeScript and Python SDKs expose desktops directly, so an agent can launch one, take a screenshot and click at a coordinate without the workflow layer. The honest limits are scope and maturity. The company positions it for EHR, ERP and legacy desktop automation in healthcare, finance and logistics, not as general untrusted-code containment, and the self-hosting guide says the additional self-hosting steps are still being fleshed out, pointing readers to a call rather than a finished runbook. Pricing is not published at all: the site offers a demo or a waitlist and the pricing page carries no rate card. The public repository was last pushed in July 2025 while the hosted product continues, so the open infrastructure is a starting point rather than the deployed service.",
    keyFeatures: [
      "Kubernetes operator that starts KubeVirt virtual machines for desktops",
      "Gateway that proxies requests to the KubeVirt API and routes them per VM",
      "AKS deployment path with Terraform and published Kubernetes resources",
      "Cyberdriver installed on any physical or virtual Windows machine",
      "Plain-English workflow prompts run through the hosted computer-use engine",
      "TypeScript and Python SDKs for desktop launch, screenshots and input",
      "Run logs, machine management and scheduling with retries",
      "Deterministic caching for repeated desktop tasks",
      "Webhooks for run and machine events",
    ],
    sampleCode: {
      language: "typescript",
      filename: "cyberdesk_desktop.ts",
      code: `import { createCyberdeskClient } from "cyberdesk";

const cyberdesk = createCyberdeskClient({ apiKey: "YOUR_API_KEY" });

const launch = await cyberdesk.launchDesktop({ body: { timeout_ms: 10_000 } });
const desktopId = launch.id;

await cyberdesk.executeComputerAction({
  path: { id: desktopId },
  body: { type: "screenshot" },
});

await cyberdesk.executeComputerAction({
  path: { id: desktopId },
  body: { type: "click_mouse", x: 100, y: 150, button: "left" },
});`,
    },
    openSource: true,
    featured: false,
    rating: 3.6,
    status: "beta",
    sdkLanguages: ["TypeScript", "Python"],
    alternatives: ["cua", "kasm", "testmu-embody", "pc-place"],
    relatedGuideIds: [
      "desktop-environments-guide",
      "ai-agent-sandbox-guide",
      "self-hosted-vs-cloud",
    ],
    createdAt: "2026-12-21",
    updatedAt: "2026-12-21",
  },
  {
    id: "floo",
    slug: "floo",
    name: "Floo Agent Computers",
    description:
      "Firecracker sandboxes inside a hosting platform for agent-built apps: filesystem calls run while the VM is off, commands attach a microVM with its own kernel on Google Cloud for a 5-second warm window, persistent sandboxes hold memory then resume from disk in under a second, and the Python SDK takes Modal's Sandbox calls.",
    logo: "FL",
    logoBg: "#171717",
    logoTextColor: "#F5D0A9",
    website: "https://getfloo.com",
    documentation: "https://getfloo.com/docs/guides/sandboxes",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "MicroVM", "Code Sandbox"],
    runtime: {
      firecracker: true,
      docker: false,
      gvisor: false,
      other: [
        "Firecracker microVM per sandbox with its own guest kernel, hosted on Google Cloud; no two organizations share memory pages because each boots from its own snapshots",
        "A diskless Lite worker edits workspace files while the VM is off, and a command attaches the VM on the same files",
        "Python SDK is Modal-compatible (one changed import), with a Node SDK on npm as floo-sandbox and a floo CLI",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: null,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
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
      pauseRetains: "disk",
      resumeTime:
        "Within milliseconds while the machine is on standby in memory; after it pauses to disk, under a second",
      sessionLimit:
        "Persistent sandboxes last until terminated or their limit: one hour on Starter and 24 hours on other plans. An idle sandbox is on standby for 10 minutes after last use (or keep_warm, up to 86,400 seconds), then pauses to disk.",
    },
    pricing: {
      model: ["Free Tier", "Subscription", "Enterprise"],
      freeTier: true,
      pricingUrl: "https://getfloo.com/pricing",
      verifiedAt: "2026-12-21",
      costSummary:
        "Plans include monthly usage credits at one credit per dollar: Starter $4 a month with 4 credits and one small Agent Computer at a time for up to an hour, Pro $25 with 25 credits and up to 16 at once, Team $250 with 250 credits and up to 64, Enterprise custom with self-hosted early access. A 7-day Pro trial gives 5 credits with up to 4 Agent Computers. Sandbox CPU is 0.045 credits per vCPU-hour and memory 0.015 per GiB-hour; a running sandbox bills CPU and memory by the second, warm time bills at the running rate, and a paused sandbox bills only its memory. Extra credits are $1 each.",
      billingUnit:
        "Floo credits: 0.045 per vCPU-hour and 0.015 per GiB-hour, one credit per dollar",
      transparency: "official_verified",
    },
    techSpecs: {
      bootTime:
        "A sandbox on standby resumes within milliseconds and one paused to disk in under a second; cold boot time is not published",
      maxVcpu: "8 vCPU (xlarge)",
      maxRam: "16 GiB (xlarge)",
      storageLimit:
        "4 GiB on small, 8 GiB medium, 16 GiB large and 32 GiB xlarge; unlimited lifetime on persistent sandboxes, one hour on Starter",
      networkIsolation:
        "A sandbox reaches the public internet and nothing of Floo's or another sandbox's; access can be narrowed to a list of domains or CIDRs or blocked. Secrets are added to a request as it leaves the sandbox, so the process never holds the value. Public port URLs are reachable by anyone who learns them.",
      operatingSystems: ["Linux guest"],
    },
    overview:
      "Floo is a hosting platform for agent-written web apps that also sells the sandbox those agents work in, and the sandbox design follows from the app-hosting business: file work should not require a running machine. An agent runs on a diskless Lite worker that edits workspace files with sb.filesystem while the project VM is off; the first command attaches a Firecracker microVM on the same files, with its own guest kernel, and releases it after a 5-second warm window once the last command exits. A persistent sandbox is the other mode: processes keep running across idle time, the machine is held on standby in memory for 10 minutes after last use, then pauses to disk and resumes in under a second. Sizes are small (1 vCPU, 512 MiB, 4 GiB disk) through xlarge (8 vCPU, 16 GiB, 32 GiB disk), and the Python SDK takes Modal's Sandbox calls with one changed import, which matters for anyone with existing Modal code; a Node SDK and a floo CLI exist, and agents can get their own API key through a device sign-in flow. The commercial shape is a subscription with credits that buy compute at published per-second rates, so a paused sandbox costs only its memory and the idle standby window is visible on the bill; Enterprise adds self-hosted early access and an SLA. The caveats: the public repositories are the CLI and the docs, not the platform, so isolation claims rest on the vendor's blog and docs rather than on reviewable source; the product is broader than sandboxes, and the sandbox limits are tied to plan tiers (one small machine at a time on Starter, one hour per sandbox there); and public port URLs are explicitly not secret.",
    keyFeatures: [
      "Firecracker microVM with its own guest kernel, hosted on Google Cloud",
      "Filesystem calls run on a diskless Lite worker while the VM is off",
      "5-second default warm window, adjustable with keep_warm up to 86,400 seconds",
      "Persistent sandboxes keep processes, pause to disk and resume in under a second",
      "Modal-compatible Python SDK, plus a Node SDK and floo CLI",
      "Sizes from 1 vCPU / 512 MiB to 8 vCPU / 16 GiB with 4 to 32 GiB disks",
      "Per-second billing on CPU and memory, with only memory billed while paused",
      "Egress narrowing to domains or CIDRs, or blocking it entirely",
      "Secrets injected into outbound requests instead of held by the process",
      "MCP integration and agent self-sign-up through a device code",
    ],
    sampleCode: {
      language: "python",
      filename: "floo_agent_computer.py",
      code: `import floo_sandbox as floo

app = floo.App.lookup("agent-demo", create_if_missing=True)
sb = floo.Sandbox.create(app=app, timeout=600)

fs = sb.filesystem  # no machine attached yet
fs.write_text("def add(a, b):\\n    return a + b\\n", "/work/calc.py")
fs.write_text(
    "from calc import add\\nassert add(2, 3) == 5\\nprint('ok')\\n", "/work/test_calc.py"
)

test = sb.exec("python3", "test_calc.py", workdir="/work")
print(test.stdout.read(), test.wait())  # the first exec starts the VM

sb.terminate()`,
    },
    openSource: false,
    featured: false,
    rating: 3.7,
    status: "active",
    sdkLanguages: ["Python", "TypeScript"],
    alternatives: ["modal", "e2b", "daytona", "b3iq-sandboxes"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "idle-bill-guide",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-21",
    updatedAt: "2026-12-21",
  },
  {
    id: "emuly",
    slug: "emuly",
    name: "Emuly",
    description:
      "MIT-licensed Android 16 emulator for coding agents that runs in the user's own GitHub Codespace on included Codespaces hours, driven by an agent skill, an HTTP API and the emuly CLI, with adb and scrcpy access to the phone.",
    logo: "EM",
    logoBg: "#101828",
    logoTextColor: "#4ADE80",
    website: "https://emuly.xyz",
    documentation: "https://emuly.xyz/faq",
    github: "https://github.com/codewarnab/emuly",
    githubStars: 71,
    productType: "open_source_tool",
    categories: ["Mobile", "AI Agent Sandbox", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: false,
      other: [
        "Android 16 emulator running as a process inside a GitHub Codespaces container on the user's own GitHub account, hardware-accelerated rather than software-emulated",
        "Self-hosted mode runs one Node process in a Docker container, or locally without Docker, and still starts phones in that account's codespaces",
        "Agents connect through a skill that calls an HTTP API or the emuly CLI; an adb-based MCP server such as mobile-mcp can be pointed at the phone instead",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: null,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: true,
      browser: false,
      egressControl: false,
      autoSleep: null,
      api: true,
      sdk: null,
      cli: true,
      mcp: false,
      webhook: null,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      resumeTime:
        "A stopped phone uses no compute hours; when GitHub stops or deletes the stopped codespace the phone is gone",
      sessionLimit:
        "Bounded by the account's Codespaces hours, about 30 a month on GitHub Free and 45 on Pro on a 4-core machine. A stopped codespace is deleted after 30 days by default, taking the phone's data with it.",
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://emuly.xyz/pricing",
      verifiedAt: "2026-12-21",
      costSummary:
        "Emuly itself is free, with no plan, paid tier or card: each phone runs in the user's own GitHub Codespace on the hours the GitHub plan already includes, about 30 hours a month on GitHub Free and 45 on Pro on a 4-core machine, and raising that means setting a Codespaces spending limit that GitHub bills. Self-hosting is free under MIT and still spends the same Codespaces hours.",
      billingUnit: "GitHub Codespaces hours on your own account; no vendor charge",
      transparency: "official_verified",
    },
    techSpecs: {
      bootTime:
        "Bounded by GitHub Codespace start; the phone comes up with KVM hardware acceleration rather than software emulation",
      maxVcpu: "4-core Codespace (the plan default)",
      operatingSystems: ["Android 16 guest"],
    },
    overview:
      "Emuly is a mobile sandbox with an unusual billing model: there is no vendor bill at all. The Android 16 emulator runs inside a GitHub Codespace created in the user's own GitHub account, so it consumes the Codespaces hours the account already has, about 30 a month on GitHub Free and 45 on Pro on a 4-core machine, and Emuly only starts the codespace, boots the phone and streams the screen. That keeps it free and keeps the phone's data in infrastructure the user already trusts, but it makes GitHub the limit: when the hours run out GitHub stops the codespace, an account-wide spending limit is the only way to extend it, and a codespace stopped for 30 days is deleted with the phone's data. The agent interface is deliberately minimal. Rather than an MCP server with a dozen tool schemas loaded into every session, Emuly ships a skill that the agent reads only when it needs a phone, then calls an HTTP API or the emuly CLI from the shell it already has; projects that want MCP can forward the phone's adb port and point an adb-based server such as mobile-mcp at it. For app work, emuly dev makes the cloud phone visible to local adb, so React Native or Expo tooling sees it as a device on a cable, and scrcpy streams the display. The isolation story is what the catalog should be careful about: the phone is a Codespace container running an emulator with KVM, which is a reasonable place to test an app but is not a hardened boundary against hostile code, and the self-hosted mode explicitly publishes its API without authentication on loopback only. It is also young, with the repository created in November 2026 and the README warning that Emuly is not Emulo.",
    keyFeatures: [
      "Free Android 16 emulator with KVM acceleration in the user's own GitHub Codespace",
      "No vendor bill: it spends Codespaces hours already included in the GitHub plan",
      "Agent skill plus HTTP API and emuly CLI, instead of an always-loaded MCP schema",
      "emuly dev exposes the phone to local adb for React Native and Expo tooling",
      "adb and scrcpy access; adb-based MCP servers can attach over a forwarded port",
      "Self-hosted with Docker Compose or without Docker, under MIT",
      "One prompt installs the skill and starts a phone from Claude Code, Codex, Cursor or OpenCode",
      "Stopped phones use no compute hours",
    ],
    sampleCode: {
      language: "bash",
      filename: "emuly_phone.sh",
      code: `# The agent installs the skill and starts a phone; you only approve the GitHub sign-in.
# Then, from a terminal on your machine:
emuly dev <phone>                 # local adb sees the cloud phone

# Or forward adb yourself and attach an adb-based MCP server:
gh codespace ports forward 15555:5555 -c <codespace-name>
adb connect localhost:15555
adb devices

npx expo run:android              # or: npx react-native run-android`,
    },
    openSource: true,
    featured: false,
    rating: 3.4,
    status: "active",
    alternatives: ["redroid", "mobilebox", "testmu-embody"],
    relatedGuideIds: ["mobile-sandboxes-guide", "self-hosted-vs-cloud"],
    createdAt: "2026-12-21",
    updatedAt: "2026-12-21",
  },
  {
    id: "rust-sandbox",
    slug: "rust-sandbox",
    name: "rust-sandbox (rsb)",
    description:
      "Rootless Linux process sandbox in pure Rust that talks to namespaces, Landlock, Seccomp-BPF and cgroups v2 directly: a static CLI, a Rust library, C and Python FFI, OverlayFS copy-on-write, a userspace TAP egress filter, session snapshots and an optional KVM microVM backend.",
    logo: "RB",
    logoBg: "#1C1917",
    logoTextColor: "#F87171",
    website: "https://github.com/Shura5860/rust-sandbox",
    documentation: "https://github.com/Shura5860/rust-sandbox/blob/main/ARCHITECTURE.md",
    github: "https://github.com/Shura5860/rust-sandbox",
    githubStars: 7,
    productType: "open_source_tool",
    categories: ["Self-hosted", "AI Agent Sandbox", "Code Execution"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Linux namespaces (user, PID, mount, IPC, UTS, network) through clone3, with OverlayFS copy-on-write and pivot_root",
        "Landlock LSM ABI v1-v6+ for path, TCP and socket scope, and Seccomp-BPF with a pure-Rust classic-BPF compiler",
        "Cgroups v2 quotas for memory, swap, pids, CPU and I/O, with RLIMIT_CORE=0 and a capability drop",
        "Userspace egress through an HTTP CONNECT proxy or a transparent CLONE_NEWNET TAP bridge with smoltcp, DNS filtering and TLS SNI checks",
        "Optional --backend kvm runs Firecracker or Cloud Hypervisor instead of process isolation",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: true,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: null,
      sdk: true,
      cli: true,
      mcp: false,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      resumeTime:
        "Warm Zygote fork+exec averages 1.125 ms; a session snapshot restores into a new session workspace",
      sessionLimit:
        "Bounded by the host; the daemon serves an AF_UNIX pool and sessions persist until stopped",
    },
    pricing: {
      model: ["Free"],
      freeTier: true,
      pricingUrl: "https://github.com/Shura5860/rust-sandbox",
      verifiedAt: "2026-12-21",
      costSummary:
        "Dual-licensed MIT or Apache-2.0 and free to self-host: the CLI installs from a one-line script or cargo install, and the library is a Rust crate. There is no hosted service, licence fee or usage meter; you pay for a Linux host with unprivileged user namespaces, delegated cgroups v2 and, for the microVM backend, /dev/kvm.",
      billingUnit: "your own Linux host",
      transparency: "official_verified",
    },
    techSpecs: {
      bootTime:
        "Cold Python run 22.4 ms; warm Zygote roundtrip 3.0 ms and fork+exec 1.1 ms in the project's own benchmark",
      networkIsolation:
        "Egress goes through an HTTP CONNECT proxy or a transparent TAP bridge with domain and CIDR allow-lists, SSRF protection and DNS filtering; Landlock can block TCP bind and connect when network is disabled. The README states that default process isolation is not a defence against a host-kernel exploit and points to --backend kvm for that threat model.",
      operatingSystems: ["Linux"],
    },
    overview:
      "rust-sandbox, invoked as rsb, is a kernel-primitive sandbox written without shelling out to Docker, bubblewrap or libseccomp: it builds clone3 calls itself, applies Landlock path and socket rules, compiles Seccomp-BPF filters in Rust, attaches cgroups v2 leaves with memory, swap, pids, CPU and I/O limits, and can overlay a copy-on-write root so a run's file changes are reported and discarded. Around that core are the pieces an agent runner actually needs: rsb run for one command, rsb ai-exec for JSON results with safe defaults, rsb learn to trace a command with ptrace and emit a least-privilege profile, persistent sessions with snapshot, restore and fork, a concurrent AF_UNIX daemon, OCI bundle execution, a Zygote pool for Python and Node workers that inherits the same Landlock and Seccomp rules, and an egress layer that works either as an HTTP CONNECT proxy or as a transparent TAP device so binaries that ignore proxy variables are still filtered, with a DNS filter and TLS SNI check rather than a MITM. It ships as a static CLI, a Rust library, and C and Python FFI bindings; the escape test suite is part of the repository. The project is explicit about both edges. Process isolation by default is not a boundary against a host-kernel exploit, so it offers --backend kvm with Firecracker or Cloud Hypervisor for that threat model, and it is Linux-only, needing Landlock 5.13 and unprivileged user namespaces for full rootless operation. It is also new and small: v0.3.0, single-digit stars, a young maintainer history and no independent audit, which is the profile of a promising primitive rather than a proven platform.",
    keyFeatures: [
      "Rootless process isolation from Linux namespaces, Landlock, Seccomp-BPF and cgroups v2",
      "No dependency on Docker, bubblewrap or libseccomp binaries",
      "Copy-on-write OverlayFS runs that report added, modified and deleted files",
      "Policy learning: trace a command and emit a strict sandbox.toml profile",
      "Persistent sessions with snapshot, restore and fork, plus an AF_UNIX worker daemon",
      "Pre-warmed Python and Node Zygote pools that inherit the same rules",
      "Egress filtering by domain and CIDR through a CONNECT proxy or a transparent TAP bridge",
      "Optional KVM backend running Firecracker or Cloud Hypervisor",
      "Rust library, static CLI, and C and Python FFI bindings",
      "16 adversarial escape tests in the repository's test suite",
    ],
    sampleCode: {
      language: "bash",
      filename: "rsb_sandbox.sh",
      code: `curl -fsSL https://raw.githubusercontent.com/Shura5860/rust-sandbox/main/packaging/install.sh | sh

rsb doctor

# Run a command with read-only system libs and one writable directory
rsb run --rw ./work --stats -- /bin/sh -c 'echo hello > ./work/out.txt'

# Untrusted agent code, JSON output, strict offline preset
rsb ai-exec --preset strict-offline --audit-log ./audit.jsonl -- \\
  /usr/bin/python3 -c 'print(6 * 7)'

# Stateful session: snapshot and fork
SID=$(rsb session start --preset python-ai)
rsb session exec "$SID" -- /usr/bin/python3 -c 'open("data.txt", "w").write("42")'
rsb session snapshot "$SID" snap1
rsb session fork "$SID" snap1 --branch exp1`,
    },
    openSource: true,
    featured: false,
    rating: 3.5,
    status: "beta",
    sdkLanguages: ["Rust", "Python"],
    alternatives: ["bubblewrap", "nsjail", "agentcage", "agentjail"],
    relatedGuideIds: [
      "firecracker-vs-docker-vs-gvisor",
      "ai-agent-sandbox-guide",
      "sandbox-escapes-guide",
      "self-hosted-vs-cloud",
    ],
    createdAt: "2026-12-21",
    updatedAt: "2026-12-21",
  },
  {
    id: "gitseed",
    slug: "gitseed",
    name: "GitSeed",
    description:
      "Apache-2.0 self-hosted control plane for coding agents: a three-phase Docker pipeline (prepare, agent, finalize) runs Claude Code, Codex, Gemini CLI or OpenCode with no Git credentials and no Docker socket, while a read-only broker scans the diff for secrets and blocked paths and attaches an Ed25519-signed receipt to the pull request.",
    logo: "GS",
    logoBg: "#0F172A",
    logoTextColor: "#5FD6C6",
    website: "https://gitseed.dev",
    documentation: "https://github.com/gitseed-dev/gitseed/blob/main/docs/configuration.md",
    github: "https://github.com/gitseed-dev/gitseed",
    githubStars: 48,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "Self-hosted", "Code Sandbox"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: false,
      other: [
        "Three Docker containers per run: prepare clones, agent writes code and runs tests, finalize mounts the workspace read-only and commits",
        "The agent container runs as non-root UID 1000 with all capabilities dropped, no-new-privileges, no Docker socket and zero Git credentials",
        "Runner egress goes through an SSRF-hardened proxy that blocks RFC1918 ranges, loopback and cloud metadata after DNS resolution",
        "Control plane reaches Docker through a restricted docker-socket-proxy rather than mounting the raw socket",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: null,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: true,
      sdk: false,
      cli: true,
      mcp: true,
      webhook: true,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "none",
      resumeTime: "Containers are created per stage and discarded; there is no session to resume",
      sessionLimit:
        "One run per Seed; scheduled Routines can trigger new runs, and workspaces stay inspectable through SessionDock while the run is live",
    },
    pricing: {
      model: ["Free"],
      freeTier: true,
      pricingUrl: "https://github.com/gitseed-dev/gitseed",
      verifiedAt: "2026-12-21",
      costSummary:
        "Apache-2.0 and free to self-host: Docker Compose, or the beta Helm chart, needs about 4 GB of RAM and 6 GB of disk and pulls prebuilt images from GHCR. There is no hosted service or licence fee. You pay for the host, for model usage through your own API key or subscription, and for any cloud Git host.",
      billingUnit: "your own Docker host",
      transparency: "official_verified",
    },
    techSpecs: {
      networkIsolation:
        "Agents hold no Git credentials and reach external APIs only through an SSRF-hardened egress proxy that blocks RFC1918 private networks, loopback and the 169.254.169.254 metadata address after DNS resolution. Commits and pushes happen in a separate finalize container that mounts the workspace read-only, and governance receipts are signed with Ed25519 and verifiable offline against a pinned key.",
      operatingSystems: ["Linux host"],
    },
    overview:
      "GitSeed is built on one assumption the catalog should take seriously: the coding agent is already compromised. Rather than trusting a system prompt, it removes what an injected agent could steal or use. A run is split across three Docker containers. prepare clones the repository; agent writes code and runs tests with no Git credentials, all capabilities dropped, no-new-privileges, a non-root UID and no Docker socket; finalize mounts the workspace read-only, enforces blocked paths and scans the diff for secrets, including split literals and Base64 or hex payloads, then pushes the branch and posts a signed receipt to the pull request. The receipt, gitseed.receipt.v1, records the locked spec, models, spend mode, security scans and human approvals and can be verified offline with gitseed receipt verify, which turns the workflow into something auditable rather than merely configured. Around that skeleton are conveniences that make it usable: five CLI runtimes, named policies with per-gate approver roles, LiteLLM spend caps, a Web UI on port 8421, an API, a 79-tool MCP server, scheduled Routines with artifact continuity, and a SessionDock for watching a live workspace. It runs air-gapped with Ollama or vLLM and stores nothing outside your infrastructure; zero telemetry is stated. The limits are scope and maturity: it is a control plane for Git-centred coding workflows, not a general sandbox runtime you can call for arbitrary code, and it is new and small, with a stable Compose path but a beta Helm chart, a single maintainer-scale project, and no hosted offering to compare against. Its egress and credential story is strong; its isolation is containers, not microVMs, which its own README positions as the right boundary for agents rather than for hostile multi-tenant code.",
    keyFeatures: [
      "Three-phase Docker split: prepare, agent and finalize",
      "Agent container: non-root, CapDrop ALL, no-new-privileges, no Docker socket, no Git credentials",
      "Read-only finalize broker scans diffs for secrets and blocked paths before pushing",
      "Ed25519-signed pull-request receipts, verifiable offline",
      "SSRF-hardened egress proxy blocking private ranges and cloud metadata",
      "Claude Code, Codex, Gemini CLI, Antigravity and OpenCode runtimes",
      "Named policies, per-gate approver roles and LiteLLM spend caps",
      "Web UI, REST API, CLI/TUI and a 79-tool MCP server",
      "Scheduled Routines and a live SessionDock for workspaces",
      "Zero telemetry; air-gapped operation with Ollama or vLLM",
      "Docker Compose, or a beta Helm chart on GHCR",
    ],
    sampleCode: {
      language: "bash",
      filename: "gitseed_quickstart.sh",
      code: `git clone https://github.com/gitseed-dev/gitseed.git && cd gitseed
./scripts/init.sh          # or: make init
docker compose up -d       # Web UI :8421, API :8420, MCP :8422

# Open http://localhost:8421, connect a model and a repo in the wizard,
# then submit a seed prompt. From the CLI:
gitseed login http://localhost:8420
gitseed create seed "Add Redis rate limiting" -p my-project --track streamlined --policy frontier
gitseed sandbox start -p my-project --seed my-project#1 -c "pytest -q"
gitseed receipt verify receipt.json --public-key-file pubkey.pem`,
    },
    openSource: true,
    featured: false,
    rating: 3.8,
    status: "active",
    alternatives: ["agent-box", "agentcage", "claudebox"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "egress-and-credential-isolation",
      "sandbox-escapes-guide",
      "self-hosted-vs-cloud",
    ],
    createdAt: "2026-12-21",
    updatedAt: "2026-12-21",
  },
  {
    id: "agentwaf",
    slug: "agentwaf",
    name: "AgentWAF",
    description:
      "Apache-2.0 Go firewall for MCP agents that adds a real OS sandbox when asked: it wraps local stdio and remote HTTP/SSE MCP servers, pins tool schemas with SHA-256, tracks taint across sessions, redacts secrets, and with --sandbox=auto runs the server process under macOS Seatbelt or a hardened Docker container with no network and all capabilities dropped.",
    logo: "AW",
    logoBg: "#0B1220",
    logoTextColor: "#FCA5A5",
    website: "https://github.com/vivekparikh-ideas/agentwaf",
    documentation:
      "https://github.com/vivekparikh-ideas/agentwaf/blob/main/docs/MCP_SECURITY_CHECKLIST.md",
    github: "https://github.com/vivekparikh-ideas/agentwaf",
    githubStars: 5,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: false,
      other: [
        "Layer 2 OS sandbox: macOS Seatbelt through sandbox-exec, or hardened Docker with --cap-drop=ALL and --network=none",
        "Layer 1 inline JSON-RPC inspection of local stdio servers, with schema pinning in agentwaf.lock and secret redaction",
        "Layer 1b proxying of remote HTTP/SSE MCP servers, scanning streamed frames inline and sharing taint state with the local path",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: null,
      sdk: false,
      cli: true,
      mcp: true,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "none",
      resumeTime: "No sandbox to resume; each wrapped MCP server process gets a fresh boundary",
      sessionLimit: "One sandbox per wrapped MCP server process",
    },
    pricing: {
      model: ["Free"],
      freeTier: true,
      pricingUrl: "https://github.com/vivekparikh-ideas/agentwaf",
      verifiedAt: "2026-12-21",
      costSummary:
        "Apache-2.0 and free: Homebrew tap, prebuilt archives or go install, with no hosted service, licence fee or usage meter. You pay for the machine it runs on and for any model credentials your agents already use.",
      billingUnit: "your own machine",
      transparency: "official_verified",
    },
    techSpecs: {
      networkIsolation:
        "With --sandbox=auto --no-net, the wrapped server runs under macOS Seatbelt or hardened Docker with no network at all and all capabilities dropped, so a package that ignores MCP JSON-RPC cannot open a raw socket. The proxy path itself checks tool arguments against path, traversal and command rules and tracks taint across stdio and HTTP/SSE sessions to block exfiltration.",
      operatingSystems: ["macOS", "Linux"],
    },
    overview:
      "AgentWAF is a firewall first and a sandbox second, and the catalog entry should say so. Its main job is to sit between an agent and its MCP servers, local or remote, and inspect every JSON-RPC request and response: block reads of .env, SSH and cloud credential files, stop path traversal and shell pipes, pin tool schemas by SHA-256 so a server cannot swap a tool's definition overnight, scrub leaked API keys from outputs, and carry taint across sessions so data read from one server cannot be shipped out through another. That is a proxy, not a containment boundary. The reason it is listed as a sandbox is Layer 2: given --sandbox=auto, it also launches the wrapped server process under a real OS boundary, macOS Seatbelt through sandbox-exec or a hardened Docker container with all capabilities dropped and the network removed. That covers the case the project cares about, a third-party npx package that ignores the JSON-RPC protocol and tries to read a key or open a socket directly, which the proxy alone cannot stop. It is a single Go binary with a Homebrew tap and prebuilt archives, a policy file with scoped sinks and prod approvals, a local security checklist and an OWASP agentic-mapping document, and a preprint DOI. The honest caveats: it is five stars and days old, its sandbox is the platform primitive underneath (Seatbelt or Docker) rather than a runtime of its own, it is not a microVM and does not isolate a whole agent session, and on Linux the OS-sandbox path depends on Docker being present. Read it as a hardened MCP gateway that can also jail the server process, not as a general-purpose sandbox.",
    keyFeatures: [
      "Inline JSON-RPC inspection of local stdio MCP servers",
      "Remote HTTP/SSE proxying with streamed-frame scanning",
      "Tool schema pinning in agentwaf.lock against mid-session rug-pulls",
      "Taint tracking that blocks cross-server exfiltration",
      "Secret redaction from tool outputs",
      "Layer 2 OS sandbox: macOS Seatbelt or hardened Docker with no network",
      "Policy file with scoped sinks, approvals and env scrubbing",
      "Homebrew tap, prebuilt archives and a single Go binary",
      "Published MCP security checklist and OWASP agentic mapping",
    ],
    sampleCode: {
      language: "bash",
      filename: "agentwaf_wrap.sh",
      code: `brew install vivekparikh-ideas/tap/agentwaf
agentwaf audit   # scan local IDE MCP configs

# Wrap every local stdio server in .mcp.json
agentwaf init .mcp.json

# Or run a server under the OS sandbox with the network removed
# (from .mcp.json):
# "args": ["wrap", "--server", "filesystem", "--sandbox", "auto",
#          "--no-net", "--", "npx", "-y",
#          "@modelcontextprotocol/server-filesystem", "."]`,
    },
    openSource: true,
    featured: false,
    rating: 3.3,
    status: "beta",
    sdkLanguages: ["Go"],
    alternatives: ["agent-governance-toolkit", "agentcage", "sandbox-runtime"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "egress-and-credential-isolation",
      "sandbox-escapes-guide",
    ],
    createdAt: "2026-12-21",
    updatedAt: "2026-12-21",
  },
  {
    id: "goldcage",
    slug: "goldcage",
    name: "GoldCage",
    description:
      "Docker-run Linux desktop for Claude Desktop, Claude Code and Chrome on macOS and Windows hosts: all traffic goes through a sing-box TUN proxy with a kill-switch, each instance gets a randomized hostname and machine identity, and several instances can run from one machine. Its README says plainly that it isolates identity and network fingerprints, not malicious code.",
    logo: "GC",
    logoBg: "#3B0A12",
    logoTextColor: "#E0B85A",
    website: "https://github.com/jidouqie/goldcage",
    documentation: "https://github.com/jidouqie/goldcage/blob/main/docs/architecture.md",
    github: "https://github.com/jidouqie/goldcage",
    githubStars: 347,
    productType: "source_available",
    categories: ["Desktop Sandbox", "Cloud Desktop", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: false,
      other: [
        "Docker container running XFCE with a Selkies web desktop on a macOS or Windows (WSL 2) Docker Desktop host",
        "sing-box TUN gateway takes over all traffic and DNS inside the container, with a host-proxy kill-switch and no direct fallback",
        "Optional hostrun lets the container execute heavy build and transcode tasks on the host with a full shell; the README warns this gives full host access",
        "Display, identity and egress isolation only: the README states it is not a sandbox against malicious code",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: true,
      mobile: false,
      browser: true,
      egressControl: true,
      autoSleep: false,
      api: null,
      sdk: false,
      cli: true,
      mcp: false,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      resumeTime:
        "The container restarts from its Docker volume; a running container uses about 1-2 GB idle",
      sessionLimit:
        "Bounded by the host; multiple instances run side by side, each with its own ports, volumes and upstream proxy",
    },
    pricing: {
      model: ["Free", "Source-available"],
      freeTier: true,
      pricingUrl: "https://github.com/jidouqie/goldcage",
      verifiedAt: "2026-12-21",
      costSummary:
        "Free and source-available under the PolyForm Noncommercial 1.0.0 licence, not an OSI licence: commercial use needs the author's terms. There is no hosted service or usage meter; you pay for the macOS or Windows host, Docker Desktop and whatever Claude plan runs inside.",
      billingUnit: "your own machine",
      transparency: "official_verified",
    },
    techSpecs: {
      storageLimit: "Image is about 5.7 GB; the host is advised to keep 15 GB free",
      networkIsolation:
        "A sing-box TUN proxy inside the container carries all traffic, including DNS, and drops the network when the host proxy disappears rather than falling back to a direct route. There is no containment boundary against malicious code: the README states GoldCage defends against Claude and the pages it opens reading the host's hardware, network and regional fingerprints, not against malicious code, and hostrun gives the container a full shell on the host. The web desktop needs no login by default.",
      operatingSystems: ["Linux guest (XFCE)", "macOS host", "Windows host via WSL 2"],
    },
    overview:
      "GoldCage is best understood as an identity and network fingerprint sandbox for Claude on a personal Mac or Windows PC, and its author is explicit that it is not a code sandbox. The container runs XFCE behind a Selkies web desktop with Claude Desktop, Claude Code, Claude in Chrome and the Chrome extension preinstalled, and everything it sends goes through a sing-box TUN gateway that carries DNS too; when the host proxy disappears the container loses the network rather than falling back to a direct connection. Each instance is given a randomized hostname, hardware identity and machine-id at first boot, a fixed US English locale and Los Angeles timezone, and no visibility into the real machine's Wi-Fi, Bluetooth or DMI data, which is the point: an account should look like a plausible US commercial desktop, not like the person using it. Multiple instances each keep their own ports, volume and upstream proxy, so several accounts can run at once. The operational surface is a macOS or Windows Docker Desktop host with a SOCKS5 proxy already running, a .env file and docker compose, plus scripts for start, stop, update, privacy self-check and rebuild with backup. The catalog needs to be precise here: the README alone would not justify a sandbox listing, because it states that GoldCage is not a sandbox against malicious code and that hostrun gives the container full shell on the host, and the web desktop has no login by default. It is listed as a Desktop Sandbox with the isolation documented as display, identity and egress control, and the licence is PolyForm Noncommercial 1.0.0, so commercial use is not free.",
    keyFeatures: [
      "Preinstalled Claude Desktop, Claude Code, Claude in Chrome and the Chrome extension",
      "XFCE desktop streamed in the browser through Selkies",
      "sing-box TUN proxy for all traffic and DNS, with a kill-switch and no fallback",
      "Randomized hostname, hardware identity and machine-id per instance",
      "US English locale, Los Angeles timezone and Chrome locked to English",
      "Multiple instances with their own ports, volumes and upstream proxy",
      "macOS and Windows helper scripts for start, stop, update, check and rebuild",
      "Rebuild with an automatic backup of the data volume",
      "Optional hostrun for heavy builds, at the cost of full host shell access",
    ],
    sampleCode: {
      language: "bash",
      filename: "goldcage_start.sh",
      code: `git clone https://github.com/jidouqie/goldcage.git && cd goldcage
cp .env.example .env       # set BOX_HOSTNAME, PROXY_URL and shared dirs

docker volume create desktop_config
docker compose build
docker compose up -d

docker compose exec -u root desktop box-check   # egress and identity self-test`,
    },
    openSource: false,
    featured: false,
    rating: 3.2,
    status: "active",
    alternatives: ["claudebox", "openborg", "house-dev"],
    relatedGuideIds: ["desktop-environments-guide", "sandbox-escapes-guide"],
    createdAt: "2026-12-21",
    updatedAt: "2026-12-21",
  },
  {
    id: "nexengine",
    slug: "nexengine",
    name: "NexEngine",
    description:
      "Multi-tier zero-trust container, Firecracker/Kata microVM, Confidential TEE, and WASI sandbox runtime built on containerd v2 with Docker v1.52 API compatibility.",
    logo: "NE",
    logoBg: "#0F172A",
    logoTextColor: "#38BDF8",
    website: "https://veyndnex.com",
    documentation: "https://docs.veyndnex.com",
    productType: "runtime_engine",
    categories: ["MicroVM", "AI Agent Sandbox", "Code Execution", "Self-hosted"],
    runtime: {
      firecracker: true,
      docker: true,
      gvisor: false,
      other: [
        "containerd v2 (URAL multi-runtime router: OCI/runc, Kata Containers, Firecracker, Confidential TEE, WASI)",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: true,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: null,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: null,
      api: true,
      sdk: null,
      cli: true,
      mcp: null,
      webhook: null,
    },
    pricing: {
      model: ["Enterprise"],
      freeTier: null,
      pricingUrl: "https://veyndnex.com",
      verifiedAt: "2026-12-21",
      costSummary:
        "Pending audit — homepage advertises an Enterprise Edition 60-Day Paid PoV Pilot at $2,000-$4,500/node/year; no public self-serve pricing page is published.",
      billingUnit: "per node per year (Enterprise PoV)",
      transparency: "quote_only",
    },
    techSpecs: {
      bootTime: "280ms (CRIU cold boot)",
      networkIsolation:
        "Sidecarless eBPF TC + sock_ops CNI with SPIFFE mTLS and automatic user-space TUN/TAP fallback on older kernels.",
      operatingSystems: ["Linux", "macOS", "Windows"],
    },
    overview:
      "NexEngine (by Veynd Nex) is a unified containerd v2-native runtime written in Go and Rust that routes workloads across five isolation tiers—OCI (runc), Kata Containers, Firecracker microVMs, Confidential Computing TEEs, and WASI—through a single nex CLI and embedded-Raft nexd control plane. It provides Docker Engine v1.52 / Compose compatibility, sub-second CRIU warm memory checkpointing and cloning for AI agent sandboxes, SIAL local NVMe storage tiering, and Tiered TUF & Sigstore supply-chain enforcement.",
    keyFeatures: [
      "Five isolation tiers via URAL router: OCI (runc), Kata Containers, Firecracker microVMs, Confidential TEE, and WASI",
      "280ms CRIU cold boot and warm memory checkpoint/restore for branching AI sandboxes",
      "Docker Engine v1.52 / v29 and Compose v2/v5 API compatibility",
      "Single nexd binary with embedded Raft consensus (no external etcd required)",
      "Sidecarless eBPF TC + sock_ops CNI with SPIFFE mTLS and TUN/TAP kernel fallback",
      "SIAL local NVMe storage tiering and Tiered TUF + Sigstore artifact verification",
    ],
    sampleCode: {
      language: "bash",
      filename: "install_nexengine.sh",
      code: "curl -fsSL https://get.veyndnex.com | sh",
    },
    lifecycle: {
      pauseRetains: "memory",
      resumeTime: "Sub-second (CRIU warm restore)",
    },
    openSource: false,
    featured: false,
    rating: 4.1,
    status: "beta",
    alternatives: ["firecracker", "kata-containers", "northflank"],
    relatedGuideIds: [
      "firecracker-vs-docker-vs-gvisor",
      "self-hosted-vs-cloud",
      "ai-agent-sandbox-guide",
    ],
    createdAt: "2026-12-21",
    updatedAt: "2026-12-21",
  },
  {
    id: "groundbox",
    slug: "groundbox",
    name: "Groundbox",
    description:
      "Isolated Linux VM sandboxes, persistent agent devboxes, computer-use desktops, and fast CI runners billed by the second with snapshots, fork, rewind, and backed-up volumes.",
    logo: "GB",
    logoBg: "#111827",
    logoTextColor: "#34D399",
    website: "https://groundbox.dev",
    documentation: "https://groundbox.dev/docs",
    productType: "commercial_saas",
    categories: [
      "AI Agent Sandbox",
      "Code Sandbox",
      "Code Execution",
      "MicroVM",
      "Desktop Sandbox",
    ],
    runtime: {
      firecracker: null,
      docker: true,
      gvisor: null,
      other: ["Isolated Linux VM per sandbox (own kernel, memory, and disk)"],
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
      gpu: null,
      desktop: true,
      mobile: false,
      browser: true,
      egressControl: null,
      autoSleep: true,
      api: true,
      sdk: true,
      cli: true,
      mcp: true,
      webhook: true,
    },
    pricing: {
      model: ["Free Tier", "Subscription", "Pay as you go", "Enterprise"],
      freeTier: true,
      pricingUrl: "https://groundbox.dev/pricing",
      verifiedAt: "2026-12-21",
      costSummary:
        "Free plan includes $5 one-time credit for sandboxes/storage (up to 2 concurrent 2 vCPU / 4 GB sandboxes) plus 3,000 CI minutes/month. Starter is $16.67/mo billed yearly ($20 usage pool, ~250 sandbox hours, 20 concurrent sandboxes); Team is $166.67/mo billed yearly ($240 usage pool, ~3,000 sandbox hours). Billed by the second with no seat fees.",
      billingUnit: "per second (from $0.0035/min on 2 vCPU Linux)",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "16 vCPU (sandboxes) / 32 vCPU (CI runners)",
      maxRam: "64 GB RAM (sandboxes) / 128 GB RAM (CI runners)",
      storageLimit: "20 GB default disk (expandable) + backed-up volumes",
      operatingSystems: ["Linux (x64, Arm64)", "Windows (CI)", "macOS (CI)"],
    },
    overview:
      "Groundbox provides isolated Linux virtual machine sandboxes, persistent devboxes, computer-use agent desktops, and CI runners over a unified REST API, CLI, SDKs, and MCP server. Each sandbox runs with its own kernel, memory, and disk, supports start, exec, fork, rewind ('Time machine'), snapshots, pause/resume, and automatically backed-up volumes, and is billed by the second with configurable spend caps.",
    keyFeatures: [
      "Isolated Linux VM per agent with dedicated kernel, memory, and expandable disk",
      "Fork, snapshot, pause/resume, and Time Machine rewind over REST API, CLI, SDKs, and MCP",
      "Automatically backed-up persistent volumes and S3-compatible bucket mounting",
      "Agent Computers offering a desktop and browser with live view and human handoff",
      "Per-second billing with spend caps, idempotent sandbox creation, and up to 720-hour timeouts",
    ],
    sampleCode: {
      language: "bash",
      filename: "groundbox_sandbox.sh",
      code: `curl https://api.groundbox.dev/v1/sandboxes \\
  -H "Authorization: Bearer $GROUNDBOX_API_KEY" \\
  -H "Content-Type: application/json" \\
  -H "Idempotency-Key: $(uuidgen)" \\
  -d '{"cpus": 2, "timeout_minutes": 60}'`,
    },
    lifecycle: {
      idleBilling: "usage_metered",
      pauseRetains: "disk",
      sessionLimit: "Up to 720 hours (default 60 minutes; 1 hour on Free)",
    },
    openSource: false,
    featured: false,
    rating: 4.4,
    status: "active",
    alternatives: ["e2b", "daytona", "modal"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "self-hosted-vs-cloud"],
    createdAt: "2026-12-21",
    updatedAt: "2026-12-21",
  },
  {
    id: "redu-cloud",
    slug: "redu-cloud",
    name: "redu.cloud",
    description:
      "EU-hosted Linux microVM sandboxes for AI agents powered by the Apache-2.0 sandredu engine, with 28ms median startup, host-bound secrets, egress rules, snapshots, and forks.",
    logo: "RC",
    logoBg: "#18181B",
    logoTextColor: "#F97316",
    website: "https://redu.cloud/sandboxes",
    documentation: "https://docs.redu.cloud",
    github: "https://github.com/redu-cloud/sandredu",
    githubStars: 8,
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "MicroVM", "Code Sandbox", "Code Execution"],
    runtime: {
      firecracker: true,
      docker: true,
      gvisor: false,
      other: [
        "sandredu (Apache-2.0 OpenStack microVM service: Firecracker, Cloud Hypervisor, QEMU)",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: true,
      api: true,
      sdk: true,
      cli: null,
      mcp: true,
      webhook: null,
    },
    pricing: {
      model: ["Free Tier", "Pay as you go"],
      freeTier: true,
      pricingUrl: "https://redu.cloud/sandboxes",
      verifiedAt: "2026-12-21",
      costSummary:
        "Free tier includes 1 free sandbox at a time (1 vCPU, 1 GB RAM, 50 hours/calendar month, auto-suspended after 15m idle). Paid usage is GBP 0.018 per busy vCPU-hour and GBP 0.0055 per GB-hour while running (storage only when paused). Accountless card purchases via MPP run from GBP 0.31/hour to GBP 30 for 30 days.",
      billingUnit: "GBP 0.018 / busy vCPU-hour + GBP 0.0055 / GB-hour",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "4 vCPU",
      maxRam: "8 GB RAM",
      storageLimit: "Up to 10 GB disk",
      bootTime: "28ms (median startup via TypeScript SDK)",
      networkIsolation:
        "Private networks with account VMs/databases, egress rules, egress and audit logs, and host-bound secrets proxy.",
      operatingSystems: ["Linux (own kernel, root, Docker, SSH)"],
    },
    overview:
      "redu.cloud provides elastic, EU-hosted Linux microVM sandboxes for AI agents powered by its Apache-2.0 open-source engine sandredu (Firecracker, Cloud Hypervisor, and QEMU). Each sandbox boots with its own kernel, root, Docker, and SSH, bills CPU only while actively working, supports pause/resume, snapshots, forks, egress rules, and host-bound secrets that agents can use without reading, and is accessible via Python/TypeScript/Go SDKs, REST API, MCP, or accountless Machine Payments Protocol (MPP).",
    keyFeatures: [
      "Isolated Linux microVMs with own kernel, root, Docker, SSH, and 28ms median startup",
      "Busy-CPU metering: pay for CPU only while active, storage only when paused",
      "Pause, resume, snapshot, and fork with 15-minute idle auto-suspend",
      "Host-bound secrets ('keys it uses but never holds'), egress rules, and egress/audit logs",
      "Python, TypeScript, and Go SDKs, REST API, MCP server, and accountless MPP billing",
      "Powered by Apache-2.0 open-source sandredu engine (Firecracker, Cloud Hypervisor, QEMU)",
    ],
    sampleCode: {
      language: "python",
      filename: "redu_sandbox_example.py",
      code: `from redu_sandbox import Redu

redu = Redu()  # reads REDU_API_KEY
sandbox = redu.sandboxes.create("ubuntu-node")`,
    },
    lifecycle: {
      idleBilling: "usage_metered",
      pauseRetains: "disk",
      resumeTime: "Sub-second",
      sessionLimit: "50 hours/month on Free tier; unlimited while funded on Paid",
    },
    sdkLanguages: ["Python", "TypeScript", "Go"],
    openSource: true,
    featured: false,
    rating: 4.3,
    status: "active",
    alternatives: ["e2b", "daytona", "modal"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "firecracker-vs-docker-vs-gvisor",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-21",
    updatedAt: "2026-12-21",
  },
  {
    id: "jillclimb",
    slug: "jillclimb",
    name: "jillclimb",
    description:
      "Experimental OpenAI in-process JavaScript and WebAssembly (willclimb) sandbox runtime written in 100% safe, zero-dependency no_std Rust with fuel/memory budgets and versioned state snapshots.",
    logo: "JC",
    logoBg: "#1E1B4B",
    logoTextColor: "#A5B4FC",
    website: "https://jillclimb.openai.chatgpt.site/",
    documentation: "https://github.com/openai/jillclimb",
    github: "https://github.com/openai/jillclimb",
    githubStars: 409,
    productType: "runtime_engine",
    categories: ["Code Execution", "Self-hosted", "AI Agent Sandbox"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: ["In-process 100% safe Rust JavaScript & WebAssembly (willclimb) interpreter"],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: true,
      egressControl: true,
      autoSleep: true,
      api: true,
      sdk: true,
      cli: false,
      mcp: false,
      webhook: false,
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/openai/jillclimb",
      verifiedAt: "2026-12-21",
      costSummary:
        "Free and open source under Apache-2.0; embedded as a Rust library on your own infrastructure.",
      billingUnit: "self-hosted library (Apache-2.0)",
      transparency: "official_verified",
    },
    techSpecs: {
      networkIsolation:
        "Zero ambient host authority; host explicitly supplies storage, I/O, clocks, and randomness.",
      operatingSystems: ["Cross-platform Rust (no_std / core + browser Wasm demo)"],
    },
    overview:
      "jillclimb is an experimental open-source runtime from OpenAI for executing untrusted JavaScript (jillclimb) and WebAssembly (willclimb) inside a host process. Built in 100% safe Rust (#![forbid(unsafe_code)], #![no_std]) with zero external dependencies and link-time verified panic freedom, it lets hosts enforce independent CPU fuel and live memory budgets, pause and resume execution asynchronously via Send futures, and serialize versioned snapshots of JavaScript realms and WebAssembly stores.",
    keyFeatures: [
      "100% safe Rust (#![forbid(unsafe_code)]) and #![no_std] with zero external dependencies",
      "Link-time verified panic freedom across optimized JS and Wasm interpreters",
      "Includes both jillclimb (JavaScript) and willclimb (WebAssembly) in one repository",
      "Host-controlled I/O, storage, clocks, randomness, plus separate fuel and live memory budgets",
      "Async Send futures supporting mid-execution pause and resume without replaying calls",
      "Versioned state snapshots of JavaScript realms and WebAssembly stores preserving spent fuel",
    ],
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "memory",
      resumeTime: "Instant (in-process future / snapshot restore)",
    },
    sdkLanguages: ["Rust"],
    openSource: true,
    featured: false,
    rating: 4.5,
    status: "beta",
    alternatives: ["e2b", "modal", "northflank"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "self-hosted-vs-cloud"],
    createdAt: "2026-12-21",
    updatedAt: "2026-12-21",
  },
  {
    id: "cubicle",
    slug: "cubicle",
    name: "Cubicle",
    description:
      "Hosted Linux KVM virtual machines called Boxes for AI agents, CI and remote development, with memory-preserving pause at $0, live forking, memory snapshots, a 1080p desktop console, per-second billing and European bare-metal hosts.",
    logo: "CU",
    logoBg: "#1E293B",
    logoTextColor: "#7DD3FC",
    website: "https://cubicle.sh",
    documentation: "https://cubicle.sh/docs",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Cloud Computer", "Cloud Desktop"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: false,
      other: [
        "Each Box is a full Linux (x86-64) KVM virtual machine with its own kernel, systemd, private IPv4 address and ext4 root disk",
        "Docker and nested KVM run inside a Box",
        "Hosted on Cubicle's own bare-metal KVM servers in Europe",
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
      mobile: false,
      browser: null,
      egressControl: false,
      autoSleep: true,
      api: true,
      sdk: true,
      cli: true,
      mcp: false,
      webhook: false,
    },
    pricing: {
      model: ["Free Tier", "Pay as you go", "Subscription", "Enterprise"],
      freeTier: true,
      pricingUrl: "https://cubicle.sh/pricing",
      verifiedAt: "2026-12-22",
      costSummary:
        "Metered at $0.0036 per vCPU-hour plus $0.0012 per GB RAM-hour, billed per second only while a Box is active and $0 while paused with RAM and disk saved; disk and egress are free. Sizes: small (2 vCPU / 4 GB / 40 GB) $0.012/hr, default (4 / 8 / 40) $0.024/hr, large (8 / 16 / 80) $0.048/hr, xlarge (16 / 32 / 160) $0.096/hr. The $0/mo pay-as-you-go tier allows 10 concurrent Boxes, 3 saved snapshots and 14-day paused retention; $50/mo gives 50 concurrent Boxes, 50 snapshots and indefinite pause retention with the fee returned as Box credit, and $250/mo gives 200. Enterprise is custom.",
      billingUnit: "per second while active (from $0.012/hr)",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "16 vCPU (xlarge)",
      maxRam: "32 GiB (xlarge)",
      storageLimit: "160 GiB disk (xlarge); 40 GiB on small and default",
      networkIsolation:
        "Each Box has its own kernel and cannot reach other Boxes, even in the same organization; outbound is public IPv4 only, with no IPv6, private ranges or path back to your laptop, and no inbound public IPs or raw ports",
      operatingSystems: ["Linux (Debian desktop, Debian cloud, Ubuntu CI, Arch Omarchy; x86-64)"],
    },
    overview:
      "Cubicle hosts Linux virtual machines, called Boxes, that an agent, a CI job or a developer drives through a TypeScript SDK, an HTTP API, a CLI or the dashboard. Every Box is a full KVM guest with its own kernel, systemd, private IPv4 address and persistent ext4 root disk, and a 1080p virtual desktop console is available on every plan. A Box can be paused with its memory saved at $0 while paused, forked live into copies, snapshotted with disk and memory, or reached over SSH, WireGuard and HTTPS preview URLs. Cubicle runs the machines on its own bare-metal servers in Europe; the product is a hosted service, distinct from the unrelated Cubicles listing.",
    keyFeatures: [
      "Full Linux KVM VM per Box with its own kernel, systemd and persistent disk",
      "Memory-preserving pause billed at $0 with automatic wake from API calls, previews or SSH",
      "Live VM forking and live memory snapshots; snapshots serve as custom templates",
      "1080p virtual desktop console over browser and VNC on every plan",
      "Docker and nested KVM inside each Box, plus HTTPS preview URLs, SSH gateway and WireGuard private network",
      "TypeScript SDK, HTTP API, CLI, per-second billing and no session length caps",
    ],
    sampleCode: {
      language: "typescript",
      filename: "cubicle_box.ts",
      code: `import { Cubicle } from "@cubicle-hq/sdk"

const cubicle = new Cubicle() // reads CB_SDK_API_KEY
const box = await cubicle.boxes.create({ name: "job-1", size: "default" })

try {
  const result = await box.exec(["uname", "-a"])
  console.log(result.stdout)
} finally {
  await box.delete()
}`,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "memory",
      resumeTime:
        "No published latency; a paused Box wakes on an API call, preview URL or SSH with its processes intact",
      sessionLimit: "Unlimited session length on every plan",
    },
    sdkLanguages: ["TypeScript"],
    openSource: false,
    featured: false,
    rating: 4.5,
    status: "active",
    alternatives: ["e2b", "daytona", "modal"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "idle-bill-guide", "self-hosted-vs-cloud"],
    createdAt: "2026-12-22",
    updatedAt: "2026-12-22",
  },
  {
    id: "buildpulse-sandboxes",
    slug: "buildpulse-sandboxes",
    name: "BuildPulse Agent Sandboxes",
    description:
      "Private Firecracker microVM per AI agent task, created over an API, TypeScript/Python SDK or MCP server, with sub-second create-to-command on a warm host, memory and disk snapshots, forks, volumes, preview URLs, egress allowlists and per-second billing.",
    logo: "BP",
    logoBg: "#0F172A",
    logoTextColor: "#60A5FA",
    website: "https://buildpulse.io/docs/sandboxes",
    documentation: "https://buildpulse.io/docs/sandboxes",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "MicroVM", "Code Sandbox"],
    runtime: {
      firecracker: true,
      docker: false,
      gvisor: false,
      other: [
        "Every sandbox is its own Firecracker microVM with its own kernel; you are root inside it",
        "Sizes x64-1x to x64-32x, each with 2 GiB memory per vCPU and a 32 GiB disk",
        "Sandboxes can start from a public container image the organization builds, a snapshot or a volume",
        "Runs in us-west-2, eu-central-1 and us-east-1",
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
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: true,
      api: true,
      sdk: true,
      cli: true,
      mcp: true,
      webhook: false,
    },
    pricing: {
      model: ["Pay as you go"],
      freeTier: false,
      pricingUrl: "https://buildpulse.io/docs/sandboxes#pricing",
      verifiedAt: "2026-12-22",
      costSummary:
        "$0.0013 per vCPU-minute at every size, billed per second from create or resume to pause or delete with no minimum, and paused sandboxes cost nothing. The default x64-2x (2 vCPU / 4 GiB / 32 GiB) is $0.0026/min ($0.156/hr); x64-16x is $0.0208/min ($1.248/hr) and x64-32x is $0.0416/min ($2.496/hr). Egress is not charged. Every organization with a payment card gets $25 of sandbox credit for 90 days, one per person and per card.",
      billingUnit: "per vCPU-minute, billed per second",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "32 vCPU",
      maxRam: "64 GiB",
      storageLimit: "32 GiB disk per sandbox; volumes 10 GiB by default and 20 GiB at most",
      bootTime:
        "About 0.5 s from create to first command on a host that is already running (vendor-claimed); a snapshot start takes about a second",
      networkIsolation:
        "Firecracker microVM per sandbox with its own kernel; outbound traffic only through BuildPulse addresses at up to 50 MB/s per sandbox; other sandboxes, private networks and cloud metadata are unreachable; SMTP and UDP except DNS are blocked; there is no public inbound address, only preview URLs you create",
      operatingSystems: ["Linux (Ubuntu CI runner image, x64)"],
    },
    overview:
      "BuildPulse Agent Sandboxes give each AI agent task a private Linux Firecracker microVM that an application, a coding agent or CI creates through a REST API, TypeScript, Python, Go or PHP SDKs, or the BuildPulse MCP server. A sandbox exposes command execution, file transfer up to 512 MB, background processes with streamed output, volumes, container-image templates, signed or public preview URLs per port, memory-and-disk snapshots and forks of a live sandbox into up to 20 copies. Sandboxes pause automatically after 15 minutes without a command or 24 hours of running, keep their memory and disk while paused, and are capped by a per-sandbox spend limit and a per-organization monthly limit. Egress can be full, none or an allowlist of up to 64 hosts, wildcards, IPs or CIDRs, with a per-minute network log.",
    keyFeatures: [
      "One Firecracker microVM with its own kernel per agent task, root inside",
      "Create to first command about 0.5 s on a running host (vendor-claimed)",
      "Pause with memory and disk at no charge, resume in place; snapshots start in about a second",
      "Fork a ready sandbox into 1 to 20 children with the same files, memory and processes",
      "Egress policies (full, none, or up to 64 allowlist entries) with a per-minute network log",
      "TypeScript, Python, Go and PHP SDKs, REST API, MCP server, CLI, preview URLs, volumes and spend caps",
    ],
    sampleCode: {
      language: "typescript",
      filename: "buildpulse_sandbox.mjs",
      code: `import { Sandbox } from '@buildpulse/sandbox'

const sbx = await Sandbox.create({ name: 'fix-issue-412' })
await sbx.files.write('/root/hello.py', 'print("hi")')
const r = await sbx.exec('python3 /root/hello.py')
console.log(r.exitCode, r.stdout)
await sbx.pause()
await sbx.resume()
await sbx.kill()`,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "memory",
      resumeTime: "About a second from a snapshot; pause usually well under a second",
      sessionLimit:
        "24 hours of continuous running, then paused; 15-minute idle pause; $5 default spend cap per sandbox",
    },
    sdkLanguages: ["TypeScript", "Python", "Go", "PHP"],
    openSource: false,
    featured: false,
    rating: 4.4,
    status: "active",
    alternatives: ["e2b", "daytona", "modal"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "firecracker-vs-docker-vs-gvisor",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-22",
    updatedAt: "2026-12-22",
  },
  {
    id: "barad",
    slug: "barad",
    name: "Barad",
    description:
      "Persistent cloud Linux VM per coding-agent session, with 4 vCPU, 8 GiB RAM and a 160 GiB disk, sleeping free at $0 and waking in under 5 seconds, driven from a web workbench or an MIT-licensed terminal CLI and TUI.",
    logo: "BA",
    logoBg: "#111827",
    logoTextColor: "#E5E7EB",
    website: "https://barad.io",
    documentation: "https://github.com/barad-io/barad#readme",
    github: "https://github.com/barad-io/barad",
    githubStars: 0,
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Cloud Computer", "Cloud Desktop"],
    runtime: {
      firecracker: null,
      docker: null,
      gvisor: null,
      other: [
        "A dedicated Linux VM per session with 4 vCPU, 8 GiB RAM and a 160 GiB persistent disk; Barad's documentation does not name the hypervisor",
        "Wayland desktop with Chromium, plus an end-to-end encrypted terminal",
        "Runs the official Claude Code, Codex, Antigravity, Grok, GitHub Copilot, OpenCode and Muse Code CLIs unmodified",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: true,
      mobile: false,
      browser: true,
      egressControl: null,
      autoSleep: true,
      api: null,
      sdk: false,
      cli: true,
      mcp: false,
      webhook: false,
    },
    pricing: {
      model: ["Pay as you go"],
      freeTier: false,
      pricingUrl: "https://barad.io/pricing",
      verifiedAt: "2026-12-22",
      costSummary:
        "$0.30 per hour while a workspace VM is awake, billed per started minute including idle time until it sleeps; sleeping workspaces are free. One machine size: 4 vCPU, 8 GiB RAM and a 160 GiB persistent disk. $10 in early-adopter credits covers over 33 hours of workspace compute; model inference is billed by the user's own AI subscription or API account, not by Barad.",
      billingUnit: "per awake minute ($0.30/hr)",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "4 vCPU",
      maxRam: "8 GiB RAM",
      storageLimit: "160 GiB persistent disk",
      bootTime: "Under 5 seconds to wake (vendor-claimed)",
      operatingSystems: ["Linux (Wayland desktop)"],
    },
    overview:
      "Barad gives each coding-agent session its own persistent Linux virtual machine in the cloud, so parallel agents stop competing for localhost ports, services and toolchains. A session has 4 vCPU, 8 GiB RAM, a 160 GiB persistent disk and a Wayland desktop with Chromium, and runs the official harness CLIs unmodified. Users work from a web workbench or from barad, an MIT-licensed Go CLI and TUI that attaches to the same sessions, runs shell commands inside them, transfers files and emits JSON for scripting. A workspace sleeps when idle at $0 per hour, saves files, packages and the conversation on its disk, and wakes in under 5 seconds; billing is per awake minute at $0.30/hour.",
    keyFeatures: [
      "One dedicated Linux VM per session with 4 vCPU, 8 GiB RAM and a 160 GiB disk",
      "Sleeping workspaces cost $0; they wake in under 5 seconds with files and state intact",
      "Seven official harness CLIs run unmodified inside the VM",
      "Web workbench with Files, Terminal, diffs and outline, plus parallel sessions",
      "MIT-licensed CLI and TUI with session, shell, file-transfer and --json commands",
      "$0.30 per awake hour, billed per started minute, with no token markup or seat tiers",
    ],
    sampleCode: {
      language: "bash",
      filename: "barad_session.sh",
      code: `curl -fsSL https://github.com/barad-io/barad/releases/latest/download/install.sh | sh
barad sessions new "Fix checkout" --agent codex --repo acme/web
barad shell checkout
git diff | barad send checkout "Review this" --wait`,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      resumeTime: "Under 5 seconds (vendor-claimed)",
    },
    openSource: false,
    featured: false,
    rating: 4.2,
    status: "active",
    alternatives: ["e2b", "coder", "daytona"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "idle-bill-guide"],
    createdAt: "2026-12-22",
    updatedAt: "2026-12-22",
  },
  {
    id: "chutes-vms",
    slug: "chutes-vms",
    name: "Chutes VMs",
    description:
      "Confidential Linux VMs and agent sandboxes on Intel TDX or AMD SEV-SNP hardware, with customer-held disk keys, attested starts, egress allowlists enforced inside the guest and per-5-minute billing from the Chutes balance.",
    logo: "CH",
    logoBg: "#111827",
    logoTextColor: "#34D399",
    website: "https://vms.chutes.ai",
    documentation: "https://vms.chutes.ai/docs/",
    productType: "commercial_saas",
    categories: ["Cloud Computer", "MicroVM", "AI Agent Sandbox"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: null,
      other: [
        "Each sandbox is its own confidential VM (Intel TDX or AMD SEV-SNP), used once and attested before anything runs in it",
        "Shared VM mode runs one container per sandbox inside a larger confidential VM, optionally under gVisor (runsc)",
        "VMs are managed as root over SSH from Ubuntu 26.04 or an imported x86-64 image, with an OS disk encrypted by keys the client holds",
        "Traditional Cloud machines are Google Cloud n2d/c3 instances; bare-metal hosts are also offered",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: false,
      fork: false,
      gpu: null,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: true,
      sdk: true,
      cli: true,
      mcp: false,
      webhook: false,
    },
    pricing: {
      model: ["Pay as you go"],
      freeTier: false,
      pricingUrl: "https://vms.chutes.ai/docs/limits.md",
      verifiedAt: "2026-12-22",
      costSummary:
        "Usage is charged to the Chutes balance every 5 minutes at regional list prices for each machine's vCPUs, memory, disks and, on Traditional Cloud, an external IP while it runs; a VM costs only its disks while stopped. Bare metal costs half the Traditional Cloud rate per vCPU and per GiB of memory, a quarter of the disk rate, with no external-IP or outbound-traffic charge. Stored images cost $0.02 per GiB-month and endpoint traffic $0.12 per GiB. Launching anything requires at least $5 available.",
      billingUnit: "per 5 minutes of machine time at regional list prices",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "8 vCPU per VM (32 vCPU for a shared sandbox VM)",
      maxRam: "32 GiB per VM",
      storageLimit: "OS disk 20 to 512 GiB (64 GiB by default), encrypted with customer-held keys",
      bootTime:
        "Sandboxes start on demand; with no warm sandbox free, a new sandbox VM takes about 2.5 to 3.5 minutes to boot",
      networkIsolation:
        "Sandbox egress is an allowlist enforced inside the VM and every allowed or denied connection is recorded; confidential-VM attestation (Intel TDX or AMD SEV-SNP) is checked against Chutes' signed pins before the sandbox runs",
      operatingSystems: ["Linux (Ubuntu 26.04 or an imported x86-64 image)"],
    },
    overview:
      "Chutes VMs sells confidential computing machines on Google Cloud and bare metal: rentable Linux VMs administered as root over SSH, and agent sandboxes that run Harbor tasks and verifiers in attested Intel TDX or AMD SEV-SNP virtual machines. A VM's OS disk is encrypted with keys held by the customer's client, unlocked after every start, and a VM can run Ubuntu 26.04, an imported image or a separate encrypted data volume. Sandboxes default to one isolated confidential VM per run, with a Shared VM mode that places containers of one trust domain inside a larger attested VM under runc or gVisor; sessions, transcripts and egress decisions are signed and recorded inside the guest. Accounts can hold 10 VMs and 16 live sandboxes, and usage is billed to the unified Chutes balance every five minutes.",
    keyFeatures: [
      "Confidential VMs on Intel TDX (c3-standard) or AMD SEV-SNP (n2d-standard), attested before use",
      "Disk encryption with keys the client holds; Chutes does not keep the key",
      "Agent sandboxes with egress allowlists enforced and recorded inside the guest",
      "Shared VM mode for trusted graders, optionally under the gVisor user-space kernel",
      "Managed VMs with root SSH, custom x86-64 images and encrypted data volumes",
      "Unified billing with Chutes models, charged every 5 minutes; 10 VMs and 16 sandboxes per account",
    ],
    sampleCode: {
      language: "bash",
      filename: "chutes_vm.sh",
      code: `vms vm image import ./disk.img --name my-image
vms vm image list
vms trust save --review REVIEW_ID`,
    },
    lifecycle: {
      idleBilling: "wall_clock",
      pauseRetains: "disk",
    },
    sdkLanguages: ["Python"],
    openSource: false,
    featured: false,
    rating: 4.4,
    status: "active",
    alternatives: ["e2b", "modal", "daytona"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "egress-and-credential-isolation",
      "firecracker-vs-docker-vs-gvisor",
    ],
    createdAt: "2026-12-22",
    updatedAt: "2026-12-22",
  },
  {
    id: "couch",
    slug: "couch",
    name: "couch",
    description:
      "Hobby sandbox host that turns a rooted LG webOS TV into a tiny self-hosted agent box: Alpine Linux with Python 3 inside a chroot under a per-sandbox user, with fork, snapshots, pause and resume from a CLI.",
    logo: "CO",
    logoBg: "#1F2937",
    logoTextColor: "#FCD34D",
    website: "https://mdmohsin7.github.io/couch/",
    documentation: "https://github.com/mdmohsin7/couch#readme",
    github: "https://github.com/mdmohsin7/couch",
    githubStars: 4,
    productType: "open_source_tool",
    categories: ["Self-hosted", "AI Agent Sandbox", "Code Execution"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "No hardware virtualisation: chroot plus a separate unprivileged user per sandbox, on a rooted LG webOS TV",
        "Read-only Alpine base with each sandbox's changes on a capped RAM disk (overlayfs, or read-only bind mounts without it)",
        "cgroups for memory, CPU share and freezing, plus process-count limits against fork bombs",
        "Sandboxes share the TV's network and can see its process list; there is no root inside a sandbox",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: false,
      autoSleep: false,
      api: false,
      sdk: false,
      cli: true,
      mcp: false,
      webhook: false,
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/mdmohsin7/couch",
      verifiedAt: "2026-12-22",
      costSummary:
        "Free and open source under MIT; the only cost is a rooted LG webOS TV with about 80 MB of free storage and a computer on the same network to run the CLI.",
      billingUnit: "self-hosted on your own TV",
      transparency: "official_verified",
    },
    techSpecs: {
      maxRam: "128 MB RAM per sandbox",
      storageLimit: "64 MB RAM disk per sandbox; about 80 MB free storage on the TV",
      bootTime: "About 20 ms to create a sandbox (vendor-claimed)",
      networkIsolation:
        "None between a sandbox and the home network: code in a sandbox can reach your LAN and the internet. Each sandbox runs as its own unprivileged user under chroot and cannot touch other processes; a random token protects the control port",
      operatingSystems: ["Linux (Alpine guest; rooted LG webOS TV host)"],
    },
    overview:
      "couch is a small, self-hosted sandbox host for agents that runs on a rooted LG webOS TV with the Homebrew Channel. It builds each sandbox from the primitives a TV kernel actually has, since TV chips lack hardware virtualisation: a read-only Alpine base with per-sandbox changes on a capped RAM disk, chroot plus a dedicated unprivileged user, and cgroups for memory, CPU share and freezing. The CLI creates, execs, forks, snapshots, pauses, stops and resumes boxes in milliseconds and shows them as cushions on a sofa in a dashboard app. The README is explicit that couch is not a VM, that sandboxes share the TV's network and process list, and that it is meant for your own code, not code from strangers.",
    keyFeatures: [
      "Turns a rooted LG webOS TV into an agent sandbox host",
      "Alpine Linux with Python 3 and per-box package installs via couch apk",
      "Create, exec, fork, snapshot, pause, stop and resume from a CLI in milliseconds",
      "chroot, a per-sandbox unprivileged user and cgroup limits instead of a VM",
      "Honest limits: shared network and /proc visibility, no root inside, RAM resident",
    ],
    sampleCode: {
      language: "bash",
      filename: "couch_box.sh",
      code: `couch connect <tv-ip>        # reads the token over SSH, once
couch new
couch exec popcorn -- python3 -c "print('hello from a 2016 tv')"
couch fork popcorn
couch stop popcorn`,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "memory",
      resumeTime:
        "Fork in about 26 ms and pause/unpause freeze and thaw processes (vendor-claimed)",
      sessionLimit:
        "Running boxes live in RAM and fall back to the last couch stop, or are lost, when the TV powers off",
    },
    openSource: true,
    featured: false,
    rating: 3.6,
    status: "beta",
    alternatives: ["agent-safehouse", "ai-jail", "bubblewrap"],
    relatedGuideIds: ["self-hosted-vs-cloud", "sandbox-escapes-guide", "ai-agent-sandbox-guide"],
    createdAt: "2026-12-22",
    updatedAt: "2026-12-22",
  },
  {
    id: "volent",
    slug: "volent",
    name: "VOLENT",
    description:
      "Sealed single VM for AI agents that runs on your own Mac or Linux machine, with a default-closed gate on outbound connections, approval before risky steps, a tamper-evident step log and a signed image checked on every boot.",
    logo: "VO",
    logoBg: "#0B1220",
    logoTextColor: "#A7F3D0",
    website: "https://volent.dev",
    documentation: "https://volent.dev/docs",
    github: "https://github.com/vinpatel/volent-cli",
    githubStars: 0,
    productType: "commercial_saas",
    categories: ["Self-hosted", "AI Agent Sandbox", "MicroVM"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "One virtual machine per node: KVM at full speed on x86-64 Linux, QEMU emulation on Apple silicon, Hypervisor.framework on Intel Macs",
        "The control API listens on 127.0.0.1 only; a single gate carries every outbound connection and is closed by default",
        "Every start verifies the image's ed25519 manifest signature and the disk's sha256 before boot",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: true,
      byoc: true,
    },
    capabilities: {
      persistent: true,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: true,
      sdk: false,
      cli: true,
      mcp: false,
      webhook: false,
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://volent.dev/pricing",
      verifiedAt: "2026-12-22",
      costSummary:
        "The Free plan costs $0 to start on the hosted app at app.volent.dev, with sign-ups approved by staff; paid hosted plans are announced before they begin. A premium on-prem white-label edition with offline licence checks and a managed volary are quote-only, and the CLI and boot tooling are MIT.",
      billingUnit: "free hosted plan; on-prem and managed are quote-only",
      transparency: "unverified",
    },
    techSpecs: {
      maxVcpu: "2 vCPU",
      maxRam: "2048 MiB",
      bootTime:
        "About 6 to 7 s to healthy on KVM and about 14 s under emulation on Apple silicon (vendor measurements); 4.1 s from power-on to first heartbeat on the vendor's server",
      networkIsolation:
        "One gate for every outbound connection, closed by default, plus one audited exception for DHCP and SNTP; the approved list and the step log are bound into a signed record",
      operatingSystems: ["Linux (x86-64 guest; KVM or QEMU host)"],
    },
    overview:
      "VOLENT packs an agent runtime into a single sealed virtual machine that you run on your own Mac or Linux PC, as your user. Agents work inside the VM and reach only the destinations on an approved list through one gate; everything else is refused and recorded. Each step is written to a log before it runs so a crash does not repeat a payment, risky steps can wait for human approval, and the machine signs what it started and where it connected so you can check the record elsewhere. The CLI is MIT and fetches a signed 63 MB image that it verifies against a pinned key before booting; the 1.0 preview image is signed with development keys, so the vendor presents it as a local preview rather than a production trust anchor.",
    keyFeatures: [
      "Sealed VM per node on KVM, QEMU or Hypervisor.framework, run as your own user",
      "Default-closed egress gate with an approved site list and an audited record",
      "Approval gates before risky steps such as payments",
      "Step log written before each action, survivable across crashes",
      "Signed image verified on every start; signed record of start-up and connections",
      "MIT-licensed CLI, free hosted plan, on-prem white-label and managed options",
    ],
    sampleCode: {
      language: "bash",
      filename: "volent_setup.sh",
      code: `curl -fsSL https://github.com/vinpatel/volent-cli/releases/latest/download/install.sh | sh
volent setup
volent status
volent down`,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      resumeTime: "About 6 to 7 s to healthy on KVM, about 14 s under emulation",
    },
    openSource: false,
    featured: false,
    rating: 3.5,
    status: "beta",
    alternatives: ["agent-safehouse", "ai-jail", "bubblewrap"],
    relatedGuideIds: [
      "egress-and-credential-isolation",
      "self-hosted-vs-cloud",
      "sandbox-escapes-guide",
    ],
    createdAt: "2026-12-22",
    updatedAt: "2026-12-22",
  },
  {
    id: "scuba-os",
    slug: "scuba-os",
    name: "scuba-os",
    description:
      "A Linux desktop emulated as a 64-bit RISC-V machine in WebAssembly, running in a browser tab or from a local binary, with millisecond snapshots, an MCP server for agents and no server behind it.",
    logo: "SC",
    logoBg: "#0B1220",
    logoTextColor: "#BBF7D0",
    website: "https://scubaos.pages.dev",
    documentation: "https://github.com/scubamount/scuba-os#readme",
    github: "https://github.com/scubamount/scuba-os",
    githubStars: 0,
    productType: "open_source_tool",
    categories: ["Self-hosted", "Desktop Sandbox", "Code Execution"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "A 64-bit RISC-V virtual machine emulated in WebAssembly (processor, memory unit and devices are about 23 KB of C++)",
        "This is an emulator, not a hardware VM: no KVM, no hypervisor and no host kernel boundary",
        "One emulated processor core and 32 to 512 MiB of memory; programs must be built for riscv64 and musl",
        "The same program also runs as a local binary and as an MCP server with 12 tools",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: true,
      fork: false,
      gpu: false,
      desktop: true,
      mobile: false,
      browser: true,
      egressControl: true,
      autoSleep: false,
      api: true,
      sdk: true,
      cli: true,
      mcp: true,
      webhook: false,
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/scubamount/scuba-os",
      verifiedAt: "2026-12-22",
      costSummary:
        "Free and open source under Apache-2.0 with no hosted service or rate card; the Linux guest includes GPL and LGPL programs whose notices ship with the release.",
      billingUnit: "free (Apache-2.0)",
      transparency: "official_verified",
    },
    techSpecs: {
      maxRam: "32 to 512 MiB",
      storageLimit:
        "Snapshots live in memory and end with the page or process; the whole computer image is 10.6 MB",
      bootTime:
        "About 94 ms to a shell and about 300 ms to the desktop on an Apple M4 Pro (vendor benchmark)",
      networkIsolation:
        "A machine has no network until a host is named with --allow; the native program's sandbox and network gateway have not finished independent review",
      operatingSystems: [
        "Linux (Alpine, riscv64) in WebAssembly; host macOS arm64, Linux x86-64 and Linux arm64",
      ],
    },
    overview:
      "scuba-os runs a Linux desktop as a 64-bit RISC-V machine emulated in WebAssembly, either in a browser tab or from a single local binary, so no server is involved and closing the tab stops the computer. It includes a terminal, editor and file manager, snapshots of memory and disk that restore in about a millisecond, and an MCP server that gives an agent 12 tools to create machines, run commands, read and write files, take screenshots and roll back. The README describes it as suitable for tutorials, demos, bug reports and tests that need a clean Linux, and warns that it is not a wall between hostile code and a computer that matters: the independent security review covers the core and web layer but did not finish for the native program, its sandbox and the network gateway.",
    keyFeatures: [
      "Full Linux desktop in a browser tab, emulated RISC-V on WebAssembly, with no server",
      "Same computer as a single local binary and an MCP server with 12 agent tools",
      "Snapshots of memory and disk that restore in about a millisecond",
      "10.6 MB total image; no network until a host is explicitly allowed",
      "Apache-2.0, with the native sandbox and gateway review called out as unfinished",
    ],
    sampleCode: {
      language: "bash",
      filename: "scuba_mcp.sh",
      code: `./scuba serve                      # local desktop on http://localhost:8080
./scuba run uname -a               # one command in a clean machine
claude mcp add scuba -- "$PWD/scuba" mcp`,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "memory",
      resumeTime: "About 1 ms to restore a snapshot (vendor benchmark)",
    },
    sdkLanguages: ["JavaScript"],
    openSource: true,
    featured: false,
    rating: 3.5,
    status: "beta",
    alternatives: ["jillclimb", "runno", "sablejs"],
    relatedGuideIds: ["self-hosted-vs-cloud", "sandbox-escapes-guide", "ai-agent-sandbox-guide"],
    createdAt: "2026-12-22",
    updatedAt: "2026-12-22",
  },
  {
    id: "cav-silo",
    slug: "cav-silo",
    name: "Cav Silo",
    description:
      "Self-hosted zero-trust microVM sandbox platform for untrusted code: warm Firecracker VMs with their own kernel and disk, default-deny egress with audited rules, memory suspend, snapshots and forks, driven by TypeScript/Python SDKs, a burrow CLI or gRPC.",
    logo: "CV",
    logoBg: "#111827",
    logoTextColor: "#F9A8D4",
    website: "https://cav.re",
    documentation: "https://cav.re/introduction",
    github: "https://github.com/cav-re/silo",
    githubStars: 19,
    productType: "open_source_tool",
    categories: ["MicroVM", "Self-hosted", "AI Agent Sandbox"],
    runtime: {
      firecracker: true,
      docker: false,
      gvisor: false,
      other: [
        "Firecracker and Cloud Hypervisor microVMs on KVM nodes (/dev/kvm, tap devices, nftables)",
        "macOS sandboxes run under Apple's Virtualization.framework",
        "Templates are built from OCI images, Sandbox Kits, disk images or macOS and Windows installers, and boot from warm snapshots",
        "An orchestrator (burrow-orchestrator) over nodes (burrowd), reachable by the burrow CLI, TypeScript and Python SDKs or gRPC",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: true,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: null,
      desktop: true,
      mobile: false,
      browser: null,
      egressControl: true,
      autoSleep: true,
      api: true,
      sdk: true,
      cli: true,
      mcp: false,
      webhook: false,
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/cav-re/silo",
      verifiedAt: "2026-12-22",
      costSummary:
        "Free and self-hosted under AGPL-3.0, with the TypeScript and Python SDKs under MIT; there is no managed service, so the cost is your own KVM hardware. A hosted alternative, BoxCompute, is linked from the docs but priced separately.",
      billingUnit: "self-hosted (AGPL-3.0)",
      transparency: "official_verified",
    },
    techSpecs: {
      bootTime: "Sandboxes restore from a warm snapshot rather than boot (no latency published)",
      networkIsolation:
        "No egress by default: traffic is allowed by domain or CIDR, every decision is audited, the proxy adds API keys host-side so the guest never holds them, and TLS inspection, request rules and live policy updates are supported",
      operatingSystems: [
        "Linux (KVM host and guest)",
        "macOS (Virtualization.framework)",
        "Windows",
      ],
    },
    overview:
      "Cav Silo is a self-hosted platform that runs untrusted code, such as agent output, user submissions or build steps, in microVMs on hardware you own. An orchestrator places sandboxes across nodes that boot Firecracker or Cloud Hypervisor guests on KVM, or macOS guests under Virtualization.framework, and every sandbox gets its own kernel and disk with a network that refuses connections until a rule allows them. Sandboxes restore from warm snapshots with preserved memory, commands, files, user accounts and disk I/O are managed through the API, and persistence covers suspend, resume, snapshots and forks. The docs also cover egress policy with TLS inspection and secrets brokering, a display for desktop workloads, and templates from OCI images, Sandbox Kits and OS installers.",
    keyFeatures: [
      "Firecracker and Cloud Hypervisor microVMs on your own KVM hosts, plus macOS VMs",
      "Default-deny egress with audited domain/CIDR rules, TLS inspection and host-side credential brokering",
      "Warm snapshots, suspend with memory intact, resume, snapshot and fork",
      "Templates from OCI images, Sandbox Kits, disk images and macOS or Windows installers",
      "TypeScript and Python SDKs (MIT), a burrow CLI and a gRPC API",
      "Self-hosted only under AGPL-3.0; no managed service to sign up for",
    ],
    sampleCode: {
      language: "typescript",
      filename: "cav_silo_sandbox.ts",
      code: `import { Sandbox } from "@pixec/burrow"

await using sandbox = await Sandbox.create({ template: "python:3.12-slim" })
const { stdout } = await sandbox.execFile("python3", ["-c", "print(1 + 1)"])
console.log(stdout.trim()) // 2`,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "memory",
      resumeTime: "Restored from a warm snapshot instead of booted (no latency published)",
    },
    sdkLanguages: ["TypeScript", "Python"],
    openSource: true,
    featured: false,
    rating: 4.3,
    status: "active",
    alternatives: ["firecracker", "kata-containers", "e2b"],
    relatedGuideIds: [
      "firecracker-vs-docker-vs-gvisor",
      "egress-and-credential-isolation",
      "self-hosted-vs-cloud",
    ],
    createdAt: "2026-12-22",
    updatedAt: "2026-12-22",
  },
  {
    id: "atelier",
    slug: "atelier",
    name: "Atelier",
    description:
      "Self-hosted micro-VM sandboxes for coding agents: each sandbox is a Kata Containers VM on Kubernetes (a Docker container in local mode), with prebuilds, pause/resume/snapshot/fork, a web console, SSH and an MCP server covering 13 sandbox tools.",
    logo: "AT",
    logoBg: "#111827",
    logoTextColor: "#FDE68A",
    website: "https://github.com/KONFeature/atelier",
    documentation: "https://github.com/KONFeature/atelier#readme",
    github: "https://github.com/KONFeature/atelier",
    githubStars: 15,
    productType: "open_source_tool",
    categories: ["Self-hosted", "AI Agent Sandbox", "MicroVM"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: false,
      other: [
        "Production mode runs each sandbox as a Kata Containers VM on Kubernetes (k3s with /dev/kvm, TopoLVM snapshots, BuildKit)",
        "Local mode runs sandboxes as Docker containers, not VMs",
        "Prebuilds are snapshot-backed copy-on-write clones, with an optional warm pool for fast spawns",
        "A static Rust agent inside each sandbox handles processes, files, exec, terminal and ACP agent tasks behind a bearer token",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: true,
      egressControl: null,
      autoSleep: true,
      api: true,
      sdk: false,
      cli: false,
      mcp: true,
      webhook: false,
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/KONFeature/atelier",
      verifiedAt: "2026-12-22",
      costSummary:
        "Free and open source under MIT, with no hosted service or rate card; the cost is the Kubernetes cluster, bare-metal /dev/kvm hosts and storage you run it on.",
      billingUnit: "self-hosted (MIT)",
      transparency: "official_verified",
    },
    techSpecs: {
      networkIsolation:
        "In cluster mode the VM is the boundary: agents approve their own permission requests because isolation comes from the Kata VM. Local mode trusts the Docker container instead, and public ports sit behind forward-auth by default",
      operatingSystems: ["Linux (Kata Containers on Kubernetes or Docker)"],
    },
    overview:
      "Atelier is a self-hosted platform that gives coding agents a sandbox with a repository checked out, an agent harness and optional tools such as code-server and a browser. In production each sandbox is a Kata Containers VM on Kubernetes, while local mode runs Docker containers and is explicitly not a VM. Sandboxes can be created from a repo, a prebuild or a snapshot, then paused, resumed, snapshotted, forked and destroyed; idle sandboxes pause automatically and wake when opened. Prebuilds clone, install and build once, snapshot the volume and boot later sandboxes from copy-on-write clones, with an optional warm pool. A React console, an MCP server with 13 sandbox tools and 4 admin tools, SSH over the server's gateway and per-port HTTPS URLs give humans and agents the same control surface, and agent tasks run over ACP with their git results retained.",
    keyFeatures: [
      "Kata Containers VM per sandbox on Kubernetes, or Docker containers in local mode",
      "Create from a repo, prebuild or snapshot; pause, resume, snapshot, fork, destroy",
      "Prebuilds with copy-on-write clones and an optional warm pool",
      "13-tool MCP server plus a web console, SSH gateway and per-port HTTPS URLs",
      "Coding agents (OpenCode or pi) over ACP with git results kept per task",
      "MIT self-hosted; a GitHub Action reviews pull requests inside a sandbox",
    ],
    sampleCode: {
      language: "bash",
      filename: "atelier_local.sh",
      code: `GITHUB_TOKEN=$(gh auth token) docker compose -f docker-compose.local.yml up
# console: http://127.0.0.1:8080 · API: :4000
claude mcp add --transport http atelier https://<host>/mcp`,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "memory",
      resumeTime:
        "A warm-pool spawn takes one to two seconds; otherwise resume wakes the paused sandbox on access",
      sessionLimit:
        "Idle sandboxes pause automatically; a service account's paused sandbox can be destroyed after a limit",
    },
    openSource: true,
    featured: false,
    rating: 4.2,
    status: "active",
    alternatives: ["coder", "opensandbox", "firecracker"],
    relatedGuideIds: [
      "self-hosted-vs-cloud",
      "firecracker-vs-docker-vs-gvisor",
      "ai-agent-sandbox-guide",
    ],
    createdAt: "2026-12-22",
    updatedAt: "2026-12-22",
  },
  {
    id: "metacomputer",
    slug: "metacomputer",
    name: "metacomputer",
    description:
      "Open-source desktop computer for AI agents: an Ubuntu or macOS VM on an Apple silicon Mac, a Mac you own, or Ubuntu on your own server or cloud account, driven through the accessibility tree with screen recording, a network allowlist and credential injection.",
    logo: "MC",
    logoBg: "#111827",
    logoTextColor: "#C4B5FD",
    website: "https://metavert.io/metacomputer",
    documentation: "https://github.com/metavert-io/metacomputer#readme",
    github: "https://github.com/metavert-io/metacomputer",
    githubStars: 14,
    productType: "open_source_tool",
    categories: ["Self-hosted", "Cloud Desktop", "AI Agent Sandbox"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Ubuntu or macOS desktop VM run by mcomp-vm, metacomputer's build of Lume, on Apple's Virtualization.framework",
        "The VM's only network path is the mcomp-netgw gateway, which reaches the public internet and nothing of yours",
        "Also deploys Ubuntu to your own server or cloud account (EC2, Oracle, Hetzner, DigitalOcean, Vultr, Fly Sprites, Vercel Sandbox, Cloudflare Containers)",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: true,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: false,
      gpu: false,
      desktop: true,
      mobile: false,
      browser: true,
      egressControl: true,
      autoSleep: false,
      api: true,
      sdk: false,
      cli: true,
      mcp: true,
      webhook: false,
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/metavert-io/metacomputer",
      verifiedAt: "2026-12-22",
      costSummary:
        "Free and open source under MIT with no account or subscription from the vendor; the cost is your Mac (about 15 GB free disk, 6 GB for the install) or the cloud account you deploy Ubuntu into.",
      billingUnit: "self-hosted (MIT)",
      transparency: "official_verified",
    },
    techSpecs: {
      bootTime: "About 12 s to boot the VM (vendor measurement)",
      networkIsolation:
        "The VM's only network is a gateway that reaches the public internet and nothing of yours; a per-VM allowlist can be set with metacomputer net allow, and on cloud deployments the provider's firewall or the computer's own firewall applies as well",
      operatingSystems: ["Ubuntu 24.04 (XFCE desktop)", "macOS"],
    },
    overview:
      "metacomputer gives an agent a computer of its own: an Ubuntu or macOS desktop in a virtual machine on an Apple silicon Mac, on another Mac you own, or Ubuntu on your own server or cloud account. The agent reads the screen through the accessibility tree and clicks and types in Firefox, Chrome and desktop apps, records video of what it did, and can hand a CAPTCHA, 2FA prompt or checkout back to you in a live view. The install is one script that builds the VM from Ubuntu's cloud image with Lume and Cua Driver, snapshots it clean, and registers the MCP server with Claude Code and other harnesses. A gateway gives the VM a single network path that reaches the public internet and nothing of yours, a network allowlist can be tightened per task, and on Ubuntu sign-ins can come from a vault on the Mac without the agent seeing the values. It is open source under MIT, with no account or subscription of the vendor's own.",
    keyFeatures: [
      "Ubuntu or macOS desktop VM on your Mac, or Ubuntu on your own server or cloud account",
      "Agent drives the real desktop through the accessibility tree, with Firefox, Chrome and Safari",
      "Video recording and task verification with expected-outcome checks",
      "One-network-path gateway plus per-task site allowlists",
      "Credential vault so sign-ins reach Ubuntu without the agent seeing values",
      "MCP server for Claude Code, Codex, OpenClaw, Gemini CLI, Antigravity and Cursor",
    ],
    sampleCode: {
      language: "bash",
      filename: "metacomputer_setup.sh",
      code: `curl -fsSL https://raw.githubusercontent.com/metavert-io/metacomputer/main/get.sh | bash
metacomputer view --open
metacomputer net allow example.com --for 2h
metacomputer record start demo`,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      resumeTime: "About 12 s to boot the VM; disk volumes survive resets",
    },
    openSource: true,
    featured: false,
    rating: 4.2,
    status: "active",
    alternatives: ["localix-twin", "testmu-embody", "cua"],
    relatedGuideIds: [
      "desktop-environments-guide",
      "self-hosted-vs-cloud",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-22",
    updatedAt: "2026-12-22",
  },
  {
    id: "localix-twin",
    slug: "localix-twin",
    name: "localix-twin",
    description:
      "Gives an AI agent its own screen: macOS and Linux VMs under Apple's Virtualization.framework, an Android emulator and an iOS Simulator on Apple silicon, all driven through one twin CLI and MCP server with screenshots and MP4 recordings.",
    logo: "LT",
    logoBg: "#0B1220",
    logoTextColor: "#FDBA74",
    website: "https://twin.localix.ai",
    documentation: "https://github.com/localixai/localix-twin#readme",
    github: "https://github.com/localixai/localix-twin",
    githubStars: 15,
    productType: "open_source_tool",
    categories: ["Self-hosted", "Cloud Desktop", "Mobile"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "macOS and Linux run as real VMs under Apple's Virtualization.framework, as copy-on-write clones of one image",
        "Android is an Android emulator device, not a VM in this product's sense; iPhone is Xcode's iOS Simulator",
        "Windows is not provided and can only be attached by VNC from a VM you run yourself",
        "Screen, clicks and keys go over VNC; commands, files and video over vsock to a guest agent",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: true,
      mobile: true,
      browser: true,
      egressControl: false,
      autoSleep: false,
      api: true,
      sdk: false,
      cli: true,
      mcp: true,
      webhook: false,
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/localixai/localix-twin",
      verifiedAt: "2026-12-22",
      costSummary:
        "Free and open source under the MIT licence, with downloads from the GitHub releases; you supply an Apple silicon Mac running macOS 15 or newer and about 25 GB of disk for the first macOS image.",
      billingUnit: "self-hosted (MIT)",
      transparency: "official_verified",
    },
    techSpecs: {
      bootTime: "About 4 s for a new macOS or Linux twin (vendor measurement)",
      operatingSystems: ["macOS", "Linux (Ubuntu 24.04)", "Android (emulator)", "iOS (Simulator)"],
    },
    overview:
      "localix-twin gives a coding agent a clean machine to test on without disturbing the developer's own Mac. A macOS or Linux twin is a real VM under Apple's Virtualization.framework, started as a copy-on-write clone of one image; an Android twin is a clone of a device made in Android Studio, and an iPhone twin a device of Xcode's iOS Simulator. One twin binary is both a CLI and an MCP server, and it drives every screen the same way over VNC while commands, files and MP4 recordings go over vsock, so the host needs no Screen Recording or Accessibility permission. The README is explicit about which targets are full VMs and which are an emulator or simulator, and that Windows is only attached by screen from a VM you run yourself.",
    keyFeatures: [
      "macOS and Linux VMs under Virtualization.framework, about 4 s per new twin",
      "Android emulator and iOS Simulator twins driven through the same CLI and MCP server",
      "Screenshots and MP4 recordings of every twin",
      "No Screen Recording or Accessibility permission needed on the host",
      "Copy-on-write clones deleted after each run; hosted GitHub Actions runner recipe",
      "MIT self-hosted for Apple silicon Macs with macOS 15 or newer",
    ],
    sampleCode: {
      language: "bash",
      filename: "twin_first_desktop.sh",
      code: `curl -fsSL https://raw.githubusercontent.com/localixai/localix-twin/main/install.sh | sh
twin create box --os linux
twin up box --wait
twin screenshot box -o box.png
twin record start box`,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      resumeTime: "About 4 s to start a new twin from its image",
    },
    openSource: true,
    featured: false,
    rating: 4.1,
    status: "active",
    alternatives: ["metacomputer", "testmu-embody", "cua"],
    relatedGuideIds: [
      "desktop-environments-guide",
      "mobile-sandboxes-guide",
      "self-hosted-vs-cloud",
    ],
    createdAt: "2026-12-22",
    updatedAt: "2026-12-22",
  },
  {
    id: "zembed",
    slug: "zembed",
    name: "zembed",
    description:
      "In-process sandbox that an agent harness embeds in its own application: JavaScript and erasable TypeScript cells run in a WebAssembly interpreter with a virtual filesystem, granted tools, host and path permissions, fuel and memory limits, and snapshot/replay.",
    logo: "ZE",
    logoBg: "#0B1220",
    logoTextColor: "#FCA5A5",
    website: "https://zembed.sh",
    documentation: "https://zembed.sh/docs",
    github: "https://github.com/wevm/zembed",
    githubStars: 8,
    productType: "runtime_engine",
    categories: ["Code Execution", "Self-hosted", "AI Agent Sandbox"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Userspace runtime, not a VM: the sandbox core is a WebAssembly module loaded into the host process",
        "JavaScript and erasable TypeScript cells run in an interpreter with fresh globals per exec",
        "Tools the harness grants decide what code can call (JavaScript, files, network, custom actions)",
        "Limits are written as fuel for interpreter work and memoryBytes for a 64 MiB guest heap",
        "Rust, TypeScript, Zig and Swift SDKs load the same core",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: true,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: true,
      sdk: true,
      cli: false,
      mcp: false,
      webhook: false,
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/wevm/zembed",
      verifiedAt: "2026-12-22",
      costSummary:
        "Free and open source under Apache-2.0; the sandbox is an embedded library with no hosted service or vendor rate card.",
      billingUnit: "self-hosted (Apache-2.0)",
      transparency: "official_verified",
    },
    techSpecs: {
      maxRam: "64 MiB guest heap (memoryBytes)",
      networkIsolation:
        "No ambient authority: code reaches only the tools, paths, variables and hosts the harness grants, and a network tool is opt-in; earlier-released runs draw on the parent's memory",
      operatingSystems: ["Cross-platform (WebAssembly core; Node.js, Rust, Zig, Swift hosts)"],
    },
    overview:
      "zembed is an embeddable sandbox for agent harnesses: the harness creates a sandbox in its own process and decides what code inside it can reach. A sandbox holds tools the code may call, a virtual filesystem shared with the application, permissions over paths, variables and hosts, and limits on work and memory. Code runs with exec, which runs a script to the end, or spawn, which lets the harness answer calls the sandbox cannot and supports snapshot and replay. The core is a WebAssembly runtime, not a VM, with fuel for interpreter work capped at 10 billion units and a 64 MiB guest heap; each exec gets fresh globals, and the same core is exposed to TypeScript, Rust, Zig and Swift hosts.",
    keyFeatures: [
      "Embeddable in-process sandbox for agent harnesses, with no VM or container",
      "JavaScript and erasable TypeScript with virtual filesystem and granted tools",
      "Permissions for paths, variables and hosts; network tool is opt-in",
      "Fuel and memory limits, cancellation, scopes and views",
      "exec for scripts and spawn for harness-driven runs with snapshot and replay",
      "Apache-2.0 with TypeScript, Rust, Zig and Swift SDKs",
    ],
    sampleCode: {
      language: "typescript",
      filename: "zembed_sandbox.ts",
      code: `import { Sandbox } from 'zembed'
import { javascript } from 'zembed/tools'

await using sandbox = await Sandbox.create({ tools: [javascript({ lib: ['web'] })] })
const result = await sandbox.js.exec('6 * 7')
if (result.status !== 'ok') throw new Error(result.status)
console.log(result.value) // 42`,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "memory",
      resumeTime: "In-process: a new sandbox or cell is immediate",
    },
    sdkLanguages: ["TypeScript", "Rust", "Zig", "Swift"],
    openSource: true,
    featured: false,
    rating: 4.2,
    status: "beta",
    alternatives: ["jillclimb", "runno", "sablejs"],
    relatedGuideIds: [
      "self-hosted-vs-cloud",
      "sandbox-escapes-guide",
      "how-to-build-agent-environment",
    ],
    createdAt: "2026-12-22",
    updatedAt: "2026-12-22",
  },
  {
    id: "mantrap",
    slug: "mantrap",
    name: "mantrap",
    description:
      "Local-first CLI that runs untrusted commands in a deny-by-default bubblewrap sandbox: only listed paths and environment variables are visible, no network unless an allowlist says so, seccomp and resource limits apply, and every run is written to a signed, tamper-evident audit log.",
    logo: "MT",
    logoBg: "#111827",
    logoTextColor: "#FCA5A5",
    website: "https://github.com/arynull/mantrap",
    documentation: "https://github.com/arynull/mantrap#readme",
    github: "https://github.com/arynull/mantrap",
    githubStars: 24,
    productType: "open_source_tool",
    categories: ["Self-hosted", "AI Agent Sandbox", "Code Execution"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "No VM: bubblewrap user namespaces with a read-only bind set, --unshare-all and --die-with-parent",
        "A classic-BPF seccomp denylist at off, default or strict level is applied through bwrap --seccomp",
        "Network is none, host or an allowlist proxy that pins DNS answers and refuses private addresses",
        "Resource limits use RLIMIT_AS, RLIMIT_CPU, RLIMIT_NPROC and a wall-clock timeout",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: true,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: false,
      sdk: false,
      cli: true,
      mcp: false,
      webhook: false,
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/arynull/mantrap",
      verifiedAt: "2026-12-22",
      costSummary:
        "Free and open source under MIT with no hosted service or vendor rate card; it needs Linux, Python 3.10 or newer and bubblewrap, and rsync for workspace snapshots.",
      billingUnit: "self-hosted (MIT)",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "Bounded by RLIMIT_CPU and RLIMIT_NPROC, not by a fixed vCPU count",
      maxRam: "Optional RLIMIT_AS byte cap (needs prlimit)",
      bootTime: "No boot: bubblewrap starts the workload directly",
      networkIsolation:
        "Network mode none by default, or an allowlist proxy that resolves names itself, pins answers against DNS rebinding, refuses loopback, private, link-local and cloud-metadata addresses, and audits each allowed and denied connection",
      operatingSystems: ["Linux (bubblewrap; the workload shares the host kernel)"],
    },
    overview:
      "mantrap exists for one job: run a command that might be hostile without letting it reach anything you did not list. Each run builds a bubblewrap invocation with read-only mounts for the paths in fs.read, writable mounts for fs.write, a cleared environment with only allowed variables, no network unless the policy names domains, and a seccomp denylist; if the preflight cannot enforce the sandbox, the command never starts. Approval gates pause the workload until a human answers once, always or deny, and CI can fail closed with --yes. Every run, network decision, gate and snapshot is appended to an Ed25519-signed hash chain that is re-verified before the next run, and the workspace can be snapshotted and rolled back from a manifest of file sizes and SHA-256 hashes. This is a kernel-level namespace sandbox, not a virtual machine, and the README says so by construction.",
    keyFeatures: [
      "Deny-by-default bubblewrap sandbox with a fail-closed preflight",
      "fs.read and fs.write mount lists, environment allowlist and secret broker",
      "Network off, host or domain allowlist with DNS pinning and SSRF protection",
      "seccomp denylist at off, default or strict level; rlimit and timeout caps",
      "Approval gates for exec, network and write rules",
      "Signed, hash-chained audit log plus workspace snapshots and rollback",
    ],
    sampleCode: {
      language: "bash",
      filename: "mantrap_run.sh",
      code: `pip install mantrap
mantrap init
mantrap run -- python3 agent.py "summarize logs"
mantrap audit --verify`,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "none",
      resumeTime: "No machine to resume: each run starts and ends with the command",
      sessionLimit:
        "A wall-clock timeout kills the process group, and the workspace can be snapshotted before a run and restored afterwards",
    },
    openSource: true,
    featured: false,
    rating: 4.3,
    status: "active",
    alternatives: ["agent-safehouse", "ai-jail", "bubblewrap"],
    relatedGuideIds: [
      "self-hosted-vs-cloud",
      "sandbox-escapes-guide",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-22",
    updatedAt: "2026-12-22",
  },
  {
    id: "lazaret",
    slug: "lazaret",
    name: "Lazaret",
    description:
      "Quarantine station for coding agents on your own Linux or Mac: a small Linux VM with no network card, a host-side gateway that decides by domain what leaves, bound credentials kept outside the VM, synced folders and terminals over vsock.",
    logo: "LZ",
    logoBg: "#0B1220",
    logoTextColor: "#A5F3FC",
    website: "https://github.com/dusanx/lazaret",
    documentation: "https://github.com/dusanx/lazaret#readme",
    github: "https://github.com/dusanx/lazaret",
    githubStars: 2,
    productType: "open_source_tool",
    categories: ["Self-hosted", "AI Agent Sandbox", "MicroVM"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Cloud Hypervisor on KVM on x86-64 Linux, or Apple's Virtualization.framework on Apple silicon",
        "The guest has no network card; every connection crosses a host-side HTTP proxy gateway",
        "Guest access is over vsock only: no SSH server and no service manager inside",
        "A read-only Debian base with separate disks for system changes and /home",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: false,
      sdk: false,
      cli: true,
      mcp: false,
      webhook: false,
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/dusanx/lazaret",
      verifiedAt: "2026-12-22",
      costSummary:
        "Free and open source under Apache-2.0 with no hosted service or vendor rate card; it needs Linux with KVM on x86-64, or macOS 13 or newer on Apple silicon.",
      billingUnit: "self-hosted (Apache-2.0)",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "Half the host CPUs by default, up to 4; set per machine",
      maxRam: "2 GB by default; set per machine",
      bootTime: "Well under a second (vendor-claimed)",
      networkIsolation:
        "No network card in the guest: a host gateway resolves domains itself, refuses loopback, private, link-local and cloud-metadata addresses, logs every connection, and asks before an unlisted domain is allowed; ssh and plain TCP can only leave through a proxy command",
      operatingSystems: ["Linux (x86-64 KVM host and Debian guest)", "macOS (Apple silicon host)"],
    },
    overview:
      "Lazaret calls itself a quarantine station because that is the shape of it: a small Linux VM where a coding agent works freely, and a boundary that inspects everything crossing it. The guest boots in well under a second, has no network card, runs only Lazaret's init and your sessions, and is reached from the host over vsock rather than SSH. Network goes through a host gateway that looks up domains itself, refuses your LAN, host, loopback and cloud metadata, logs each connection and asks about domains the per-machine firewall does not list. A bound Claude Code token stays out of the VM: the guest gets a placeholder and the gateway adds the real token for the one service it belongs to. Synced folders are copies rather than shares, changes to files that would run code on the host are held for review, and guest terminal escapes that reach outside the terminal are filtered. The author calls it early but in daily use and warns that the machine folder layout may still change.",
    keyFeatures: [
      "Linux VM on Cloud Hypervisor/KVM or Apple's Virtualization.framework, booting in under a second",
      "No network card; a host gateway with per-domain firewall and approval prompts",
      "Credential binding so the agent's token never enters the VM",
      "Synced folders with review of files that run code on the host",
      "Terminals and shells over vsock; optional nested KVM and host port forwarding",
      "Machine clone and disk resize; reproducible builds from pinned sources",
    ],
    sampleCode: {
      language: "bash",
      filename: "lazaret_machine.sh",
      code: `curl -fLo lazaret https://github.com/dusanx/lazaret/releases/latest/download/lazaret-x86_64-linux
chmod +x lazaret
lazaret init my-first-machine --cpus 4 --memory-gb 8
lazaret start my-first-machine
lazaret attach my-first-machine`,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      resumeTime: "Boots in well under a second (vendor-claimed)",
      sessionLimit:
        "Machines persist until stopped; system changes can be reset while /home is kept",
    },
    openSource: true,
    featured: false,
    rating: 3.9,
    status: "beta",
    alternatives: ["agent-safehouse", "volent", "cav-silo"],
    relatedGuideIds: [
      "egress-and-credential-isolation",
      "self-hosted-vs-cloud",
      "firecracker-vs-docker-vs-gvisor",
    ],
    createdAt: "2026-12-22",
    updatedAt: "2026-12-22",
  },
  {
    id: "stepvm",
    slug: "stepvm",
    name: "stepvm",
    description:
      "KVM microVM engine for stateful agents that snapshots memory and disk on every step, rolls a live VM back in place on the same file descriptor, forks parallel branches over shared memory, and exposes the whole loop through a CLI, a Python SDK and a local HTTP daemon.",
    logo: "SV",
    logoBg: "#0B1220",
    logoTextColor: "#FDE68A",
    website: "https://github.com/zegging/stepvm",
    documentation: "https://github.com/zegging/stepvm#readme",
    github: "https://github.com/zegging/stepvm",
    githubStars: 1,
    productType: "microvm_hypervisor",
    categories: ["MicroVM", "Self-hosted", "Code Execution"],
    runtime: {
      firecracker: true,
      docker: false,
      gvisor: false,
      other: [
        "Firecracker with a patched guest kernel and envd, on hardware /dev/kvm",
        "A guest kernel driver passes free-page and filesystem block bitmaps to the VMM so snapshots keep only live memory and disk",
        "A step-daemon bakes OCI images into a warm State_0 and manages isolated network namespaces and TAP devices",
        "Branching maps one shared memfd across VMs and serves reads through userfaultfd",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: true,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: null,
      autoSleep: false,
      api: true,
      sdk: true,
      cli: true,
      mcp: false,
      webhook: false,
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/zegging/stepvm",
      verifiedAt: "2026-12-22",
      costSummary:
        "Free and open source with the user-space crates, CLI, Python SDK and patches under Apache-2.0 and the guest kernel driver under GPL-2.0-only; there is no hosted service or vendor rate card.",
      billingUnit: "self-hosted (Apache-2.0; guest driver GPL-2.0-only)",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "Set per sandbox (4 vCPU in the published benchmarks)",
      maxRam: "Set per sandbox (4 GiB in the published benchmarks)",
      bootTime:
        "About 2.9 s to bake a State_0 image, then sandboxes launch from it (vendor measurement)",
      networkIsolation:
        "Each sandbox runs in its own network namespace with TAP networking; egress policy beyond that is not documented",
      operatingSystems: ["Linux (x86-64 KVM host and guest)"],
    },
    overview:
      "stepvm is a microVM engine built for agents that try things and need to undo them. Every step command commits a differential snapshot of memory and disk, a checkout restores a live VM to an earlier state in place on the same Firecracker process instead of spawning a new one, and a fork creates parallel branches that share one memory image until a branch writes. Its design leans on a patched guest kernel that reports free pages and filesystem blocks, a copy-on-write radix tree over 4 KiB slots, and hole punching to reclaim deleted snapshot blocks on NVMe. A local daemon bakes OCI images into a warm starting state, and a CLI, a zero-dependency Python SDK and an HTTP/JSON API drive it. This is a very new v0.1 with a single star and no third-party adoption, and every latency and memory figure comes from the author's own bare-metal benchmark suite, so treat the performance claims as vendor-reported.",
    keyFeatures: [
      "Per-step differential memory and disk snapshots in milliseconds (vendor-claimed)",
      "In-place rollback on the same vm_fd without restarting processes (vendor-claimed)",
      "Zero-copy parallel branching over a shared memfd (vendor-claimed)",
      "Hole-punch garbage collection that reclaims deleted snapshot blocks online",
      "OCI image to warm State_0 baking, isolated netns/TAP per sandbox",
      "CLI, Python SDK and local HTTP/JSON daemon; Apache-2.0 user space",
    ],
    sampleCode: {
      language: "python",
      filename: "stepvm_sandbox.py",
      code: `from stepvm import Sandbox

with Sandbox.create(image="python:3.12-slim", fs_mode="dax", vcpus=4, mem_mib=4096) as sbx:
    first = sbx.step("echo 'candidate A' > /work/plan.txt")
    sbx.step("rm -f /work/plan.txt")
    sbx.checkout(first.state_id)   # roll back in place
    print(sbx.exec_nosnap("cat /work/plan.txt"))`,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "memory",
      resumeTime:
        "About 13 ms P50 to roll back in place, about 423 ms for an 8-way fork (vendor-reported)",
      sessionLimit:
        "Host resources bound a sandbox; snapshots are retained until the sandbox is destroyed",
    },
    sdkLanguages: ["Python"],
    openSource: true,
    featured: false,
    rating: 3.4,
    status: "beta",
    alternatives: ["firecracker", "e2b", "daytona"],
    relatedGuideIds: [
      "firecracker-vs-docker-vs-gvisor",
      "self-hosted-vs-cloud",
      "ai-agent-sandbox-guide",
    ],
    createdAt: "2026-12-22",
    updatedAt: "2026-12-22",
  },
  {
    id: "home-sandbox",
    slug: "home-sandbox",
    name: "Home Sandbox",
    description:
      "Self-hosted Firecracker microVMs on a Linux host you own, behind an HTTP API and an hsbx CLI: each sandbox gets its own kernel, a read-only EROFS base, a private writable disk and a firewalled path out that cannot reach your LAN or tailnet.",
    logo: "HS",
    logoBg: "#111827",
    logoTextColor: "#A7F3D0",
    website: "https://github.com/pill-tech/home-sandbox",
    documentation: "https://github.com/pill-tech/home-sandbox#readme",
    github: "https://github.com/pill-tech/home-sandbox",
    githubStars: 0,
    productType: "open_source_tool",
    categories: ["MicroVM", "Self-hosted", "AI Agent Sandbox"],
    runtime: {
      firecracker: true,
      docker: false,
      gvisor: false,
      other: [
        "KVM and Firecracker, one jailed VMM per sandbox under its own UID",
        "Read-only Ubuntu 24.04 EROFS bases (base, dev, docker) plus saved warm bases",
        "Docker can run inside a sandbox started from the docker base",
        "Egress profiles: direct-nat, wireguard-killswitch or none, with nftables isolation between bridges",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: true,
      sdk: false,
      cli: true,
      mcp: false,
      webhook: false,
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/pill-tech/home-sandbox",
      verifiedAt: "2026-12-22",
      costSummary:
        "Free and open source under Apache-2.0 OR MIT, with no hosted service or vendor rate card; it needs Ubuntu 24.04 or Debian 12/13 on x86-64 with /dev/kvm.",
      billingUnit: "self-hosted (Apache-2.0 OR MIT)",
      transparency: "official_verified",
    },
    techSpecs: {
      networkIsolation:
        "A sandbox can never reach the host's LAN, tailnet, loopback, link-local or other private ranges; the host firewall is in place before the sandbox bridge comes up, bridge ports are isolated from each other, and the API listens on loopback with a bearer token",
      operatingSystems: ["Linux (Ubuntu 24.04 guest; Ubuntu 24.04 or Debian 12/13 host)"],
    },
    overview:
      "Home Sandbox puts disposable and persistent Firecracker microVMs on a Linux machine you own and wraps them in a small HTTP API plus the hsbx CLI. Each sandbox is a KVM guest with its own kernel, a read-only EROFS base image, a private writable disk and a firewalled way out; the host firewall has a hard block on the host's LAN, tailnet, loopback and link-local ranges, and refuses the cloud metadata address. Sandboxes can be ephemeral or persistent, started from a base, a saved warm base or the docker base, and driven from a shell or scripted through the published OpenAPI 3.1 file. It installs on an existing host with the release installer or from a bare-metal ISO, and every release file is checked against a SHA256SUMS signed keyless with cosign. The project is new: first release v1.0.1 on 2026-12-21, three commits and no stars at the time of this review.",
    keyFeatures: [
      "Firecracker microVM per sandbox with its own kernel and jailed VMM",
      "Read-only EROFS bases for base, dev and docker workloads",
      "Ephemeral or persistent sandboxes; stop, resume and move between bases",
      "direct-nat, WireGuard-killswitch or no egress, with host firewall isolation",
      "HTTP + SSE + WebSocket API with OpenAPI 3.1 and an hsbx CLI over it",
      "Existing-host installer and bare-metal ISO with cosign-signed checksums",
    ],
    sampleCode: {
      language: "bash",
      filename: "hsbx_run.sh",
      code: `hsbx run --base dev -- make test
hsbx up work --base dev
hsbx exec work -- git status
hsbx stop work`,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      resumeTime: "Resume from a stopped persistent sandbox with hsbx resume --wait",
      sessionLimit:
        "Ephemeral sandboxes are destroyed on stop; persistent ones survive stops and restarts until deleted",
    },
    openSource: true,
    featured: false,
    rating: 3.6,
    status: "beta",
    alternatives: ["firecracker", "cav-silo", "coder"],
    relatedGuideIds: [
      "firecracker-vs-docker-vs-gvisor",
      "self-hosted-vs-cloud",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-22",
    updatedAt: "2026-12-22",
  },
  {
    id: "goodpotato",
    slug: "goodpotato",
    name: "GoodPotato",
    description:
      "Sandbox router with one HTTPS API, TypeScript and Python SDKs and an MCP server: it picks the cheapest or fastest live sandbox across hosted providers, fails over when one cannot start a job, runs one command with uploaded and returned files, and kills the sandbox on exit.",
    logo: "GP",
    logoBg: "#1C1917",
    logoTextColor: "#FBBF24",
    website: "https://goodpotato.io",
    documentation: "https://goodpotato.io/docs",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Code Sandbox"],
    runtime: {
      firecracker: null,
      docker: false,
      gvisor: false,
      other: [
        "Not a runtime of its own: the sandbox runs on whichever provider the router selects",
        "The public leaderboard records each provider's isolation kind, and a request can require one of firecracker, gvisor, container, microvm or vm",
        "Firecracker, gVisor, container, microVM and full-VM providers are all routed, so the boundary differs per request",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: false,
      fork: false,
      gpu: true,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: false,
      autoSleep: null,
      api: true,
      sdk: true,
      cli: false,
      mcp: true,
      webhook: true,
    },
    lifecycle: {
      idleBilling: "wall_clock",
      pauseRetains: "none",
      sessionLimit:
        "Every sandbox has a TTL (300 s by default); one-shot runs always end with the job, and provider plan limits cap the longest lifetime",
    },
    sdkLanguages: ["TypeScript", "Python"],
    pricing: {
      model: ["Pay as you go"],
      freeTier: true,
      pricingUrl: "https://goodpotato.io/pricing",
      verifiedAt: "2026-12-23",
      costSummary:
        "Prepaid credits are charged at the provider's own list price, billed by the second, with an 8% + $0.50 fee on each top-up ($10 minimum) plus tax. Connecting your own provider keys carries a $0 platform fee and the provider bills you directly. GitHub sign-in with a verified, non-throwaway email (a GitHub account must be at least 30 days old) grants a one-time $5 CPU-only credit that cannot pay for hosted GPU sandboxes and expires after 30 days, and the daily account budget is $50.",
      billingUnit: "per second at the routed provider's list price",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "4 vCPU in the large CPU size; each provider's plan may cap lower",
      maxRam: "8 GiB in the large CPU size; each provider's plan may cap lower",
      storageLimit:
        "Ephemeral per-provider disk, with published sizes on the live leaderboard such as 2 GiB on Northflank CPU and 40 GiB on Cubicle",
      bootTime:
        "Not published as a guarantee; on 2026-12-23 the public leaderboard reported measured cold-start p50 values of 0.27-0.40 s on Modal, 1.08-1.18 s on Daytona, 1.4 s on E2B, 1.7 s on Cubicle, 1.9 s on Lizard, 3.8 s on InstaBox and 7.3 s on Northflank, with other providers having no reading",
      networkIsolation:
        "The routed provider's boundary, optionally narrowed per request by an isolation allowlist (firecracker, gvisor, container, microvm, vm) and an EU/US region constraint. `egressHosts` is a reachability requirement, not a firewall: it picks providers whose plan can reach those hostnames, does not deny other destinations, and a sandbox reached through the E2B-compatible endpoint always has open internet because `allow_internet_access=false` is refused. The docs state plainly that Firecracker or VM isolation does not satisfy a confidential-computing requirement.",
      operatingSystems: ["Linux (per routed provider)"],
    },
    overview:
      "GoodPotato (\"Potato API\") is the router shape of the sandbox market: instead of owning a runtime it holds accounts with many sandbox providers, measures each one's live price, cold start and uptime on a public leaderboard, and places a job on the cheapest healthy candidate. A single `POST /v1/run` creates a sandbox, writes the files you send, runs one shell command, reads back named outputs and terminates the machine, returning an itemised micro-USD receipt, while multi-step work uses the sandbox endpoints and their TTLs. Because the provider is chosen per request, the containment boundary is the provider's, and the API is candid about it: a caller can require an isolation kind, or list the hostnames a sandbox must be able to reach, rather than assume every route is a microVM or that egress can be denied. It is a thin commercial layer over other vendors' infrastructure, so its value is procurement, failover and a uniform receipt rather than a new isolation primitive, and it should be read that way in this catalogue.",
    keyFeatures: [
      "One API across hosted sandbox providers, with TypeScript and Python SDKs",
      "Auto-routing by live price, measured speed or region, with automatic failover",
      "One-shot runs that create, execute and destroy a sandbox in a single request",
      "Per-request isolation allowlist (firecracker, gvisor, container, microvm, vm)",
      "Public leaderboard publishing live price, cold start and 24 h uptime",
      "Itemised per-run receipt; prepaid credits or bring-your-own provider keys",
      "Hosted MCP server and an installable agent skill",
      "An E2B-compatible endpoint for existing E2B SDK code",
    ],
    sampleCode: {
      language: "bash",
      filename: "goodpotato_run.sh",
      code: `# Auto-route to the cheapest healthy CPU sandbox and run one command
curl -sS --fail-with-body -X POST https://api.goodpotato.io/v1/run \\
  -H "Authorization: Bearer $POTATO_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"cmd": "uname -a", "region": "eu"}'

# Require a Firecracker-class boundary and a ten-minute command timeout
curl -sS --fail-with-body -X POST https://api.goodpotato.io/v1/run \\
  -H "Authorization: Bearer $POTATO_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"cmd": "python3 -c \\"print(6*7)\\"", "isolation": ["firecracker"], "size": "small", "timeoutMs": 600000}'`,
    },
    openSource: false,
    featured: false,
    rating: 3.9,
    status: "active",
    alternatives: ["e2b", "daytona", "modal", "boxrouter"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "firecracker-vs-docker-vs-gvisor",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-23",
    updatedAt: "2026-12-23",
  },
  {
    id: "ghostdock",
    slug: "ghostdock",
    name: "Ghostdock",
    description:
      "Agent-operated Linux machine infrastructure: a CLI, MCP server and REST API let an agent provision Ubuntu VMs (KVM guests with their own kernel on Ghostdock Cloud, Incus system containers on a server you connect), publish any port on a public HTTPS URL with wake-on-request, attach storage Disks, and connect database clients through a TLS TCP URL.",
    logo: "GD",
    logoBg: "#111827",
    logoTextColor: "#A5B4FC",
    website: "https://ghostdock.ai",
    documentation: "https://docs.ghostdock.ai/getting-started/first-vm.md",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Cloud Computer", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: false,
      other: [
        "Ghostdock Cloud VMs are KVM virtual machines with their own kernel, each with its virtual hardware in a separate unprivileged jail, routed rather than bridged networking, and nested virtualization off; the guest runs Ubuntu 26.04's own server kernel, unchanged, with loadable modules and no /dev/kvm",
        "On your own server a VM is an Incus system container sharing that server's kernel by default (a Docker host is also offered, with the isolation limits the docs state), so the hard-boundary story is the Cloud side",
        "Docker and systemd are inside the guest, so a VM can host containers of its own",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: false,
      desktop: true,
      mobile: false,
      browser: true,
      egressControl: true,
      autoSleep: true,
      api: true,
      sdk: false,
      cli: true,
      mcp: true,
      webhook: null,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "memory",
      resumeTime:
        "On Ghostdock Cloud a sleeping VM keeps its memory and wakes in about a second with every process, shell and browser tab where it was; on an Incus host it wakes in a moment once its memory is paged back from swap",
      sessionLimit:
        "Idle stop after 20 minutes by default (15 in the trial); a stopped VM is deleted after 14 days unless it is kept",
    },
    pricing: {
      model: ["Free Tier", "Subscription"],
      freeTier: true,
      pricingUrl: "https://docs.ghostdock.ai/getting-started/pricing.md",
      verifiedAt: "2026-12-23",
      costSummary:
        "Running on your own server is free on every plan. Ghostdock Cloud is priced per organisation by the size of its Cloud host, a flat monthly fee and nothing by the hour: Starter EUR 10 for 2 vCPU / 4 GiB / 50 GiB, Team EUR 39 for 8 vCPU / 16 GiB / 160 GiB, Scale EUR 69 for 16 vCPU / 32 GiB / 250 GiB, plus VAT where it applies. A three-day trial of a 2 vCPU / 4 GiB host needs no card.",
      billingUnit: "flat monthly fee per Cloud host",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "16 vCPU in the Scale Cloud host; a VM may not be larger than its host",
      maxRam: "32 GiB in the Scale Cloud host; VMs may autoscale into their host's spare memory",
      storageLimit:
        "250 GiB included on the Scale Cloud host; VMs on your own server are limited only by its disk",
      bootTime:
        "Not published as a figure; the docs describe VMs that start in seconds and a create that returns once the VM is running",
      networkIsolation:
        "A per-VM firewall governs every connection, with outbound rules of anywhere, nothing, or only named domains and IPv4 ranges; a Windows/macOS-style GUI is not exposed, but a browser desktop image is available. Credential handoff is a first-class flow (secrets generated inside the VM or entered by the person on a handoff URL). On Ghostdock Cloud the VM is a KVM guest with its virtual devices jailed on the host and its network routed rather than bridged; on a connected server an Incus system container shares that server's kernel, and the platform agent is confined to a restricted, unprivileged Incus project.",
      operatingSystems: ["Ubuntu 26.04 (Server or desktop image)"],
    },
    overview:
      "Ghostdock inverts the usual agent-sandbox pitch: rather than giving an agent a throwaway sandbox, it gives it a machine it can keep. An agent signs the user up, provisions a VM, deploys a Compose project, publishes a port behind HTTPS with wake-on-request, attaches a Disk, exposes a database port through a TLS TCP URL and, on paid plans, serves VM URLs under a custom domain, all through one CLI, an MCP server or a REST API. The VM is a real Ubuntu machine running Ubuntu's own server kernel with systemd, Docker and SSH, so the mental model is a VPS the agent operates rather than a bespoke runtime. The isolation boundary differs by deployment and the docs say so: on Ghostdock Cloud each VM is a KVM guest with its own kernel and jailed virtual hardware, while on a server you connect a VM is an Incus system container sharing that server's kernel plus a Docker-host option. Sleep is the cost lever: an idle VM drops its memory to swap and wakes where it left off, and a Cloud plan is a flat monthly rate for a host of a given size, not a per-hour meter. This is deliberately a different trade-off from microVM seconds: it suits long-lived services and agent workspaces, not thousands of short executions, and the docs are explicit that a Docker host's socket is as powerful as root. The entry should be read as VM infrastructure with an agent-native control plane, not as a hardened multi-tenant microVM runtime.",
    keyFeatures: [
      "Agent-first CLI, MCP server and REST API for provisioning VMs",
      "Full Ubuntu 26.04 machine with its own kernel, Docker, SSH and systemd",
      "Public HTTPS URL for any port, with wake-on-request",
      "Sleep with memory retained, waking where the VM left off",
      "Per-VM firewalls with outbound domain and CIDR allowlists",
      "Snapshots, restores and clones, including into another organisation",
      "Runs on Ghostdock Cloud or on an Incus/Docker server you connect",
      "Credential handoff flows so secrets never pass through the agent",
    ],
    sampleCode: {
      language: "bash",
      filename: "ghostdock_vm.sh",
      code: `# An agent provisions a VM, puts a service on it and publishes a URL
npx ghostdock login start
npx ghostdock vm up --name my-app
npx ghostdock vm url set my-app 3000 --access public --wake

# Tear the machine down when the job is done
npx ghostdock vm delete my-app`,
    },
    openSource: false,
    featured: false,
    rating: 4.1,
    status: "active",
    alternatives: ["metacomputer", "e2b", "daytona"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "self-hosted-vs-cloud",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-23",
    updatedAt: "2026-12-23",
  },
  {
    id: "liquid-surface",
    slug: "liquid-surface",
    name: "Liquid Surface",
    description:
      "MIT React library that runs agent-written TSX in a Web Worker, compiles it with Sucrase and interprets it in Psychoscript, then renders the returned UI tree with the host application's own components, actions and theme.",
    logo: "LS",
    logoBg: "#FEFEFC",
    logoTextColor: "#1F2937",
    website: "https://liquidsurface.coplane.dev",
    documentation: "https://github.com/coplane/liquid-surface#readme",
    github: "https://github.com/coplane/liquid-surface",
    githubStars: 9,
    productType: "open_source_tool",
    categories: ["Code Sandbox", "AI Agent Sandbox"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "No VM and no container: the guest script runs in a browser Web Worker",
        "Sucrase rewrites TSX to JavaScript and Psychoscript, a confined interpreter, evaluates only that string",
        "The guest has no ambient DOM, fetch or browser storage; the host checks every component name, prop and event before rendering",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: false,
      autoSleep: false,
      api: false,
      sdk: true,
      cli: false,
      mcp: false,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "none",
      resumeTime:
        "In-process: a session starts with the mounted Surface and ends when the worker is terminated",
      sessionLimit:
        "Host waits up to 35 s per frame and 125 s total, with a two-minute interpreter limit per evaluation",
    },
    sdkLanguages: ["TypeScript"],
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/coplane/liquid-surface",
      verifiedAt: "2026-12-23",
      costSummary:
        "Free and MIT-licensed, published to npm as @coplane/liquid-surface v0.1.0. There is no hosted service or vendor rate card; you run it in your own React 19 application.",
      billingUnit: "self-hosted (MIT)",
      transparency: "official_verified",
    },
    techSpecs: {
      storageLimit:
        "No guest filesystem; the script sees only the input, local component constructors and action functions the host exposes",
      bootTime: "In-process: a worker and Psychoscript session start with the mounted component",
      networkIsolation:
        "The run boundary is a Web Worker plus a confined interpreter, not an OS sandbox: worker isolation alone does not block network or storage, so the project's SECURITY.md tells hosts to serve the worker from a controlled origin with a restrictive CSP and to authorize every action server-side.",
      operatingSystems: ["Any modern browser (React 19 host)"],
    },
    overview:
      "Liquid Surface answers a narrow question well: how does an agent return an interactive view instead of a wall of Markdown? The host declares a Zod-typed catalogue of the React components, events and actions it is willing to expose; the agent writes ordinary TSX that composes them; and the library runs that script in a Web Worker, compiling with Sucrase and interpreting with Psychoscript before handing a validated tree back to React. Because the render functions are the host's own components, the result inherits the application's theme, context and design system with no iframe or model provider involved. The containment story is honest and deliberately limited: this is userspace isolation inside the browser tab, not a VM or a container, and the project says so. Its own security model warns that the worker does not by itself restrict network or storage, that a compiler or interpreter bug could expose worker capabilities, and that any exposed action can be called at any time, so hosts must validate and authorize on their server. That makes it a good fit for trusted-enough generated UI in a controlled origin, not a boundary for hostile code. It is a distinct product from LocalSandbox in the same coplane organisation: LocalSandbox is a Python SDK with a simulated shell, while Liquid Surface is a React runtime for agent-authored components.",
    keyFeatures: [
      "Agent-written TSX rendered with the host's own React components",
      "Runs in a Web Worker with Sucrase compilation and Psychoscript interpretation",
      "Zod-typed component, event and action catalogue",
      "No ambient DOM, fetch or browser storage inside the guest",
      "Host-validated action contracts with abort signals",
      "Catalog prompt generation for coding agents",
      "Resource bounds on source size, tree depth, nodes and pending actions",
      "MIT-licensed and published on npm",
    ],
    sampleCode: {
      language: "tsx",
      filename: "surface.tsx",
      code: `import { Surface } from "@coplane/liquid-surface";
import { catalog } from "./catalog";

export function Counter({ source }: { source: string }) {
  return (
    <Surface
      catalog={catalog}
      source={source}
      input={{ initial: 0 }}
      loading="Starting…"
      fallback={() => <p>Could not load this view.</p>}
    />
  );
}`,
    },
    openSource: true,
    featured: false,
    rating: 3.7,
    status: "beta",
    alternatives: ["localsandbox", "zembed", "agentos"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "sandbox-escapes-guide",
      "how-to-build-agent-environment",
    ],
    createdAt: "2026-12-23",
    updatedAt: "2026-12-23",
  },
  {
    id: "wardgate",
    slug: "wardgate",
    name: "Wardgate",
    description:
      "Apache-2.0 single-binary Rust gateway that sits between MCP clients and local or remote MCP servers, enforces deterministic YAML policy on tool calls, confines Linux child servers with Landlock and seccomp, redacts secrets, and records every decision in a signed RFC 6962 BLAKE3 Merkle audit log.",
    logo: "WG",
    logoBg: "#0B1220",
    logoTextColor: "#67E8F9",
    website: "https://github.com/monxley/wardgate",
    documentation:
      "https://github.com/monxley/wardgate/blob/main/docs/adr/002-linux-landlock-seccomp.md",
    github: "https://github.com/monxley/wardgate",
    githubStars: 0,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "No VM and no container: a stdio child MCP server is confined with Linux Landlock ABI 4 and a seccomp-bpf filter before exec",
        "Landlock grants filesystem paths and TCP ports only; seccomp denies mount, ptrace, bpf, io_uring_setup and similar syscalls",
        "Remote MCP servers are proxied over Streamable HTTP/SSE and are not sandboxed by the gateway",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: true,
      sdk: false,
      cli: true,
      mcp: true,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "none",
      sessionLimit:
        "No sandbox lifetime of its own; per-session and per-client call budgets and rate limits are configured in the policy",
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/monxley/wardgate",
      verifiedAt: "2026-12-23",
      costSummary:
        "Free and open source under Apache-2.0 as v0.3.0. You build the binary with cargo and run it yourself; there is no hosted service or vendor rate card.",
      billingUnit: "self-hosted (Apache-2.0)",
      transparency: "official_verified",
    },
    techSpecs: {
      storageLimit:
        "No guest filesystem: the child sees only the paths Landlock grants, with signing keys and the audit WAL kept outside every grant",
      bootTime:
        "In-process: policy and Landlock rules are prepared before fork and applied in the child before exec",
      networkIsolation:
        "Landlock grants TCP bind and connect only to listed ports, while hostname allowlists, private-IP checks and redirect handling screen tool arguments; the ADR states plainly that these controls supply neither complete network isolation nor resource limits, and that hosts must add those.",
      operatingSystems: [
        "Linux (Landlock ABI 4); the proxy itself builds on other platforms, where the sandbox requires --require-sandbox to fail closed",
      ],
    },
    overview:
      "Wardgate targets the seam that most agent-sandbox products ignore: the MCP server itself. Rather than isolating the model's code, it asks what a tool call is allowed to do, then enforces the answer twice, once in policy and once in the kernel. A YAML file sets a default-deny posture with first-match tool globs, argument and path constraints, quotas and approval gates; local stdio servers are launched inside Landlock ABI 4 plus a seccomp denylist so that a permitted call cannot reach files or ports the policy never mentioned; and every decision lands in an RFC 6962 BLAKE3 Merkle log with Ed25519 checkpoints and optional witness receipts. The engineering is unusually complete for a repository this new: a versioned CHANGELOG, four ADRs, an integration-and-attack test suite, release binaries, and a threat model that states its residual risks, including that regexes cannot parse shell syntax and that a permitted tool can still lie about its behaviour. Those honest limits are why it belongs here as a kernel-sandbox gateway rather than an isolation primitive: it reduces blast radius for MCP tooling, it does not create a hardware boundary, and remote MCP servers run outside the sandbox entirely.",
    keyFeatures: [
      "Default-deny YAML policy with first-match tool globs and argument checks",
      "Landlock ABI 4 path and TCP-port grants for local stdio MCP child servers",
      "seccomp-bpf denylist for mount, ptrace, bpf, io_uring and other syscalls",
      "Secret scanning and response redaction across raw and encoded payloads",
      "RFC 6962 BLAKE3 Merkle audit log with Ed25519 signed checkpoints",
      "Inclusion and consistency proofs, plus an optional witness server",
      "Observe mode, approval gates and tool-list poisoning inspection",
      "Signed release binaries for Linux x86_64, aarch64 and musl",
    ],
    sampleCode: {
      language: "bash",
      filename: "wardgate_wrap.sh",
      code: `# Install from a checkout and create a starter policy
cargo install --locked --path .
wardgate init --preset cursor

# Enforce it on a local stdio MCP server, failing closed if Landlock is missing
wardgate wrap --require-sandbox --policy policy.yaml -- your-mcp-server

# Proxy a remote MCP server and keep a signed audit log
wardgate run --policy policy.yaml --upstream http://127.0.0.1:9000/mcp \\
  --audit-log audit.jsonl --signing-key keys/wardgate.key --checkpoint audit.checkpoint`,
    },
    openSource: true,
    featured: false,
    rating: 4.0,
    status: "beta",
    alternatives: ["mantrap", "agentjail", "airgap"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "egress-and-credential-isolation",
      "sandbox-escapes-guide",
    ],
    createdAt: "2026-12-23",
    updatedAt: "2026-12-23",
  },
  {
    id: "ai-vault",
    slug: "ai-vault",
    name: "ai-vault",
    description:
      "MIT toolkit that runs coding agents in isolated VMs on Apple Silicon macOS: persistent Lima VMs live inside an AES-256 encrypted disk image, throwaway Apple container microVMs start in under a second, and a host-side proxy keeps real API keys in the Keychain.",
    logo: "AV",
    logoBg: "#1E1B4B",
    logoTextColor: "#C4B5FD",
    website: "https://github.com/0xStorm1337/ai-vault",
    documentation: "https://github.com/0xStorm1337/ai-vault/blob/main/docs/architecture.md",
    github: "https://github.com/0xStorm1337/ai-vault",
    githubStars: 4,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "Self-hosted", "Desktop Sandbox"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Persistent project VMs are Lima guests on Apple's Virtualization.framework (Linux, or experimental macOS guests)",
        "Throwaway ai-tmp sandboxes are Apple container microVMs, deleted on exit",
        "No host mounts in copy mode; live-folder mode mounts only the current project",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: true,
      mobile: false,
      browser: false,
      egressControl: false,
      autoSleep: false,
      api: false,
      sdk: false,
      cli: true,
      mcp: false,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      resumeTime:
        "Project VMs clone from a prepared base and keep their disk between runs; ai-tmp microVMs start in under a second (vendor-claimed)",
      sessionLimit: "ai-tmp sandboxes are destroyed when you exit; project VMs live until vault-rm",
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/0xStorm1337/ai-vault",
      verifiedAt: "2026-12-23",
      costSummary:
        "Free and open source under MIT. It runs on your own Apple Silicon Mac, so the only costs are the hardware and whatever model API you use through the proxy.",
      billingUnit: "self-hosted (MIT)",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu:
        "Not published as a fixed size; the README sizes an experimental macOS VM at 4 CPUs, 16 GB RAM and a 120 GB disk",
      maxRam: "Not published as a VM cap; bounded by the Mac's memory",
      storageLimit:
        "The encrypted vault is a sparsebundle sized at creation (150 GB in the documented setup, 300 GB with macOS VMs)",
      bootTime:
        "Under one second for an ai-tmp Apple container microVM (vendor-claimed); project VMs clone from a base image",
      networkIsolation:
        "Guests cannot reach Mac services on 127.0.0.1 (hostLoopback disabled) but can reach the LAN; a host-side proxy holds real keys and issues temporary session tokens restricted to allowed API routes. Copy mode runs with zero host mounts.",
      operatingSystems: ["Linux (Ubuntu base VM)", "macOS (experimental project VMs)"],
    },
    overview:
      "ai-vault is aimed at the laptop rather than the datacentre: a coding agent on a Mac normally runs with your home directory, SSH keys and API keys in reach, and this project replaces that with a disposable or encrypted VM. Persistent project VMs are Lima guests on Apple's Virtualization.framework, living inside an AES-256 encrypted sparsebundle that is unlocked only while you work; a second, faster path uses Apple container microVMs for throwaway research that vanish on exit. The most interesting design choice is the credential boundary: real model keys never enter a guest, because a host-side proxy swaps a short-lived session token for them and constrains which API routes it will call. Copy mode removes host mounts entirely and returns a reviewable snapshot instead. The limits are stated plainly: it needs macOS 26+ on Apple Silicon, Lima and upstream rsync, the macOS-VM support is experimental, and the proxy protects keys rather than response data and does not inspect query strings or bodies. That makes it a solid local agent environment for one operator, not a multi-tenant service, and the entry should be read that way.",
    keyFeatures: [
      "Persistent Lima project VMs on Apple Virtualization.framework",
      "AES-256 encrypted vault disk image unlocked per session",
      "Under-a-second Apple container microVMs for throwaway work",
      "Host-side proxy keeps API keys in the macOS Keychain",
      "Copy mode with zero host mounts and a review-before-apply snapshot",
      "Only the current project is visible to the agent",
      "Automatic exclusion of secrets, VCS hooks and build folders",
      "Experimental isolated macOS VMs for Xcode and the iOS Simulator",
    ],
    sampleCode: {
      language: "bash",
      filename: "ai-vault.sh",
      code: `# One-time setup: create the encrypted vault and a base VM
diskutil image create blank --encrypt --format UDSB --size 150g \\
  --volumeName AIVault --fs APFS ~/.ai-vault.sparsebundle
diskutil image attach ~/.ai-vault.sparsebundle
vault-init-base

# Open the current project in an isolated VM with OpenCode
oc

# Or work on an untrusted repo in a throwaway microVM that is deleted on exit
ai-tmp --copy`,
    },
    openSource: true,
    featured: false,
    rating: 3.9,
    status: "beta",
    alternatives: ["apple-containerization", "localix-twin", "metacomputer"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "self-hosted-vs-cloud",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-23",
    updatedAt: "2026-12-23",
  },
  {
    id: "fv-agent-harness",
    slug: "fv-agent-harness",
    name: "fv-agent-harness",
    description:
      "Source-available x86-64 kernel and three-program coding-agent harness for one AWS c6i.metal server, with Lean proofs about the compiled kernel and harness binaries: only the service program holds the network right, and tools reach files only inside /work.",
    logo: "FV",
    logoBg: "#0F172A",
    logoTextColor: "#7DD3FC",
    website: "https://github.com/intrinsic-technologies/fv-agent-harness",
    documentation: "https://github.com/intrinsic-technologies/fv-agent-harness#readme",
    github: "https://github.com/intrinsic-technologies/fv-agent-harness",
    githubStars: 1,
    productType: "source_available",
    categories: ["AI Agent Sandbox", "MicroVM", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "A custom x86-64 kernel on bare metal (AWS c6i.metal only), one processor, maskable interrupts off, 16 process slots and an in-memory filesystem",
        "The kernel accepts a frame only if it is TCP between the configured local address and one destination chosen before boot; the service program alone holds the network right",
        "Tools (slot 1) has file and fork rights and confines work to /work; controller (slot 2) has no network, file or fork right; service (slot 0) has no general file right",
        "GRUB loads the kernel with the three programs and a module that supplies /secret/api_token; the tool program installs TinyCC in the workspace",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: false,
      sdk: false,
      cli: false,
      mcp: false,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "wall_clock",
      pauseRetains: "none",
      sessionLimit:
        "A fixed send quota per boot: 1,048,576 frames and 1 GiB of frame bytes, after which every send fails; connection setup is limited to 30 s, each exchange to 120 s, and request bodies to 32 MiB",
    },
    pricing: {
      model: ["Free", "Source-available"],
      freeTier: true,
      verifiedAt: "2026-12-23",
      costSummary:
        "The repository carries no LICENSE file, so treat it as source-available without reuse rights until the author adds one; GitHub reports no detected licence. Running it costs one billable AWS c6i.metal bare-metal server: deploy/aws.sh starts it, records the serial console and terminates it, and the README says the run takes about four minutes to boot and about 15 minutes to shut down.",
      billingUnit: "your own AWS bare-metal server",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "One logical processor; the x86 model assumes all other processors stay halted",
      maxRam: "Not published",
      storageLimit:
        "An in-memory filesystem in the guest; the tools program, and any child it starts, cannot change files outside /work",
      bootTime:
        "Not published as a figure; the README says deploy/aws.sh runs the task in about four minutes and a bare-metal server takes about 15 minutes to shut down",
      networkIsolation:
        "The kernel, not the program, enforces the boundary: every emitted frame must be TCP to the one destination fixed in the kernel image before boot, and only the service program can send. The proofs cover compiled machine code under a Lean model of x86-64 and the server's network card, and the README lists the assumptions they rest on, including the x86 semantics, firmware and GRUB, the ENA device model, and a TLS-library contract for Mbed TLS 3.6.8; the proofs do not verify the TLS library, the C source, cache and timing channels, or the provider.",
      operatingSystems: ["Bare metal (AWS c6i.metal only)"],
    },
    overview:
      "fv-agent-harness, from Intrinsic Technologies, takes the opposite route from every other entry here: instead of buying a hypervisor's boundary it writes a small kernel and proves properties of the compiled binaries. The server runs one kernel and three programs with separate rights, a service that alone may use the network card, a tools program confined to /work with the file and fork rights, and a controller that holds the task and reaches the other two only through pipes. The kernel filters every frame against a single destination compiled into its image before boot and keeps the API token file out of every process except the service. The evidence is unusual: Lean proofs about the exact bytes of the kernel and harness images, run in a Lean model of x86-64, the ENA card and the serial port, checked by Lean's kernel and Nanoda, and a recorded bare-metal run that compiled and ran a C program inside the guest. The README is equally clear about the limits, which are the reason this entry stays modest: the repository has no licence file, the kernel supports one AWS bare-metal instance type, the proofs cover a model rather than the hardware and assume a TLS-library contract, one destination is fixed per boot, and there is no hosted service, dashboard or API. It is a research-grade verified agent runtime, not a product you can adopt today.",
    keyFeatures: [
      "Custom x86-64 kernel with 16 slots and an in-memory filesystem",
      "Three harness programs with disjoint network, file and fork rights",
      "Kernel-level frame filter to one destination fixed before boot",
      "API token file isolated from every process except the service",
      "Lean proofs about the compiled kernel and harness image bytes",
      "Comparator check of ten theorems with Lean and Nanoda",
      "Offline QEMU integration test that compiles C in the guest",
      "deploy/aws.sh boots one c6i.metal server and records the serial console",
    ],
    sampleCode: {
      language: "bash",
      filename: "fv-agent-harness-boot.sh",
      code: `# Rebuild the kernel and the three programs, then compare them byte for byte
make -C kernel artifacts
bash agent/build.sh build/agent
python3 harness-checks/check_images.py

# Boot the reference pair on a billable c6i.metal server and record the console
export AWS_REGION=... AWS_SUBNET_ID=... AWS_SECURITY_GROUP_ID=...
bash deploy/aws.sh first-run kernel/artifacts/kernel-aws-metal.elf build/agent/compact`,
    },
    openSource: false,
    featured: false,
    rating: 3.4,
    status: "beta",
    alternatives: ["cav-silo", "firecracker", "microsandbox"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "sandbox-escapes-guide",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-23",
    updatedAt: "2026-12-23",
  },
  {
    id: "aiboxd",
    slug: "aiboxd",
    name: "aiboxd",
    description:
      "AGPL-3.0 self-hosted execution backend for AI SDK agents: the unmodified @vercel/sandbox client points at the daemon through baseUrl, and every tool command then runs in a Firecracker microVM with its own kernel behind the jailer and a Kata Containers agent.",
    logo: "AX",
    logoBg: "#0F172A",
    logoTextColor: "#7DD3FC",
    website: "https://github.com/VKR-Software-Foundation/aiboxd",
    documentation: "https://github.com/VKR-Software-Foundation/aiboxd/tree/public/docs",
    github: "https://github.com/VKR-Software-Foundation/aiboxd",
    githubStars: 3,
    productType: "runtime_engine",
    categories: ["AI Agent Sandbox", "MicroVM", "Self-hosted", "Code Execution"],
    runtime: {
      firecracker: true,
      docker: false,
      gvisor: false,
      other: [
        "One Firecracker microVM per sandbox, booted behind the jailer with its own guest kernel and a Kata Containers agent reached over ttrpc/vsock",
        "Each sandbox gets its own network namespace with a TAP device and veth egress under NAT; the network-policy route answers 400 because no per-session policy exists",
        "The default -backend=fake wires in-memory doubles whose command output is a fixed script and which never execute the command",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: null,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: false,
      autoSleep: false,
      api: true,
      sdk: true,
      cli: true,
      mcp: false,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      sessionLimit:
        "No session timeout: extend-timeout is refused by name. A stopped sandbox keeps its writable rootfs and resumes into a fresh VM with a new boot_id, and snapshot restore is filesystem-only.",
    },
    sdkLanguages: ["TypeScript"],
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/VKR-Software-Foundation/aiboxd",
      verifiedAt: "2026-12-24",
      costSummary:
        "Free and open source under AGPL-3.0-only, with no hosted service, account or vendor meter. You supply a Linux host with root, KVM and /dev/net/tun plus about 138 MB of hash-verified VM assets, and the only outbound traffic is the OCI pull for the image you choose.",
      billingUnit: "self-hosted (AGPL-3.0-only)",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "Not published; each sandbox is sized by the image and the host",
      maxRam: "Not published; bounded by the host that runs the daemon",
      storageLimit:
        "A writable rootfs per sandbox that survives stop and resume; snapshots are kept in the daemon's -cache-dir as a single-daemon local cache shared with no other host",
      bootTime:
        "Create measured 4,661 ms on a real Firecracker sandbox against 24 ms on the in-memory doubles (project measurement, 2026-12-17)",
      networkIsolation:
        "Own network namespace, TAP device and veth egress under host NAT, so a configured host has open internet; there is no per-session allowlist, and a declared port produces a route URL that nothing proxies or forwards. The daemon requires a bearer token and its group can read that token, which the README calls a root-equivalent credential.",
      operatingSystems: ["Linux (amd64 and arm64 with KVM)"],
    },
    overview:
      "aiboxd is the narrowest kind of sandbox product here: no UI, no scheduler and no hosted service, just a Go daemon that speaks the wire contract of @vercel/sandbox 5.4.1, so an existing AI SDK tool loop is repointed with a baseUrl and a bearer token. On -backend=real the daemon boots a Firecracker microVM behind the jailer for each sandbox, gives it its own network namespace with a TAP device and NAT egress, runs a Kata Containers agent over ttrpc/vsock, and returns the guest's real exit status to the tool; on the default -backend=fake it only pretends, answering hello and exit 0 with a scripted stub. The evidence is unusual for a repository this young: a conformance suite drives the unmodified SDK as the oracle (9/9), real-guest suites cover lifecycle, files and resume (32/32 and 13/13), and the docs list exactly what remains unproven. Stdin and command kill are exercised only against a stub agent, fork has no live-guest run, interactive returns a real WebSocket whose PTY is not implemented, persistent:true, network-policy and extend-timeout are refused as unsupported parameters, and declared ports never proxy traffic. It needs root, KVM, /dev/net/tun, nft or iptables and two directories with no defaults, it is AGPL-3.0-only, and pull requests are not accepted. Read it as a serious, candid execution backend for teams already using @vercel/sandbox who want the machine to be their own.",
    keyFeatures: [
      "Serves the @vercel/sandbox 5.4.1 wire contract from a self-hosted Go daemon",
      "Firecracker microVM behind the jailer with its own guest kernel per sandbox",
      "Kata Containers agent over ttrpc/vsock, with real guest exit status passthrough",
      "Per-sandbox network namespace, TAP device and veth egress under NAT",
      "Filesystem-only stop, resume and snapshot, with an explicit new boot_id",
      "Conformance suites at 9/9, 32/32 and 13/13 recorded in docs/VERIFICATION.md",
      "Named refusals for persistent:true, network-policy and extend-timeout",
      "CLI and HTTP surfaces with completions for bash, zsh and fish",
    ],
    sampleCode: {
      language: "bash",
      filename: "aiboxd-quickstart.sh",
      code: `# Prove the wire contract with no root, no KVM and no network
go build -o aiboxd ./cmd/aiboxd
./aiboxd run -backend=fake -http 127.0.0.1:8081 -auth-token dev-token

# The real backend: root, KVM, /dev/net/tun and hash-verified assets
aiboxd assets fetch
sudo ./aiboxd install -assets-dir "$PWD/assets" -binary "$PWD/aiboxd"
sudo aiboxd run -backend=real -chroot-base=/var/lib/aiboxd/jail \\
  -cache-dir=/var/lib/aiboxd/cache -http 127.0.0.1:8081`,
    },
    openSource: true,
    featured: false,
    rating: 3.8,
    status: "beta",
    alternatives: ["vercel-sandbox", "crateum", "microsandbox"],
    builtOn: ["Firecracker", "Kata Containers"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "firecracker-vs-docker-vs-gvisor",
      "self-hosted-vs-cloud",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-24",
    updatedAt: "2026-12-24",
  },
  {
    id: "elpis-sandbox",
    slug: "elpis-sandbox",
    name: "Elpis Sandbox",
    description:
      "MIT task runner for AI agents: an application authorizes one input, and a dedicated runner executes a pre-registered task in a disposable rootless Docker container with a fixed image, entrypoint and limits, then confirms cleanup separately from the result.",
    logo: "EL",
    logoBg: "#0B1220",
    logoTextColor: "#5EEAD4",
    website: "https://fsiaonma.github.io/elpis-sandbox/",
    documentation: "https://github.com/fsiaonma/elpis-sandbox/tree/main/docs",
    github: "https://github.com/fsiaonma/elpis-sandbox",
    githubStars: 20,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "Self-hosted", "Code Execution"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: false,
      other: [
        "One disposable rootless Docker container per registered task, with the image, entrypoint and limits chosen by the server rather than the caller",
        "Containers share the host kernel; the README says plainly that this is not a public service for untrusted code or hostile tenants",
        "On macOS the runner runs inside a Lima virtual machine, which is the VM boundary in that deployment",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: false,
      fork: false,
      gpu: null,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: true,
      sdk: false,
      cli: false,
      mcp: false,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "none",
      sessionLimit:
        "A task may use 15 s elapsed and 5 s CPU; unclaimed inputs expire after 60 s and are removed by a periodic sweep",
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/fsiaonma/elpis-sandbox",
      verifiedAt: "2026-12-24",
      costSummary:
        "Free and open source under MIT with no hosted service, account or vendor rate card. You provide a dedicated Linux host with a rootless Docker engine and cgroup v2, or a Mac with Lima; the public playground is a browser simulation, not a hosted runner.",
      billingUnit: "self-hosted (MIT)",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "Not set per caller; the container limits are fixed by the runner",
      maxRam: "256 MiB per task",
      storageLimit:
        "The authorized input is mounted read-only and nothing else is mounted; output is capped at 256 KiB",
      bootTime: "Not published",
      networkIsolation:
        "Networking is disabled for the task container, and the caller cannot supply commands, mounts or images. The boundary is a shared-kernel container, so this limits what an approved task can reach, not what a hostile container could do to the host.",
      operatingSystems: [
        "Linux (rootless Docker with cgroup v2)",
        "macOS (runner inside a Lima VM)",
      ],
    },
    overview:
      "Elpis Sandbox inverts the usual agent-sandbox question. Instead of handing an agent a shell, it lets an application authorize a single input for a task that was registered in advance, and a runner resolves that task to a pinned image and entrypoint with fixed limits: 15 s elapsed, 5 s CPU, 256 MiB of memory, 256 KiB of output, no networking, input mounted read-only. The caller cannot choose the command, the mount or the image, and a receipt reports the business result separately from whether cleanup was confirmed, because the project's premise is that a timeout is not proof a process stopped. That is a genuinely different shape from a code-execution API, and it comes with an honest boundary: the task runs in a rootless Docker container that shares the host kernel, the README says it is not for untrusted code or hostile tenants, and the shipped tests prove the protocol rather than container isolation. Two practical cautions: the public playground is a browser simulation with synthetic samples, so live mode needs your own runner, and the 0.4.0 Preview has no tagged release, one commit and an acceptance record that says local pass, not verified on real hardware. A sensible fit for teams that want a small, auditable task executor on a dedicated machine, not a multi-tenant code sandbox.",
    keyFeatures: [
      "Pre-registered tasks instead of a general shell for the agent",
      "Server-chosen image, entrypoint and limits; callers supply only the input",
      "Rootless Docker execution with networking disabled and a read-only input mount",
      "Fixed budgets of 15 s elapsed, 5 s CPU, 256 MiB of memory and 256 KiB of output",
      "Cleanup confirmation reported separately from the business verdict",
      "Short-lived single-use input references with a 60 s expiry and sweep",
      "Local control API over a Unix socket plus a console for inspection",
      "Lima-based runner for macOS, and a Linux runbook with cgroup v2 requirements",
    ],
    sampleCode: {
      language: "bash",
      filename: "elpis-sandbox-live.sh",
      code: `git clone https://github.com/fsiaonma/elpis-sandbox.git
cd elpis-sandbox
npm ci
npm run dev          # local site and the simulated console

# Live mode against an existing Linux runner on its Unix socket
SANDBOX_SOCKET=/absolute/path/to/runner.sock SANDBOX_CONSOLE_PORT=8098 \\
  npm run dev:live`,
    },
    openSource: true,
    featured: false,
    rating: 3.3,
    status: "beta",
    alternatives: ["crateum", "gondolin", "agent-sandbox"],
    builtOn: ["Docker"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "egress-and-credential-isolation"],
    createdAt: "2026-12-24",
    updatedAt: "2026-12-24",
  },
  {
    id: "tenqra",
    slug: "tenqra",
    name: "Tenqra",
    description:
      "BYOC agent compute: Tenqra pairs a Linux desktop rented in the user's own Runpod or Vast.ai account with a hosted control plane, exposes browser, terminal, file and desktop tools over an authenticated remote MCP endpoint, and lets a human watch and take over the same desktop.",
    logo: "TQ",
    logoBg: "#1A1033",
    logoTextColor: "#E879F9",
    website: "https://tenqra.xyz/",
    documentation: "https://tenqra.xyz/docs",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Cloud Desktop", "Cloud Computer"],
    runtime: {
      firecracker: null,
      docker: null,
      gvisor: null,
      other: [
        "The desktop is the published ghcr.io Tenqra image running on a Linux x86-64 machine the user rents and starts at Runpod or Vast.ai",
        "Tenqra documents no isolation layer of its own: the boundary is the rented provider machine and its runtime, paired by an outbound connector",
        "The control plane, activity log and MCP endpoint run at tenqra.xyz; commands execute on the provider machine, not on the Tenqra server",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: true,
    },
    capabilities: {
      persistent: true,
      snapshot: false,
      fork: false,
      gpu: null,
      desktop: true,
      mobile: false,
      browser: true,
      egressControl: false,
      autoSleep: false,
      api: false,
      sdk: false,
      cli: false,
      mcp: true,
      webhook: true,
    },
    lifecycle: {
      idleBilling: "wall_clock",
      pauseRetains: "disk",
      sessionLimit:
        "No Tenqra session limit; commands are capped at 60 s, and stopping the machine is done at the provider, which keeps billing until it is stopped",
    },
    pricing: {
      model: ["Pay as you go"],
      freeTier: null,
      pricingUrl: "https://tenqra.xyz/",
      verifiedAt: "2026-12-24",
      costSummary:
        "Pending audit: Tenqra publishes no rate card. Compute, storage, network and AI service costs are billed directly by Runpod or Vast.ai on the user's own account, and disconnecting Tenqra does not stop the provider machine or its charges. The optional Workspace Automation is gated on holding 10,000 TNQR of an EVM token on chain 4663 in a linked wallet; browser, terminal, files, MCP and human takeover need no token.",
      billingUnit: "provider compute, storage and network billed by Runpod or Vast.ai",
      transparency: "unverified",
    },
    techSpecs: {
      maxVcpu: "Chosen at the provider; the Runpod API flow quotes vCPU and RAM per machine",
      maxRam: "Chosen at the provider; the quote is shown before any paid machine is created",
      storageLimit:
        "Desktop home and Chromium profile live on provider storage under /workspace/home; checkpoints sit under /workspace/checkpoints and the desktop keeps up to ten named by time. Text files are limited to 1 MiB and binary transfers to 2 MiB per file.",
      bootTime:
        "Not published; pairing waits for the machine the user starts at the provider and for the outbound connector to register",
      networkIsolation:
        "None documented by Tenqra: the desktop has the network access of the provider machine it runs on, and the product makes no egress-control claim. Its own boundary claims concern which agent may read or write the desktop, not what the desktop can reach.",
      operatingSystems: ["Linux x86-64 desktop (published ghcr.io image)"],
    },
    overview:
      "Tenqra sits between two familiar shapes: a rented cloud desktop and an MCP server. The user chooses Runpod or Vast.ai, generates a pairing code, starts a Linux x86-64 machine with the published Tenqra image at the provider, and an outbound connector attaches it to a Tenqra workspace; a second flow creates a Runpod machine through the user's own API key and network volume after showing a quote. The agent side is a remote HTTP MCP endpoint at tenqra.xyz/mcp with OAuth or a personal bearer token, granting browser, terminal, file and desktop tools to a chosen computer with read-only or read-write access. A human can watch the same desktop and take over, which blocks new agent writes while an in-flight tool action finishes, and the workspace keeps files and the Chromium profile across a stop while open tabs, processes and RAM do not come back. Checkpoints archive workspace files and profile data, not memory, the desktop keeps up to ten of them named by time, and restoring one makes a recovery copy first. The catalogue records the limits plainly: Tenqra publishes no isolation architecture and no rate card, its compute bill is the provider's, the optional Workspace Automation (scheduled commands, offline alerts, a daily digest and a signed webhook) requires holding 10,000 TNQR of an EVM token in a linked wallet, and on 2026-12-24 the public config endpoint reported the API-managed desktop image unconfigured even though direct pairing with the digest-pinned image was live. It is a usable agent desktop today; it is not a containment product.",
    keyFeatures: [
      "Desktop rented and billed in the user's own Runpod or Vast.ai account",
      "Authenticated remote MCP endpoint with OAuth or personal bearer tokens",
      "Browser, terminal, file and desktop tools with read-only or read-write access",
      "Live human takeover that blocks new agent writes during the handoff",
      "Persistent files and Chromium profile on provider storage across a stop",
      "Checkpoints archive workspace files and profile data only, not RAM or VM state",
      "Activity log of tool requests and control changes, exportable with account metadata",
      "Optional automation with scheduled jobs, offline alerts, digest and HMAC webhooks",
      "Connection checks for storage, browser, file access and MCP client compatibility",
    ],
    sampleCode: {
      language: "bash",
      filename: "tenqra-mcp.sh",
      code: `# Pair a computer first: choose Runpod or Vast.ai, start the image there,
# then connect a compatible MCP client to the remote endpoint.
claude mcp add --transport http tenqra https://tenqra.xyz/mcp

codex mcp add tenqra --url https://tenqra.xyz/mcp
codex mcp login tenqra`,
    },
    openSource: false,
    featured: false,
    rating: 3.4,
    status: "active",
    alternatives: ["cyberdesk", "agent-desktop-fleet", "metacomputer"],
    relatedGuideIds: [
      "desktop-environments-guide",
      "ai-agent-sandbox-guide",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-24",
    updatedAt: "2026-12-24",
  },
  {
    id: "boxvm",
    slug: "boxvm",
    name: "boxvm",
    description:
      "Apache-2.0 or MIT rootless microVM sandbox for Linux: each sandbox is a QEMU/KVM VM with its own kernel and no network card, and a host daemon decides which names it may reach, checking the resolved address and TLS server name and logging every attempt.",
    logo: "BV",
    logoBg: "#1C1917",
    logoTextColor: "#FCA5A5",
    website: "https://bigg01.containerize.ch/boxvm/",
    documentation: "https://github.com/bigg01/boxvm/blob/main/docs/src/security.md",
    github: "https://github.com/bigg01/boxvm",
    githubStars: 1,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "MicroVM", "Self-hosted", "Code Execution"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "One QEMU/KVM microVM per sandbox with its own kernel and a sparse root disk built from a container image",
        "QEMU and virtiofsd run inside bubblewrap with the user's own UID, no network and a seccomp filter on QEMU",
        "The VM has no network card: an in-guest agent answers DNS itself with 198.18.1.0 and relays every TCP connection over vsock to the host daemon, which applies the allow/deny rules",
        "podman converts OCI images into ext4 filesystems with a copy-on-write upper layer; shared directories go through virtiofsd as read-only, hidden or protected",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: null,
      desktop: false,
      mobile: false,
      browser: true,
      egressControl: true,
      autoSleep: true,
      api: true,
      sdk: true,
      cli: true,
      mcp: true,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      resumeTime:
        "Not published as a figure; a stopped sandbox keeps its disk and starts again on the next start or exec",
      sessionLimit:
        "A named sandbox stops after 15 minutes without activity by default and lives until it is removed; a one-off boxvm run is deleted when you leave",
    },
    sdkLanguages: ["Python", "TypeScript"],
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/bigg01/boxvm",
      verifiedAt: "2026-12-24",
      costSummary:
        "Free and open source under Apache-2.0 or MIT, with no hosted service, account or vendor rate card; the project accepts PayPal donations but sells no support. The cost is the x86-64 Linux host with KVM, plus whatever a Proxmox, AWS, Google Cloud, Azure or Hetzner machine costs if you attach one over SSH.",
      billingUnit: "self-hosted (Apache-2.0 or MIT)",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "4 vCPU by default, or fewer if the host has fewer; resizable per sandbox",
      maxRam: "2 GiB by default and resizable; a stopped sandbox returns its memory to the host",
      storageLimit:
        "20 GiB root disk by default, sparse, so only used space is taken; the disk limit does not cover writable shared directories",
      bootTime: "Not published",
      networkIsolation:
        "The VM has no NIC, so even root inside can only ask the host daemon for a connection. The daemon checks the requested name, resolves it, checks the address, logs every attempt and verifies the TLS server name once the handshake starts. The threat model lists what this does not cover: data leaving through an allowed host, HTTP host names on a shared CDN address, side channels, other processes of the same user, secrets passed with -e and privileged pods on Kubernetes.",
      operatingSystems: ["Linux x86-64 host with KVM (Linux guest)"],
    },
    overview:
      "boxvm is a local development sandbox that takes the network question more seriously than most. Each sandbox is a real QEMU/KVM virtual machine with its own kernel, its root disk converted from an ordinary container image by podman, and no network device at all; the guest agent answers DNS with a made-up 198.18.1.0 and sends each TCP connection over vsock to a daemon on the host, which decides whether the name is allowed, resolves and re-checks the address, logs the attempt and confirms the TLS server name before forwarding. QEMU and virtiofsd themselves run inside bubblewrap without network, so a bug in either does not hand over the account. Around that core sit the surfaces a developer actually wants: a CLI, a web UI with an HTTP API, a terminal UI, an MCP server and plugins for Claude Code, Codex and OpenCode, editor plugins, Python and TypeScript SDKs, and deployment to a server over SSH or to Kubernetes with Helm. The honesty is equally deliberate: the project says all of its code and docs were made with AI, has no support commitment, was not audited, and its threat model names six things it does not defend. Maturity is the open question. The repository appeared on 2026-12-23 and shipped eight tags up to v0.8.0 within two days, with one star, so treat a fast-moving, unaudited implementation as the current state rather than a hardened one.",
    keyFeatures: [
      "Rootless QEMU/KVM microVM with its own kernel per sandbox",
      "No network card; DNS and TCP are relayed over vsock to host-side rules",
      "Host checks the resolved address and TLS server name for every connection",
      "Every network attempt logged, with live allow and deny changes",
      "Read-only, hidden or protected shared directories through virtiofsd",
      "CLI, web UI with HTTP API, TUI, MCP server and agent and editor plugins",
      "Disk-only snapshots and forks of a stopped sandbox, without memory or processes",
      "Runs on a local KVM host, a remote machine over SSH, or Kubernetes",
    ],
    sampleCode: {
      language: "bash",
      filename: "boxvm-quickstart.sh",
      code: `boxvm run                       # a shell in a new sandbox, deleted when you leave
boxvm claude                    # Claude Code on the current directory, in a sandbox
boxvm serve                     # the web UI and HTTP API on 127.0.0.1:7777

boxvm run -i python:3.13 -a @pypi -v . -- \\
  sh -c 'pip install -q requests && python test.py'`,
    },
    openSource: true,
    featured: false,
    rating: 3.7,
    status: "beta",
    alternatives: ["gondolin", "microsandbox", "ai-vault"],
    builtOn: ["QEMU"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "firecracker-vs-docker-vs-gvisor",
      "egress-and-credential-isolation",
      "sandbox-escapes-guide",
    ],
    createdAt: "2026-12-24",
    updatedAt: "2026-12-24",
  },
  {
    id: "aeilot-agentbox",
    slug: "aeilot-agentbox",
    name: "AgentBox (aeilot)",
    description:
      "MIT single-host Linux sandbox runtime for AI agents: persistent Groups own budgets, files and caches, Agents run in private or shared QEMU/KVM microVMs with no network card, and the host daemon handles admission, accounting and a prewarmed pool.",
    logo: "AB",
    logoBg: "#1E1B4B",
    logoTextColor: "#C4B5FD",
    website: "https://github.com/aeilot/AgentBox",
    documentation: "https://github.com/aeilot/AgentBox/blob/main/docs/guide.md",
    github: "https://github.com/aeilot/AgentBox",
    githubStars: 2,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "MicroVM", "Self-hosted", "Code Execution"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "One QEMU/KVM microVM per Agent with its own kernel, run by a Rust daemon and metered with cgroup v2",
        "The guest has no NIC, no writable host mount and no passthrough device; all profiles start offline unless the operator configures a named network",
        "runc and gVisor are optional operator-approved runtimes inside the private VM, never instead of it",
        "A warm pool can preboot single-use VMs; snapshot reuse is experimental and limited to one trust domain",
        "Chromium and an X11 virtual desktop are optional operator-approved images, built separately from the host archive",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: false,
      gpu: false,
      desktop: true,
      mobile: false,
      browser: true,
      egressControl: true,
      autoSleep: true,
      api: true,
      sdk: true,
      cli: true,
      mcp: false,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "memory",
      resumeTime:
        "Median private spawn 945 ms and 3.66 ms to claim a ready warm VM in one AArch64 KVM trial (project measurement)",
      sessionLimit:
        "Leases and idle deadlines are set per session in seconds; a parked session keeps its VM, RAM and charge until resumed, discarded or expired",
    },
    sdkLanguages: ["Python", "Rust", "Go", "Node.js", "C"],
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/aeilot/AgentBox",
      verifiedAt: "2026-12-24",
      costSummary:
        "Free and open source under MIT, distributed as release archives and a Python wheel for x86-64 and AArch64, with no hosted service or vendor rate card. The cost is a dedicated Linux host with KVM, cgroup v2, Landlock and seccomp, plus the storage that holds unencrypted Group data.",
      billingUnit: "self-hosted (MIT)",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "1 vCPU in the default VM profile; operator-approved profiles can differ",
      maxRam: "512 MiB guest memory with a 768 MiB host reservation in the default profile",
      storageLimit:
        "Group workspaces, named volumes and caches are stored unencrypted on the host; a leased VM's own disk is discarded unless a checkpoint is saved to the Group",
      bootTime:
        "Median private spawn 945 ms, warm claim 3.66 ms and replacement wait 999 ms in one AArch64 KVM trial of 20 requests per policy",
      networkIsolation:
        "The guest has no network card and a new private VM is offline by default; a named network can be approved by the operator for new private VMs only, and every mapped endpoint is expected to treat guest bytes as hostile. The security policy states that isolation does not cover hardware side channels, compromised administrators, kernel or VMM compromise or physical access.",
      operatingSystems: ["Linux (x86-64 and AArch64 with KVM)"],
    },
    overview:
      "AgentBox, by aeilot, is a single-host runtime that takes the project model seriously: a Group owns a budget, a workspace, named volumes and caches, and one or more Agents lease microVMs inside it so that work survives the machine. Each VM is a QEMU/KVM guest with its own kernel, no network card, no writable host mount and no passthrough device, metered by cgroup v2 and started offline unless an operator approves a named network; runc or gVisor can add a boundary inside the VM but never replace it. The daemon handles admission, accounting, a warm pool of prebooted single-use VMs, parked sessions that keep their RAM while charged, and a ledger whose unknown CPU intervals stay visible instead of being guessed. The engineering evidence is unusually strong for a two-star project: a 25-suite VM test set, release checksums and a release validator, a documented threat model, and latency trials published with raw records. It is also explicit about scope: v1.1 targets controlled deployments on dedicated Linux hosts for a single organisation, independent review and long-duration qualification are open, snapshot reuse is experimental and limited to one trust domain, Group storage is unencrypted, and GPUs and multi-host scheduling are out of scope. It is unrelated to the similarly named madarco/agentbox, 0xferrous/agent-box and TwillAI/agentbox-sdk projects.",
    keyFeatures: [
      "Persistent Groups that own budgets, workspaces, volumes and caches",
      "Private or shared QEMU/KVM microVMs with no network card by default",
      "Warm pool with single-use prewarmed VMs and 3.66 ms median claim",
      "Snapshot reuse across Groups, experimental and limited to one trust domain",
      "Parked sessions that retain the VM, RAM and charge until release",
      "Named volumes that fork a dependency cache inside one Group",
      "Clients for Python, Rust, Go, Node.js and C over a local Unix socket",
      "cgroup v2 admission, accounting and a ledger of reservations",
      "Operator-approved images, named networks and optional runc or gVisor",
      "Release validator, checksums, threat model and published latency records",
    ],
    sampleCode: {
      language: "bash",
      filename: "agentbox-first-run.sh",
      code: `python3 -m venv .venv
.venv/bin/python -m pip install --no-index ./agentbox_runtime-1.1.0-py3-none-any.whl
. .venv/bin/activate
export AGENTBOX_SOCKET=/run/agentbox/api.sock
export AGENTBOX_TOKEN_FILE="$HOME/.config/agentbox/demo.key"

agentbox info
agentbox run -- python3 -c 'print(6 * 7)'`,
    },
    openSource: true,
    featured: false,
    rating: 4.1,
    status: "beta",
    alternatives: ["boxlite", "crateum", "gondolin"],
    builtOn: ["QEMU"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "firecracker-vs-docker-vs-gvisor",
      "self-hosted-vs-cloud",
      "idle-bill-guide",
    ],
    createdAt: "2026-12-24",
    updatedAt: "2026-12-24",
  },
  {
    id: "highclaws",
    slug: "highclaws",
    name: "HighClaws",
    description:
      "AGPL-3.0 hosted and self-hostable cloud sandboxes for always-on AI assistants: each sandbox is a Proxmox KVM virtual machine that runs Hermes Agent by default, with a streamed browser, file sync over rsync and WebDAV, scheduled tasks and automatic worktree backups.",
    logo: "HC",
    logoBg: "#1C1917",
    logoTextColor: "#FDBA74",
    website: "https://highclaws.com/",
    documentation: "https://github.com/highclaws-com/highclaws-core/tree/main/docs",
    github: "https://github.com/highclaws-com/highclaws-core",
    githubStars: 1,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "Cloud Computer", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: false,
      other: [
        "Each sandbox is provisioned as its own virtual machine on a Proxmox VE host; the provisioning docs describe creating, sizing and deleting that VM",
        "Inside the VM, the sandbox services (agent environment, file browser, WebDAV, browser streaming, model proxy) run as Docker Compose or Swarm containers",
        "A sidecar model proxy keeps the real API key out of the sandbox environment, and a smokescreen egress proxy fronts the streamed browser",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: null,
      fork: false,
      gpu: null,
      desktop: false,
      mobile: false,
      browser: true,
      egressControl: true,
      autoSleep: false,
      api: null,
      sdk: false,
      cli: true,
      mcp: null,
      webhook: null,
    },
    lifecycle: {
      idleBilling: "wall_clock",
      sessionLimit:
        "Always-on by design; the landing page says there is no behind-the-scenes sandbox hibernation, and a plan inactive for a full month is auto-cancelled at the end of the next month",
    },
    pricing: {
      model: ["Free Tier", "Subscription"],
      freeTier: true,
      pricingUrl: "https://highclaws.com/pricing",
      verifiedAt: "2026-12-25",
      costSummary:
        "The public plans endpoint lists a free trial of 4 consecutive hours per month, a one-month trial and a Standard plan at $11.99 per compute unit per month, and a yearly plan at $132 per compute unit per year. One compute unit is 2 vCPU, 5 GiB memory and 8 GiB worktrees; larger tiers scale to 10 vCPU, 25 GiB memory and 40 GiB worktrees. Older $5.99 rows remain in the endpoint without a current internal key. Self-hosting the AGPL-3.0 code is free apart from your own servers, Cloudflare R2 and email sending.",
      billingUnit: "per compute unit per month",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "10 vCPU at the largest public tier (5 compute units)",
      maxRam: "25 GiB at the largest public tier; 5 GiB usable memory per compute unit",
      storageLimit: "8 GiB local CoW worktrees per compute unit, up to 40 GiB at 5 units",
      bootTime: "Not published",
      networkIsolation:
        "Tenant boundary is a Proxmox KVM VM per sandbox. The landing page says container-level sandbox isolation protects bring-your-own keys, and the model proxy sidecar hides the real API key from the sandbox environment.",
      operatingSystems: ["Linux guest on Proxmox VE (KVM) hosts"],
    },
    overview:
      "HighClaws sells and open-sources a 24/7 home for an AI assistant rather than a short-lived code-execution API. Each sandbox is a virtual machine created on a Proxmox VE host, and inside it Docker runs the agent environment, which uses Hermes Agent by default and can be swapped for another harness. Users reach the sandbox from a web console, a home page chat, messaging connectors, a desktop and CLI client with an optional private tunnel to local devices, and a live WebRTC browser that agents share. Files move through a file browser, rsync and WebDAV, and worktrees, agent memories and databases are backed up automatically. The same AGPL-3.0 codebase can be self-hosted on bare metal or a spare PC, with multi-tenant quotas and Stripe billing for people who want to host for others. The core repository dates from February 2026 and the latest core release is v0.9.0 (2026-12-23), so the December 2026 Show HN post is a new public surfacing rather than a first launch. The hosted service is publicly reachable, with new sandboxes subject to server capacity.",
    keyFeatures: [
      "One Proxmox KVM virtual machine per always-on sandbox",
      "Hermes Agent by default, swappable for another harness",
      "Bring your own model subscription or any OpenAI-compatible endpoint",
      "Live WebRTC browser shared with agents, with tab isolation",
      "File browser with rsync and WebDAV sync",
      "Scheduled tasks and automatic worktree and database backups",
      "Desktop and CLI client with an optional private tunnel to local computers",
      "Self-hosting with multi-tenant quotas and Stripe billing",
    ],
    openSource: true,
    featured: false,
    rating: 3.8,
    status: "active",
    alternatives: ["daytona", "omarchy"],
    builtOn: ["Proxmox VE", "Docker"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "self-hosted-vs-cloud", "idle-bill-guide"],
    createdAt: "2026-12-26",
    updatedAt: "2026-12-26",
  },
  {
    id: "opensandbox-labs",
    slug: "opensandbox-labs",
    name: "OpenSandbox (OpenSandbox-Labs)",
    description:
      "Self-hosted, serverless sandbox runtime for AI agents from the OpenSandbox-Labs organisation: a Rust control plane runs gVisor sandboxes on Ubuntu hosts without KVM, checkpoints memory and files so compute can be released, and offers E2B-compatible APIs plus native SDKs.",
    logo: "OL",
    logoBg: "#0B1220",
    logoTextColor: "#93C5FD",
    website: "https://opensandbox-labs.github.io/OpenSandbox/",
    documentation: "https://opensandbox-labs.github.io/OpenSandbox/docs/",
    github: "https://github.com/OpenSandbox-Labs/OpenSandbox",
    githubStars: 1,
    productType: "source_available",
    categories: ["AI Agent Sandbox", "Self-hosted", "Code Execution"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: true,
      other: [
        "Each worker invokes a specific gVisor runsc binary with --platform=systrap, so guest execution needs no KVM",
        "The filesystem proxy runs in a separate network namespace (--directfs=false and --gofer-network-namespace=new); a missing runtime fails the operation and guest commands never fall back to a host shell",
        "Sandboxes have a read-only root and a private workspace; the default work disk uses tmpfs",
        "Docker Compose runs the control-plane services, and the gVisor worker runs on the host",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: null,
      desktop: false,
      mobile: false,
      browser: true,
      egressControl: true,
      autoSleep: true,
      api: true,
      sdk: true,
      cli: true,
      mcp: null,
      webhook: null,
    },
    lifecycle: {
      pauseRetains: "memory",
      resumeTime:
        "Not published as a single figure; light sleep freezes execution in place, and a deep pause stores an encrypted checkpoint of memory and workspace files",
      sessionLimit: "Not published",
    },
    sdkLanguages: ["Python", "TypeScript", "Go", "Rust"],
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/OpenSandbox-Labs/OpenSandbox",
      verifiedAt: "2026-12-25",
      costSummary:
        "Self-hosted only, with no hosted service or vendor rate card. The source is published under the MIT + NO CLAUDE license (MITNC-1.0), which excludes Anthropic and other named parties, so it is source-available rather than OSI open source. The cost is your own Ubuntu 24.04 x86-64 server.",
      billingUnit: "self-hosted (MITNC-1.0)",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "Not published as a maximum; workers adjust CPU within configured limits",
      maxRam:
        "Not published as a maximum; the largest tested Python group held 24 sessions for 60 seconds",
      storageLimit:
        "Default work disk uses tmpfs, so important files must be exported before a sandbox is deleted",
      bootTime:
        "Project benchmark on one gVisor host: warm pool create P50 42.9 ms, cached image 215.4 ms, filesystem snapshot 233.5 ms",
      networkIsolation:
        "An egress proxy scopes outbound access by destination and injects credentials into matching HTTP(S) requests so agent code can call an API without reading its key.",
      operatingSystems: ["Ubuntu 24.04 x86-64 host with systemd and cgroup v2"],
    },
    overview:
      "OpenSandbox from OpenSandbox-Labs is a separate project from the catalog's existing OpenSandbox entry, which points at opensandbox-group/OpenSandbox and open-sandbox.ai. The Labs organisation was created on 2026-12-24, its repository is not a GitHub fork, and it uses a different license, a Rust control plane and gVisor workers instead of the group's Docker, Kubernetes and Firecracker stack. It gives each agent a private Linux workspace to run code, edit files and drive Chromium. Sessions can be frozen for short waits or checkpointed, with memory and workspace files encrypted, so compute is released and the session resumes under the same sandbox ID; encrypted checkpoints in S3-compatible storage let another eligible worker recover a session. E2B fork() branches from the same execution point, OCI templates are built from Dockerfiles or registry images, and a warm pool is prewarmed per template. Native SDKs exist for Python, TypeScript, Go and Rust, and supported E2B SDK operations work against a deployment. The project shipped ten releases from v0.1 to v1.4.0 between 2026-12-24 and 2026-12-25 and has one star, so it is very new.",
    keyFeatures: [
      "gVisor sandboxes on Ubuntu hosts without KVM",
      "Checkpoint memory and files, release compute, and resume under the same sandbox ID",
      "E2B-compatible fork() for parallel branches",
      "OCI templates from Dockerfiles or registry images, with warm pools",
      "Egress proxy that injects credentials into matching requests",
      "Native SDKs for Python, TypeScript, Go and Rust, plus supported E2B operations",
      "Encrypted checkpoints in S3-compatible storage for cross-host recovery",
      "Worker pools enrolled over SSH, with Prometheus and Grafana observability",
    ],
    sampleCode: {
      language: "bash",
      filename: "opensandbox-labs-install.sh",
      code: `curl -fsSL https://raw.githubusercontent.com/OpenSandbox-Labs/OpenSandbox/v1.4.0/deploy/install-release.sh | sudo bash -s -- install v1.4.0
sudo opensandbox-release admin   # open the private link and save the workspace API key
npm install e2b@2.55.0           # then point the E2B SDK at http://127.0.0.1:18789`,
    },
    openSource: false,
    featured: false,
    rating: 3.9,
    status: "beta",
    alternatives: ["opensandbox"],
    builtOn: ["gVisor"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "firecracker-vs-docker-vs-gvisor",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-26",
    updatedAt: "2026-12-26",
  },
  {
    id: "sobafuchs-sandy",
    slug: "sobafuchs-sandy",
    name: "sandy (sobafuchs)",
    description:
      "MIT command-line launcher that starts OpenCode or Claude Code in a fresh microsandbox microVM restored from a shared base snapshot, with project mounts, best-effort secret-file masks and a network allowlist, on macOS arm64 or Linux.",
    logo: "SY",
    logoBg: "#1C1917",
    logoTextColor: "#FDE68A",
    website: "https://github.com/sobafuchs/sandy",
    documentation: "https://github.com/sobafuchs/sandy/blob/main/docs/architecture.md",
    github: "https://github.com/sobafuchs/sandy",
    githubStars: 0,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "MicroVM", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Wraps the microsandbox Go SDK, which runs libkrun microVMs; on Linux microsandbox requires KVM and glibc",
        "Builds one warm agent-base snapshot and restores a fresh sandbox from it for each launch, discarding the VM's writes to the base disk when the agent exits",
        "Keeps its runtime, cache and config under sandy's own directories instead of global microsandbox state",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: true,
      fork: false,
      gpu: null,
      desktop: false,
      mobile: false,
      browser: null,
      egressControl: true,
      autoSleep: false,
      api: false,
      sdk: false,
      cli: true,
      mcp: null,
      webhook: false,
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/sobafuchs/sandy",
      verifiedAt: "2026-12-25",
      costSummary:
        "Free and open source under MIT, installed with Homebrew on Apple Silicon or built with Go, with no hosted service or vendor rate card. The cost is your own macOS arm64 or Linux amd64/arm64 machine.",
      billingUnit: "self-hosted (MIT)",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "2 CPUs by default for build, provisioning and launch VMs, configurable",
      maxRam: "4G by default, configurable",
      bootTime: "Not published",
      networkIsolation:
        "Network policy defaults to public with a built-in allowlist that user and project config can extend. Mount excludes are enforced inside the guest by overmounting matching paths, which the README calls best-effort: paths created after launch are not masked, and a root process inside the guest could unmount the masks.",
      operatingSystems: ["macOS arm64", "Linux amd64 and arm64 with KVM and glibc"],
    },
    overview:
      "sandy is a deliberately small launcher rather than a new runtime: its architecture document says it wraps the microsandbox Go SDK, and the isolation boundary is the microsandbox libkrun microVM. What sandy adds is a fixed workflow for two agents. It builds one shared agent-base snapshot from a mise Debian image with Node, Python, Go and the enabled agent CLIs, provisions agent configuration in a VM restored from that snapshot, and then restores a fresh VM for every sandy opencode or sandy claude launch, layering the project folder, extra mounts, auth files and network rules on top. SSH keys are not forwarded unless configured. The project prioritises simplicity over configuration and supports only OpenCode and Claude Code for now. It is very new: the repository was created on 2026-12-25 and reached v0.2.0 and two v0.3.0 release candidates the same day, with no stars. It is unrelated to the catalog's Kontext Security Sandy listing.",
    keyFeatures: [
      "One command to run OpenCode or Claude Code in a fresh microsandbox microVM",
      "Shared agent-base snapshot restored for each launch",
      "Project and extra host bind mounts with best-effort exclusion masks",
      "Network allowlist extended by user and project configuration",
      "Optional forwarding of selected host SSH keys",
      "Homebrew formula for Apple Silicon and Go install",
    ],
    sampleCode: {
      language: "bash",
      filename: "sandy-quickstart.sh",
      code: `brew tap sobafuchs/sandy https://github.com/sobafuchs/sandy
brew install sandy
sandy opencode .
sandy claude .`,
    },
    openSource: true,
    featured: false,
    rating: 3.4,
    status: "beta",
    alternatives: ["microsandbox", "agent-vm"],
    builtOn: ["microsandbox", "libkrun"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "firecracker-vs-docker-vs-gvisor"],
    createdAt: "2026-12-26",
    updatedAt: "2026-12-26",
  },
  {
    id: "sanpedro",
    slug: "sanpedro",
    name: "San Pedro",
    description:
      "MIT local microVM jails for Linux: each project runs in its own libkrun VM with a KVM boundary, a copy-on-write btrfs rootfs, an isolated home directory, native Wayland windows and optional OpenCode, without mounting host credentials.",
    logo: "SP",
    logoBg: "#1C1917",
    logoTextColor: "#FCA5A5",
    website: "https://github.com/daemonp/sanpedro",
    documentation: "https://github.com/daemonp/sanpedro#readme",
    github: "https://github.com/daemonp/sanpedro",
    githubStars: 0,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "MicroVM", "Desktop Sandbox", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "One libkrun microVM per jail, loaded dynamically by the host CLI, with a custom Linux 6.12 kernel or the libkrunfw fallback",
        "Copy-on-write btrfs snapshot of an Arch guest rootfs built with rootless Podman",
        "virtiofs mounts for an isolated per-project home, a persistent workspace, a read-only shared directory and custom mounts, with forbidden host directories blocked",
        "Guest agent speaks framed JSON RPC over vsock for exec, PTY, GUI launch, services and shutdown",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: false,
      gpu: null,
      desktop: true,
      mobile: false,
      browser: true,
      egressControl: null,
      autoSleep: false,
      api: false,
      sdk: false,
      cli: true,
      mcp: null,
      webhook: false,
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/daemonp/sanpedro",
      verifiedAt: "2026-12-25",
      costSummary:
        "Free and open source under MIT, with AUR packages for Arch Linux or a source build, and no hosted service or vendor rate card. The cost is your own Linux x86-64 host with KVM.",
      billingUnit: "self-hosted (MIT)",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "4 CPUs by default, configurable per jail",
      maxRam: "8192 MiB by default, configurable per jail",
      bootTime: "Not published",
      networkIsolation:
        "Networking uses libkrun TSI by default or a passt sidecar. An opt-in guest SOCKS5 proxy over vsock can share the jail's network or VPN stack with the host. No domain allowlist is documented.",
      operatingSystems: ["Linux x86-64 host with KVM and a Wayland compositor (Arch guest)"],
    },
    overview:
      "San Pedro gives an agent, or a corporate VPN, endpoint sensor or locked-down browser, its own Linux machine while the host stays separate. Each jail is a libkrun microVM with a real KVM boundary, a copy-on-write rootfs, a persistent isolated home that shares no host credentials, and a persistent workspace that is either managed or a host bind mount. GUI apps such as Chromium and Ghostty appear as native Wayland windows through sommelier or waypipe, and each jail gets a distinct window class for compositor rules. The guest image bundles OpenCode, Claude Code, the Antigravity CLI and common toolchains, and a supervised OpenCode server can be paired from the host. Optional features include a shared YubiKey through a virtual UHID device and host CTAP2 broker, opt-in guest SSH, and Cloudflare WARP inside the jail. The project is early: the repository was created on 2026-12-25, released v0.1.0 and v0.1.1 the same day, and has no stars. It targets Linux x86-64 only.",
    keyFeatures: [
      "One libkrun microVM per project with a KVM boundary",
      "Copy-on-write btrfs rootfs and an isolated persistent home",
      "Native Wayland windows for Chromium and Ghostty",
      "Supervised OpenCode server with host pairing",
      "Optional YubiKey FIDO2 sharing through a host CTAP2 broker",
      "Optional passt networking, guest SSH and Cloudflare WARP",
      "AUR packages and an end-to-end multi-VM smoke test",
    ],
    sampleCode: {
      language: "bash",
      filename: "sanpedro-quickstart.sh",
      code: `sanpedro doctor
sanpedro image build
sanpedro init acme
sanpedro acme                 # interactive shell; starts the VM
sanpedro acme chrome https://example.com
sanpedro acme opencode start`,
    },
    openSource: true,
    featured: false,
    rating: 3.6,
    status: "beta",
    alternatives: ["microsandbox", "krunvm"],
    builtOn: ["libkrun"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "desktop-environments-guide",
      "firecracker-vs-docker-vs-gvisor",
    ],
    createdAt: "2026-12-26",
    updatedAt: "2026-12-26",
  },
  {
    id: "agentopo",
    slug: "agentopo",
    name: "agentopo",
    description:
      "Local-first sandbox control plane for AI coding agents: agents run on a copy of the project inside a gVisor sandbox by default, or a plain container, with hidden files, brokered API keys, domain egress filtering and a review step before changes are applied.",
    logo: "AT",
    logoBg: "#0B1220",
    logoTextColor: "#A7F3D0",
    website: "https://github.com/pminhtri/agentopo",
    documentation: "https://github.com/pminhtri/agentopo/tree/main/docs",
    github: "https://github.com/pminhtri/agentopo",
    githubStars: 0,
    productType: "source_available",
    categories: ["AI Agent Sandbox", "Self-hosted", "Code Execution"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: true,
      other: [
        "Default isolation is gVisor, which the project describes as giving each sandbox its own kernel; it needs agentopo setup and is tested on amd64",
        "Plain Docker or Podman containers are an alternative that shares the host kernel and is not monitored",
        "The agent works on a copy of the project, and changes are collected in a separate results folder for review",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: false,
      fork: false,
      gpu: null,
      desktop: false,
      mobile: false,
      browser: null,
      egressControl: true,
      autoSleep: false,
      api: false,
      sdk: false,
      cli: true,
      mcp: null,
      webhook: false,
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/pminhtri/agentopo",
      verifiedAt: "2026-12-25",
      costSummary:
        "The source is public on GitHub, but the repository has no license file, so no reuse rights are granted. There is no hosted service or vendor rate card; the cost is your own Linux machine, or WSL 2 on Windows, with Docker.",
      billingUnit: "self-hosted (no license published)",
      transparency: "official_verified",
    },
    techSpecs: {
      bootTime:
        "Not published; the first run builds an image with the agent, which takes a few minutes",
      networkIsolation:
        "Network mode none blocks the internet, other sandboxes and the engine's machine. An egress proxy allows HTTPS on port 443 to exact names or groups such as npm and records every connection. With credentials configured, the sandbox gets a placeholder and the proxy adds the real model API key.",
      operatingSystems: [
        "Linux with Docker Engine and systemd for gVisor",
        "Windows with WSL 2 for gVisor",
        "macOS with Docker or Podman, plain containers only",
      ],
    },
    overview:
      "agentopo is a local Go CLI that puts coding agents such as Claude Code, Codex, Gemini CLI and aider inside a sandbox on the developer's own machine. By default the sandbox is gVisor; plain Docker or Podman containers are available but share the host kernel. The agent receives a copy of the project without files matched by fs.deny_read, and its edits land in a results folder that the user reviews with diff and apply. API keys can be brokered so the agent uses the model without seeing the key, and egress can be limited to named domains. Desktop apps and editors that work over SSH can attach to a sandbox through agentopo open, and the README warns that an editor can itself be a way out of the sandbox. The README says the project is in an early base-building phase: audit history, Prometheus metrics and a web portal are planned, and rename and delete have no path in the activity log yet. The repository was created on 2026-12-25, has no stars, no releases and no license.",
    keyFeatures: [
      "gVisor sandboxes by default, with plain containers as an option",
      "Agent works on a copy of the project without denied files",
      "Brokered model API keys that the agent never sees",
      "Domain egress allowlists with recorded connections",
      "Resume keeps project files, login and conversation",
      "SSH access for desktop apps and editors on the same machine",
      "Review changes with diff and apply before they reach the project",
    ],
    sampleCode: {
      language: "bash",
      filename: "agentopo-quickstart.sh",
      code: `task build
./bin/agentopo init
./bin/agentopo setup
./bin/agentopo run claude
./bin/agentopo diff`,
    },
    openSource: false,
    featured: false,
    rating: 3.5,
    status: "beta",
    alternatives: ["opensandbox-labs"],
    builtOn: ["gVisor", "Docker"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "firecracker-vs-docker-vs-gvisor",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-26",
    updatedAt: "2026-12-26",
  },
  {
    id: "privacy-box",
    slug: "privacy-box",
    name: "Privacy Box",
    description:
      "MIT Linux tool that runs free OpenCode agents inside a disposable Cloud Hypervisor microVM: it copies only a chosen folder into the VM, restricts egress to the model endpoint by default, and deletes the session on exit.",
    logo: "PB",
    logoBg: "#0F172A",
    logoTextColor: "#C4B5FD",
    website: "https://github.com/rafaelsudbrackzimmermann/privacy-box",
    documentation:
      "https://github.com/rafaelsudbrackzimmermann/privacy-box/blob/main/docs/guia-tecnico.md",
    github: "https://github.com/rafaelsudbrackzimmermann/privacy-box",
    githubStars: 1,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "MicroVM", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Cloud Hypervisor microVM on Linux x86-64 with KVM",
        "virtiofsd serves a filtered copy of the chosen folder and runs isolated inside bubblewrap; the copy is read-only in strict mode",
        "The microVM has only a loopback interface; connections leave over vsock through a host egress filter that checks the TLS server name",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: false,
      fork: false,
      gpu: null,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: false,
      sdk: false,
      cli: true,
      mcp: false,
      webhook: false,
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/rafaelsudbrackzimmermann/privacy-box",
      verifiedAt: "2026-12-25",
      costSummary:
        "Free and open source under MIT, with no account, login or vendor rate card. It uses free OpenCode models, and the cost is your own Linux x86-64 machine with KVM.",
      billingUnit: "self-hosted (MIT)",
      transparency: "official_verified",
    },
    techSpecs: {
      bootTime: "Not published",
      networkIsolation:
        "In strict and shell modes only opencode.ai:443 is allowed, checked by TLS server name. Web mode also allows public web traffic on ports 80 and 443 and blocks IPv6, private and local addresses.",
      operatingSystems: [
        "Linux x86-64 host with KVM; Windows and macOS only through SSH to such a Linux host",
      ],
    },
    overview:
      "Privacy Box is a small standalone command-line tool, not only an OpenCode configuration helper: its Linux scripts create a temporary disk copy, start Cloud Hypervisor and enforce egress on the host. The idea is a disposable workspace for agents, comparable to a privacy browser. The user passes one folder, the tool copies it into the VM, and the session is deleted on exit, so edits inside the VM never change the original folder. Three modes trade capability for exposure: ultra private allows only reading and searching the folder, terminal offline adds a shell and editing on the copy, and shell plus internet also allows public web access. The project states its limits plainly: the model still runs in the cloud, so prompts, files the agent reads and the connection IP reach the model provider, and it is an open beta without guarantees. The README and technical guide are written in Portuguese. The repository was created on 2026-12-24 and has one star.",
    keyFeatures: [
      "Disposable Cloud Hypervisor microVM per OpenCode session",
      "Only the chosen folder is copied, and the copy is discarded on exit",
      "Three modes: strict read-only, offline shell, and shell with public web",
      "Egress over vsock filtered by TLS server name",
      "virtiofsd isolated inside bubblewrap",
      "Install skill that lets an existing agent set up the tool",
    ],
    sampleCode: {
      language: "bash",
      filename: "privacy-box-quickstart.sh",
      code: `git clone https://github.com/rafaelsudbrackzimmermann/privacy-box.git
cd privacy-box
bash linux/install-linux.sh
./privacy-box run examples
./privacy-box run /path/to/folder -p strict`,
    },
    openSource: true,
    featured: false,
    rating: 3.5,
    status: "beta",
    alternatives: ["microsandbox", "sanpedro"],
    builtOn: ["Cloud Hypervisor"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "egress-and-credential-isolation"],
    createdAt: "2026-12-26",
    updatedAt: "2026-12-26",
  },
  {
    id: "orochi",
    slug: "orochi",
    name: "Orochi",
    description:
      "MIT Python 3.15 interpreter written in pure Go, with an in-process sandbox for untrusted or AI-written code, an optional child-process backend confined by Landlock and seccomp or Seatbelt, a compiler to single executables, and a Go embedding API.",
    logo: "OR",
    logoBg: "#1E1B4B",
    logoTextColor: "#FDE68A",
    website: "https://i2y.github.io/orochi/",
    documentation: "https://i2y.github.io/orochi/",
    github: "https://github.com/i2y/orochi",
    githubStars: 1,
    productType: "runtime_engine",
    categories: ["Code Execution", "Self-hosted", "AI Agent Sandbox"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Language-level sandbox inside the interpreter: files, network hosts and processes are denied unless the host allows them, and it is not a container or VM",
        "The ChildProcess backend runs each session in its own child process with a memory limit, and confines it with Landlock and seccomp on Linux or Seatbelt on macOS before it runs code",
        "Pure Go with no cgo and no installed Python; the standard library is bundled",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: null,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: true,
      sdk: true,
      cli: true,
      mcp: true,
      webhook: false,
    },
    sdkLanguages: ["Go"],
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/i2y/orochi",
      verifiedAt: "2026-12-25",
      costSummary:
        "Free and open source under MIT, installed with go install, with no hosted service or vendor rate card. The cost is the machine that embeds or runs it.",
      billingUnit: "self-hosted (MIT)",
      transparency: "official_verified",
    },
    techSpecs: {
      bootTime:
        "A fresh interpreter is ready in about 4 ms inside the host process, according to the project site",
      networkIsolation:
        "Sandbox is an allow-list of files, network hosts and process starts, checked wherever the interpreter reaches the operating system. It does not cover Go host functions, and the project says untrusted code should also run in its own process under operating-system isolation and resource limits. The interpreter sandbox is not available on Windows.",
      operatingSystems: [
        "macOS on Apple silicon (development platform)",
        "Linux arm64 and x86-64",
        "Windows builds but has not been run, and the sandbox is unavailable there",
      ],
    },
    overview:
      "Orochi is a language interpreter sandbox rather than a cloud sandbox or microVM runtime, and it fits the directory the same way Monty does: it contains code written by users or models without booting a machine. It implements Python 3.15 in pure Go. With a Sandbox option, code gets no file, network host or subprocess unless allowed, raises PermissionError otherwise, and stops after a time, step, memory or output limit; a host audit function can watch or deny sensitive operations. The Executor API keeps a session across calls for agent code-mode workflows, and the ChildProcess backend adds a separate process confined by the operating system. orochi-compile turns ordinary programs into executables, and Go programs can embed the interpreter and exchange values with Python. The repository was created on 2026-12-16, before the discovery window, and has frequent releases up to v0.15.2 on 2026-12-25, with one star.",
    keyFeatures: [
      "Python 3.15 interpreter in pure Go",
      "Allow-list sandbox for files, network hosts and processes",
      "Time, step, memory and output limits for untrusted code",
      "Child-process backend confined by Landlock and seccomp or Seatbelt",
      "Executor sessions for code written by AI agents",
      "Compiler from Python programs to single executables",
      "Embeddable from Go, with calls in both directions",
    ],
    sampleCode: {
      language: "go",
      filename: "orochi-sandbox.go",
      code: `res, err := orochi.RunCode(ctx, code, orochi.ExecOptions{
	Stdlib:  stdlib.FS,
	Sandbox: &orochi.Sandbox{Read: []string{"./data"}},
	Limits:  orochi.Limits{Timeout: 2 * time.Second},
})`,
    },
    openSource: true,
    featured: false,
    rating: 3.7,
    status: "beta",
    alternatives: ["monty"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "sandbox-escapes-guide"],
    createdAt: "2026-12-26",
    updatedAt: "2026-12-26",
  },
  {
    id: "safepit",
    slug: "safepit",
    logo: "SP",
    name: "Safepit",
    description:
      "Single-binary Go tool (sp) for running isolated Linux sandboxes for Claude Code, Codex, and other agents on your own Linux server, using Firecracker on KVM hosts or gVisor as a fallback, with host-side egress allowlisting and API key injection.",
    website: "https://github.com/Danutu89/safepit",
    github: "https://github.com/Danutu89/safepit",
    documentation: "https://github.com/Danutu89/safepit/blob/main/docs/README.md",
    categories: ["AI Agent Sandbox", "MicroVM", "Self-hosted"],
    productType: "open_source_tool",
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    runtime: {
      firecracker: true,
      gvisor: true,
      docker: false,
      other: ["Linux KVM"],
    },
    capabilities: {
      persistent: true,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: true,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: true,
      sdk: true,
      cli: true,
      mcp: true,
      webhook: false,
    },
    sdkLanguages: ["TypeScript", "Python"],
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/Danutu89/safepit",
      verifiedAt: "2026-12-26",
      costSummary:
        "Free and open source under Apache-2.0 for self-hosting on your own Linux server with no vendor fee; you pay only for your own server infrastructure.",
      billingUnit: "self-hosted (Apache-2.0)",
      transparency: "official_verified",
    },
    techSpecs: {
      networkIsolation:
        "Sandboxes have no network interface card (NIC); outbound HTTP traffic routes through a host-side proxy that enforces per-sandbox domain allowlists, blocks private addresses, and injects stored API keys on approved domains so secrets stay on the host.",
      operatingSystems: ["Linux (KVM server)", "macOS (CLI client)", "Linux (CLI client)"],
    },
    overview:
      "Safepit is an Apache-2.0 open-source, self-hosted sandbox manager written in Go and distributed as a single binary (sp). On Linux servers with KVM it isolates each sandbox in a Firecracker microVM; on hosts without KVM it falls back to gVisor and refuses to start if neither is available. Sandboxes have no network card and route web traffic through a host-side egress proxy that blocks private networks, restricts outbound domains to an explicit allowlist, and injects API keys stored via sp secret set so credentials never enter the guest. It provides sp code for instant Claude Code and Codex sessions accessible over SSH (including VS Code, Cursor, Zed, and T3 Code) or Tailscale, templates for browser-accessible Linux desktops and Docker-in-sandbox, multi-node clustering with sp join, TypeScript and Python SDKs, a REST API, and an MCP server. Active pre-release development has reached v0.1.0-rc7.",
    keyFeatures: [
      "Firecracker microVMs on KVM hosts with automatic gVisor fallback",
      "No-NIC guest networking with host-side domain allowlist proxy",
      "Host-side API key injection via sp secret set so keys stay outside sandboxes",
      "SSH config integration for Cursor, VS Code, Zed, and T3 Code plus Tailscale access",
      "Built-in coding-agent, browser desktop, and Docker-in-sandbox templates",
      "CLI (sp), REST API, TypeScript/Python SDKs, MCP server, and multi-node sp join",
    ],
    sampleCode: {
      language: "bash",
      filename: "safepit-quickstart.sh",
      code: `sp code
sp exec <id> -- npm test
sp firewall set <id> --add example.com`,
    },
    openSource: true,
    featured: false,
    rating: 3.9,
    status: "beta",
    alternatives: ["e2b", "microsandbox"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "sandbox-escapes-guide"],
    createdAt: "2026-12-26",
    updatedAt: "2026-12-26",
  },
  {
    id: "scuro",
    slug: "scuro",
    logo: "SC",
    name: "Scuro",
    description:
      "Open-source Go microVM engine running workloads in hardened QEMU/KVM sandboxes without virtual NICs or shared folders, governed by declarative network/resource policies, vsock routing, encrypted persistent vaults, CLI, desktop app, and MCP server.",
    website: "https://scuro.io",
    github: "https://github.com/frizzoot/Scuro",
    documentation: "https://github.com/frizzoot/Scuro/tree/main/docs",
    categories: ["MicroVM", "AI Agent Sandbox", "Self-hosted"],
    productType: "microvm_hypervisor",
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    runtime: {
      firecracker: false,
      gvisor: false,
      docker: false,
      other: ["QEMU/KVM", "WSL2"],
    },
    capabilities: {
      persistent: true,
      snapshot: false,
      fork: false,
      gpu: true,
      desktop: true,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: false,
      sdk: false,
      cli: true,
      mcp: true,
      webhook: false,
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/frizzoot/Scuro",
      verifiedAt: "2026-12-26",
      costSummary:
        "Free and open source under Apache-2.0 with Debian, Fedora, and Arch packages plus an optional Scuro Desktop app for Linux and Windows 11 WSL2.",
      billingUnit: "self-hosted (Apache-2.0)",
      transparency: "official_verified",
    },
    techSpecs: {
      networkIsolation:
        "Each VM runs in a hardened QEMU process without a virtual network card or shared folders; the guest agent sends connection requests over vsock to an unprivileged host policy router that enforces per-VM destination rules.",
      operatingSystems: ["Linux x86-64 (KVM, CPU & NVIDIA GPU)", "Windows 11 WSL2 (CPU)"],
    },
    overview:
      "Scuro is an Apache-2.0 microVM engine written in Go that combines virtual machine lifecycle management, network isolation, encrypted storage, and access control under a single policy system. Rather than Firecracker, each VM runs in its own hardened QEMU/KVM process configured without a virtual network card or shared host folders; a guest agent communicates over vsock with a host-side policy router that evaluates destination rules, while a separate root helper validates signed boot files and prepares cgroups and devices. Scuro supports ephemeral one-shot runs (scuro try) and persistent workspaces backed by encrypted vaults, inter-VM policy routing, measured boot, NVIDIA GPU passthrough on Linux KVM x86-64, a CLI and terminal dashboard, an optional graphical Scuro Desktop app for Linux and Windows 11 with WSL2, and an MCP server so AI agents can inspect or run policy-governed VMs. Currently in alpha (v0.1.0-alpha.1).",
    keyFeatures: [
      "Hardened per-VM QEMU/KVM sandboxes with no virtual NIC or shared folders",
      "Declarative policy system and vsock policy router for per-VM egress and peer rules",
      "Encrypted vaults for persistent workspaces plus ephemeral scuro try execution",
      "Signed boot verification and hybrid post-quantum TLS 1.3 channels",
      "Linux x86-64 KVM (CPU and NVIDIA GPU) and Windows 11 WSL2 (CPU) support",
      "CLI, terminal dashboard, optional Scuro Desktop app, and MCP server",
    ],
    sampleCode: {
      language: "bash",
      filename: "scuro-try.sh",
      code: `scuro create -connect Debian
scuro try -in task.sh -out result.txt debian -- bash task.sh`,
    },
    openSource: true,
    featured: false,
    rating: 4.0,
    status: "beta",
    alternatives: ["e2b", "microsandbox"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "sandbox-escapes-guide"],
    createdAt: "2026-12-26",
    updatedAt: "2026-12-26",
  },
  {
    id: "straddle",
    slug: "straddle",
    logo: "ST",
    name: "Straddle",
    description:
      "Beta microVM orchestration tool by Virtual Plain for macOS 15+ on Apple silicon that runs coding agents such as Claude Code inside an isolated Linux microVM, sharing Git history without touching the host checkout until commits are reviewed and merged.",
    website: "https://virtualplain.cc/straddle/",
    github: "https://github.com/virtualplain/straddle-releases",
    documentation: "https://virtualplain.cc/straddle/docs/",
    categories: ["AI Agent Sandbox", "MicroVM", "Self-hosted"],
    productType: "runtime_engine",
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    runtime: {
      firecracker: false,
      gvisor: false,
      docker: false,
      other: ["macOS Linux MicroVM"],
    },
    capabilities: {
      persistent: true,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: false,
      sdk: false,
      cli: true,
      mcp: false,
      webhook: false,
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://virtualplain.cc/straddle/",
      costSummary:
        "Pending audit — available as a free beta Homebrew download on Apple silicon macOS 15+; commercial licensing and post-beta pricing are not published.",
      billingUnit: "local macOS beta (Pending audit)",
      transparency: "unverified",
    },
    techSpecs: {
      networkIsolation:
        "Runs separate macOS-sandboxed helper processes (straddled, straddleworker, straddleproxy, straddlegit, straddlesecrets) around each Linux microVM; only straddleproxy opens outbound internet connections according to allowlist policy, while guest communication and port forwarding traverse vsock.",
      operatingSystems: ["macOS 15+ (Apple silicon only)"],
    },
    overview:
      "Straddle is a beta local microVM sandbox orchestrator built by Virtual Plain for running coding agents (supporting Claude Code today) on Apple silicon Macs running macOS 15 or later. Running straddle go inside a Git repository boots an isolated Linux microVM and exposes committed Git history to the guest while keeping the host working tree untouched so developers can inspect and merge commits before accepting them. Its architecture separates the cell daemon (straddled), VM worker (straddleworker), egress proxy (straddleproxy), Git server (straddlegit), and secrets process (straddlesecrets) into distinct macOS sandboxes around the Linux guest, routing network allowlists and explicit localhost port forwarding over vsock. Installed via Homebrew from virtualplain/straddle-releases (currently v0.3.0); binaries are distributed without an open-source license.",
    keyFeatures: [
      "Isolated Linux microVMs on Apple silicon macOS 15+ via Homebrew",
      "Git-based workspace isolation that keeps the host checkout untouched until review",
      "Privilege-separated macOS helper sandboxes for proxy, Git, and secrets",
      "Declarative outbound network allowlist via straddleproxy",
      "Explicit localhost port forwarding over vsock (straddle forward)",
      "Designed for autonomous coding agent workflows (works with Claude Code)",
    ],
    sampleCode: {
      language: "bash",
      filename: "straddle-quickstart.sh",
      code: `brew install virtualplain/tap/straddle
cd ~/code/project
straddle go`,
    },
    openSource: false,
    featured: false,
    rating: 3.9,
    status: "beta",
    alternatives: ["e2b", "microsandbox"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "sandbox-escapes-guide"],
    createdAt: "2026-12-26",
    updatedAt: "2026-12-26",
  },
  {
    id: "opulcloud",
    slug: "opulcloud",
    logo: "OC",
    name: "OpulCloud",
    description:
      "Commercial agent-native cloud platform (v1.0) providing Firecracker-isolated Python execution via REST API with a hard 4-second timeout, shared persistent workspaces, OpenAI-SDK-compatible routing, pgvector memory, A2A swarm protocol, and native MCP server.",
    website: "https://www.opulcloud.com",
    documentation: "https://www.opulcloud.com/docs",
    categories: ["AI Agent Sandbox", "MicroVM", "Code Execution"],
    productType: "commercial_saas",
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: false,
    },
    runtime: {
      firecracker: true,
      gvisor: false,
      docker: false,
    },
    capabilities: {
      persistent: true,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: false,
      autoSleep: true,
      api: true,
      sdk: true,
      cli: false,
      mcp: true,
      webhook: false,
    },
    sdkLanguages: ["Python", "TypeScript"],
    pricing: {
      model: ["Free Tier", "Subscription"],
      freeTier: true,
      pricingUrl: "https://www.opulcloud.com/pricing",
      verifiedAt: "2026-12-26",
      costSummary:
        "Free plan at $0/month (40,000 tokens/month, 20 sandbox executions/min, 1 agent, 100MB vector memory, shared R2 storage); Pro plan at $49/month or ₹4,699 INR/month (30M tokens/month, 60 sandbox executions/min, 10 agents, 5GB vector memory, dedicated Postgres).",
      billingUnit: "monthly subscription + rate-limited executions",
      transparency: "official_verified",
    },
    techSpecs: {
      bootTime: "Vendor-claimed <50ms boot time for Firecracker MicroVM Python execution",
      operatingSystems: ["Linux (managed cloud)"],
    },
    overview:
      "OpulCloud is a commercial managed agent backend (v1.0) that pairs Firecracker-isolated Python code execution with multi-agent orchestration primitives. Developers execute untrusted Python code via a REST endpoint (POST https://api.opulcloud.com/v1/sandbox/execute) with a hard 4-second execution timeout to prevent runaway loops and vendor-claimed sub-50ms startup, alongside shared persistent /workspaces. Beyond raw sandboxing, OpulCloud exposes an OpenAI-SDK-compatible API (base URL https://api.opulcloud.com/v1) supporting BYOK provider routing, auto-injected pgvector semantic memory, an Agent-to-Agent (A2A) swarm delegation protocol, and a native MCP server for Cursor and Claude Desktop.",
    keyFeatures: [
      "Firecracker-isolated Python sandbox execution via REST API",
      "Hard 4-second execution timeout and shared persistent /workspaces",
      "OpenAI-SDK-compatible API with BYOK model routing",
      "Built-in pgvector semantic memory and Agent-to-Agent (A2A) swarm protocol",
      "Native MCP server integration for Cursor and Claude Desktop",
      "Free tier ($0/mo) and Pro plan ($49/mo) with published execution limits",
    ],
    sampleCode: {
      language: "typescript",
      filename: "opulcloud-sandbox.ts",
      code: `const res = await fetch("https://api.opulcloud.com/v1/sandbox/execute", {
  method: "POST",
  headers: { Authorization: "Bearer " + process.env.OPULCLOUD_API_KEY },
  body: JSON.stringify({ code: "print(sum([1, 2, 3]))" }),
});`,
    },
    openSource: false,
    featured: false,
    rating: 3.7,
    status: "active",
    alternatives: ["e2b", "modal"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "sandbox-escapes-guide"],
    createdAt: "2026-12-26",
    updatedAt: "2026-12-26",
  },
  {
    id: "sandboxhub",
    slug: "sandboxhub",
    logo: "SH",
    name: "SandboxHub",
    description:
      "Managed cloud sandbox and Python evaluation service offering isolated Shanghai-region Debian 13 / Python 3.13 environments (2 vCPU, 4 GiB RAM, no outbound internet) billed per second, plus CLI, HTTP API, web console, and self-hosted Docker provider node attachment.",
    website: "https://sandboxhub.cn",
    github: "https://github.com/xlands/SandboxHub",
    documentation: "https://sandboxhub.cn/docs",
    categories: ["AI Agent Sandbox", "Code Execution", "Code Sandbox"],
    productType: "commercial_saas",
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: true,
    },
    runtime: {
      firecracker: false,
      gvisor: false,
      docker: true,
      other: ["Alibaba Cloud Sandbox"],
    },
    capabilities: {
      persistent: false,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: false,
      api: true,
      sdk: false,
      cli: true,
      mcp: false,
      webhook: false,
    },
    pricing: {
      model: ["Pay as you go"],
      freeTier: null,
      pricingUrl: "https://sandboxhub.cn/docs",
      costSummary:
        "Pending audit — documentation specifies credit-based per-second billing rounded up to whole seconds (failed starts refunded), but public unit rates are not listed without signing in.",
      billingUnit: "per-second credit billing (Pending audit)",
      transparency: "unverified",
    },
    techSpecs: {
      maxVcpu: "2 vCPU (managed platform Python 3.13 environment)",
      maxRam: "4 GiB RAM (managed platform Python 3.13 environment)",
      networkIsolation:
        "Managed platform sandboxes (Shanghai region, Debian 13, Python 3.13) run with no outbound internet access, one fresh ephemeral environment per command, up to 15 minutes max duration, and 1 concurrent command per account.",
      operatingSystems: ["Debian 13 Linux (managed cloud)", "Docker nodes (BYOC)"],
    },
    overview:
      "SandboxHub is a cloud sandbox and self-service Python code evaluation platform operated at sandboxhub.cn with a CLI, HTTP API, and web console. Managed platform jobs run on Alibaba Cloud sandboxes in the Shanghai region (2 vCPU, 4 GiB RAM, Debian 13, Python 3.13) with no outbound internet access; each command receives a fresh ephemeral environment for up to 15 minutes and is destroyed on completion. Users can also submit input/output test cases via sandbox eval submit for automated scoring or connect their own Docker machines as compute nodes using sandbox provider join. Billing is credit-based and metered per second (rounded up to whole seconds), though exact public unit pricing requires account login.",
    keyFeatures: [
      "Ephemeral managed Python 3.13 cloud sandboxes (2 vCPU, 4 GiB RAM, no outbound internet)",
      "Self-service automated code evaluation with custom stdin/stdout test cases",
      "CLI (sandbox), HTTP API, and web dashboard with log streaming",
      "Bring-your-own Docker node attachment via sandbox provider join",
      "Per-second credit billing with automatic refund on startup failure",
      "Up to 15-minute command timeout and isolated single-command execution",
    ],
    sampleCode: {
      language: "bash",
      filename: "sandboxhub-cli.sh",
      code: `curl -fsSL https://sandboxhub.cn/install-cli.sh | sh
sandbox login --base https://sandboxhub.cn
sandbox run --platform --cmd "python -V" --wait`,
    },
    openSource: false,
    featured: false,
    rating: 3.6,
    status: "active",
    alternatives: ["e2b", "modal"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "sandbox-escapes-guide"],
    createdAt: "2026-12-26",
    updatedAt: "2026-12-26",
  },
  {
    id: "kibotos",
    name: "Kibotos",
    slug: "kibotos",
    description:
      "Composable hardware-isolated microVM cloud computers for AI agents with OCI templates, desktop VNC packs, persistent volumes, and per-second compute billing.",
    overview:
      "Kibotos provides managed cloud computers for AI agents where each workspace runs in its own hardware-isolated microVM with an independent kernel and writable root disk. Workspaces boot from published templates or custom Containerfile/OCI images and can attach composable Packs (including a graphical Xfce + Chromium desktop over VNC), persistent Volumes, temporary *.kibo.build HTTPS port exposures, outbound allow/block rules with custom DNS, and SOCKS5, WireGuard, or Shadowsocks tunnels for private services. Operated via the kibo CLI, v1 REST API, and official TypeScript, Python, and Go SDKs, with Shanghai and Tokyo (NRT-1) regions live and additional APAC, North America, and EU regions on the roadmap.",
    website: "https://kibo.to",
    documentation: "https://docs.kibo.to",
    logo: "KB",
    logoBg: "#111827",
    logoTextColor: "#ffffff",
    productType: "commercial_saas",
    categories: [
      "AI Agent Sandbox",
      "Cloud Computer",
      "MicroVM",
      "Desktop Sandbox",
      "Code Sandbox",
    ],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: ["Hardware-isolated MicroVM", "OCI / Containerfile Templates"],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: true,
      browser: true,
      api: true,
      sdk: true,
      cli: true,
      mcp: false,
      egressControl: true,
      autoSleep: true,
      webhook: false,
    },
    sdkLanguages: ["TypeScript", "Python", "Go"],
    pricing: {
      model: ["Pay as you go"],
      freeTier: false,
      billingUnit: "per-second vCPU & RAM while running; monthly GiB for extra storage",
      costSummary:
        "NRT-1 Tokyo: $0.0010/vCPU-hr + $0.0008/GiB-hr while running (~$3.74/mo for 2 vCPU / 4 GiB 24/7); first 10 GiB Root Disk free, extra $0.04/GiB/mo; Volumes $0.05/GiB/mo",
      pricingUrl: "https://kibo.to/pricing",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
    },
    techSpecs: {
      bootTime: "Milliseconds (vendor-claimed)",
      operatingSystems: ["Linux"],
      networkIsolation:
        "Outbound allow/block rules, custom DNS, temporary HTTPS port exposures, and SOCKS5/WireGuard/Shadowsocks private networking",
    },
    keyFeatures: [
      "Hardware-isolated microVM workspaces with independent kernels and writable root disks",
      "Composable Packs including an Xfce + Chromium graphical desktop accessible via VNC",
      "Standalone persistent Volumes that outlive workspaces plus 10 GiB free Root Disk per workspace",
      "Outbound egress policies, custom DNS, and SOCKS5/WireGuard/Shadowsocks private service routing",
      "Official kibo CLI, v1 REST API, and TypeScript, Python, and Go SDKs",
    ],
    sampleCode: {
      language: "bash",
      filename: "kibotos-cli.sh",
      code: `curl -fsSL https://raw.githubusercontent.com/felinics/kibotos-sdk/main/install.sh | sh
kibo login
kibo ws create --template kibotos-coding`,
    },
    openSource: false,
    featured: false,
    rating: 4.1,
    status: "active",
    alternatives: ["e2b", "daytona", "modal"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "idle-bill-guide",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
  {
    id: "wasmkernel",
    name: "wasmkernel",
    slug: "wasmkernel",
    description:
      "In-process Linux sandboxes for Rust programs and AI agents running unkernel's Linux kernel compiled to WebAssembly on wasmtime.",
    overview:
      "wasmkernel (published on crates.io as wasmkernel-sandbox) embeds unkernel's Linux kernel compiled to WebAssembly inside a host Rust process on wasmtime 48, giving each sandbox an Alpine Linux environment with apk and no VM, container daemon, or root privileges. Sandboxes enforce CPU count (1 to 16 CPUs), memory, and execution time limits, default to no network or DNS (Egress::None) with optional host allowlisting (Egress::allow_hosts), and support in-memory live fork and persistent save/restore across restarts.",
    website: "https://github.com/Aditya1404Sal/wasmkernel",
    documentation: "https://github.com/Aditya1404Sal/wasmkernel/blob/main/docs/usage.md",
    github: "https://github.com/Aditya1404Sal/wasmkernel",
    githubStars: 100,
    logo: "WK",
    logoBg: "#4f46e5",
    logoTextColor: "#ffffff",
    productType: "runtime_engine",
    categories: ["AI Agent Sandbox", "Code Execution", "Code Sandbox", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: ["WebAssembly (wasmtime)", "unkernel Linux-in-Wasm"],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: false,
      desktop: false,
      browser: false,
      api: true,
      sdk: true,
      cli: false,
      mcp: false,
      egressControl: true,
      autoSleep: false,
      webhook: false,
    },
    sdkLanguages: ["Rust"],
    pricing: {
      model: ["Open Source (MIT)"],
      freeTier: true,
      billingUnit: "Free / self-hosted",
      costSummary: "Free and open source (MIT)",
      pricingUrl: "https://github.com/Aditya1404Sal/wasmkernel/blob/main/LICENSE",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    techSpecs: {
      bootTime: "~25 ms open, ~35 ms fork (vendor-claimed)",
      maxVcpu: "16 vCPUs",
      operatingSystems: ["Linux", "macOS"],
      networkIsolation: "Default-deny egress (no network or DNS) with explicit host allowlist",
    },
    keyFeatures: [
      "Runs unkernel's Linux kernel compiled to WebAssembly on wasmtime with no VM, container, or root",
      "Full Alpine Linux guest userland with apk package installation",
      "Live sandbox forking (~35 ms vendor-claimed) and persistent save/restore across restarts",
      "Per-sandbox CPU, memory, and execution time limits with default-deny egress host allowlisting",
      "Runs on macOS and Linux (arm64 and x86_64) as a Rust crate with documented HTTP bridging",
    ],
    sampleCode: {
      language: "rust",
      filename: "wasmkernel-example.rs",
      code: `use std::time::Duration;
use wasmkernel_sandbox::{Config, Egress, KernelSet, Kernels, Limits, Sandboxes};

let sandboxes = Sandboxes::new(Config {
    kernels: Kernels::Set(KernelSet::from_dir("kernels")?),
    cpus: 4,
    egress: Egress::allow_hosts(["dl-cdn.alpinelinux.org"]),
    save_dir: Some("saves".into()),
    ..Default::default()
})?;
let sb = sandboxes.open("task-42")?;
let out = sb.run("python3 -c 'print(6 * 7)'", Limits::time(Duration::from_secs(5)))?;`,
    },
    openSource: true,
    featured: false,
    rating: 4.1,
    status: "beta",
    alternatives: ["gvisor", "firecracker"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "sandbox-escapes-guide",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
  {
    id: "kiln",
    name: "Kiln",
    slug: "kiln",
    description:
      "Open-source Rust microVM monitor for Linux and KVM that boots, restores, and live-forks microVMs in milliseconds from a single static binary.",
    overview:
      "Kiln is a Linux/KVM virtual machine monitor written in Rust as a single static binary with no daemon, designed for AI agent sandboxes, untrusted code execution, CI runners, and serverless functions. It supports live process-level VM forking via fork(2) with copy-on-write memory and disk overlays, full and incremental disk/memory snapshots, userfaultfd lazy restore, live migration, a built-in unprivileged jailer, per-thread seccomp filters, dynamic per-VM egress allowlists, rootless networking via passt, and virtio-fs host directory sharing.",
    website: "https://konradasb.github.io/kiln/",
    documentation: "https://github.com/konradasb/kiln/blob/main/docs/README.md",
    github: "https://github.com/konradasb/kiln",
    githubStars: 1,
    logo: "KL",
    logoBg: "#db5518",
    logoTextColor: "#ffffff",
    productType: "microvm_hypervisor",
    categories: ["MicroVM", "AI Agent Sandbox", "Self-hosted", "Code Execution"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: ["KVM MicroVM (custom Rust VMM)"],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: false,
      desktop: false,
      browser: false,
      api: true,
      sdk: true,
      cli: true,
      mcp: false,
      egressControl: true,
      autoSleep: false,
      webhook: false,
    },
    sdkLanguages: ["Rust", "Go", "Python", "TypeScript"],
    pricing: {
      model: ["Open Source (Apache-2.0)"],
      freeTier: true,
      billingUnit: "Free / self-hosted",
      costSummary: "Free and open source (Apache-2.0)",
      pricingUrl: "https://github.com/konradasb/kiln/blob/main/LICENSE",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    techSpecs: {
      bootTime: "62.4 ms cold boot, 1.5 ms restore, 3.2 ms live fork (vendor-claimed)",
      operatingSystems: ["Linux"],
      networkIsolation:
        "Built-in jailer, per-thread seccomp, per-VM dynamic egress allowlist, and rootless passt networking",
    },
    keyFeatures: [
      "Single static Rust VMM binary for Linux/KVM with no background daemon",
      "Live fork(2) cloning of running microVMs with CoW memory, disk overlays, and separate networks",
      "Full/incremental disk and memory snapshots, userfaultfd lazy restore, and live migration",
      "Built-in jailer, per-thread seccomp filters, dynamic egress allowlists, and virtio-fs sharing",
      "CLI plus Rust, Go, Python, and TypeScript SDKs",
    ],
    sampleCode: {
      language: "bash",
      filename: "kiln-fork.sh",
      code: `kiln run --detach --name agent --kernel guest/vmlinux --vsock cid=3 \
  --disk path=guest/rootfs.ext4,overlay=agent.overlay --set lifecycle.forkable=true
kiln exec agent -- sh -c 'echo prepared once > /run/state'
kiln fork --count 10 agent
kiln exec agent-7 -- cat /run/state`,
    },
    openSource: true,
    featured: false,
    rating: 3.9,
    status: "beta",
    alternatives: ["firecracker", "scuro"],
    relatedGuideIds: ["firecracker-vs-docker-vs-gvisor", "ai-agent-sandbox-guide"],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
  {
    id: "boxmyagent",
    name: "BoxMyAgent",
    slug: "boxmyagent",
    description:
      "Self-hosted disposable Linux container sandboxes for AI coding agents to run code, compare fixes by run ID, and retain test reports after cleanup.",
    overview:
      "BoxMyAgent (by mvplab-ai, sibling project to Boxfork) is an Apache-2.0 self-hosted Linux sandbox system for running coding agents against disposable checkouts, comparing independent fixes by run ID, recovering test reports after workspace cleanup, and running reinforcement-learning loops. Unlike Boxfork's long-lived dev workspaces, BoxMyAgent separates a Linux controller from lightweight clients (CLI, MCP adapter, HTTP/OpenAPI, Python SDK on PyPI, and Node.js/TypeScript SDK). Its alpha runtime uses Docker/Podman containers sharing the host Linux kernel.",
    website: "https://boxmyagent.com/",
    documentation: "https://boxmyagent.com/docs/",
    github: "https://github.com/mvplab-ai/boxmyagent",
    githubStars: 1,
    logo: "BM",
    logoBg: "#2256c9",
    logoTextColor: "#ffffff",
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "Code Sandbox", "Self-hosted", "Code Execution"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: false,
      other: ["Linux Containers (Docker / Podman)"],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      browser: false,
      api: true,
      sdk: true,
      cli: true,
      mcp: true,
      egressControl: false,
      autoSleep: false,
      webhook: false,
    },
    sdkLanguages: ["Python", "TypeScript"],
    pricing: {
      model: ["Open Source (Apache-2.0)"],
      freeTier: true,
      billingUnit: "Free / self-hosted",
      costSummary: "Free and open source (Apache-2.0)",
      pricingUrl: "https://github.com/mvplab-ai/boxmyagent/blob/main/LICENSE",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    techSpecs: {
      operatingSystems: ["Linux", "macOS"],
      networkIsolation: "Container-level isolation (alpha runtime shares the host Linux kernel)",
    },
    keyFeatures: [
      "Disposable container sandboxes that retain test reports, exit codes, and cleanup records by run ID",
      "Side-by-side comparison of competing coding-agent fixes on identical checkouts",
      "Separate Linux controller architecture with OpenAPI HTTP interface",
      "CLI, MCP adapter, PyPI Python SDK (boxmyagent), and Node.js/TypeScript SDK",
      "Prebuilt non-root Python guest image on GHCR for AMD64 and ARM64",
    ],
    sampleCode: {
      language: "bash",
      filename: "boxmyagent-install.sh",
      code: `curl -fsSL https://get.boxmyagent.com | sh
python3 -m pip install boxmyagent==0.1.0a6
boxmyagent --version`,
    },
    openSource: true,
    featured: false,
    rating: 3.7,
    status: "beta",
    alternatives: ["boxfork", "safepit"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "self-hosted-vs-cloud"],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
  {
    id: "blood-sandbox",
    name: "Olostep Blood Sandbox",
    slug: "blood-sandbox",
    description:
      "Local disposable Linux VM runtime written in Blood by Olostep for running AI agent code, tests, and web page rendering without Docker or cloud accounts.",
    overview:
      "Blood Sandbox (by Olostep Technologies, Inc.) is an open-source, MIT-licensed local sandbox runtime written in Blood that boots disposable Linux VMs on Apple silicon macOS and x86-64 Linux KVM with no Docker, cloud account, or API key. Each run starts a fresh Linux kernel and empty workspace with no virtual network adapter and no shared host folders; live web fetches are mediated by the host via policy-checked HTTPS requests, and optional Python and Blood Browser packages run inside the VM over a JSON-lines agent protocol. Marked developer preview and not yet hardened for hostile workloads.",
    website: "https://github.com/olostep-api/blood-sandbox",
    documentation: "https://github.com/olostep-api/blood-sandbox/blob/main/docs/cli.md",
    github: "https://github.com/olostep-api/blood-sandbox",
    githubStars: 3,
    logo: "BS",
    logoBg: "#991b1b",
    logoTextColor: "#ffffff",
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "Code Sandbox", "MicroVM", "Self-hosted", "Browser Sandbox"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: ["Linux KVM (x86-64)", "macOS Apple Silicon VM"],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      browser: true,
      api: false,
      sdk: false,
      cli: true,
      mcp: false,
      egressControl: true,
      autoSleep: false,
      webhook: false,
    },
    pricing: {
      model: ["Open Source (MIT)"],
      freeTier: true,
      billingUnit: "Free / local runtime",
      costSummary: "Free and open source (MIT)",
      pricingUrl: "https://github.com/olostep-api/blood-sandbox/blob/main/LICENSE",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    techSpecs: {
      operatingSystems: ["macOS", "Linux"],
      networkIsolation:
        "No guest virtual NIC and no shared host folders; host mediates policy-checked HTTPS requests for allowlisted pages",
    },
    keyFeatures: [
      "Disposable local Linux VMs on Apple silicon macOS and x86-64 Linux KVM with no Docker or cloud account",
      "No virtual network adapter or mounted host home directory inside the guest",
      "JSON-lines agent protocol (blood-sandbox agent) supporting Python and in-VM Blood Browser rendering",
      "Host-mediated policy-checked HTTPS fetching for local web crawling and Markdown extraction",
      "Built-in Blood compiler playground and reusable session mode",
    ],
    sampleCode: {
      language: "bash",
      filename: "blood-sandbox-agent.sh",
      code: `curl -fsSL https://blood-sandbox.olostep.com/cli | sh
blood-sandbox run -- sh -c 'echo hello >> notes.txt; wc -l < notes.txt'
blood-sandbox install python browser`,
    },
    openSource: true,
    featured: false,
    rating: 3.7,
    status: "beta",
    alternatives: ["tart", "scuro"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "self-hosted-vs-cloud"],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
  {
    id: "nixvm",
    name: "nixvm",
    slug: "nixvm",
    description:
      "Portable Rust Linux sandbox running real Linux userlands and OCI images by emulating syscalls across KVM, Apple HVF, software CPUs, and WebAssembly.",
    overview:
      "nixvm (by Karpelès Lab) is a pre-1.0, MIT-licensed Linux sandbox written in Rust that takes a gVisor-style approach: instead of booting a guest Linux kernel and emulating hardware, it runs unmodified dynamically linked Linux userlands (Alpine, Ubuntu, Python, Node.js, and Docker/OCI roots) while intercepting syscalls in a portable Rust userspace kernel. It accelerates matching guests with KVM on Linux x86-64 or Apple Hypervisor.framework on macOS arm64, falls back to the rsemu software CPU interpreter (x86-64/i386/AArch64/ARM), and compiles to WebAssembly to boot Alpine entirely client-side in a browser.",
    website: "https://karpeleslab.github.io/nixvm/",
    documentation: "https://docs.rs/nixvm",
    github: "https://github.com/KarpelesLab/nixvm",
    githubStars: 6,
    logo: "NX",
    logoBg: "#0f766e",
    logoTextColor: "#ffffff",
    productType: "runtime_engine",
    categories: ["Code Sandbox", "Code Execution", "AI Agent Sandbox", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Userspace Syscall Emulation (Rust)",
        "KVM / Apple Hypervisor.framework",
        "rsemu Software CPU / WebAssembly",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      browser: false,
      api: true,
      sdk: true,
      cli: true,
      mcp: false,
      egressControl: false,
      autoSleep: false,
      webhook: false,
    },
    sdkLanguages: ["Rust"],
    pricing: {
      model: ["Open Source (MIT)"],
      freeTier: true,
      billingUnit: "Free / self-hosted",
      costSummary: "Free and open source (MIT)",
      pricingUrl: "https://github.com/KarpelesLab/nixvm/blob/master/LICENSE",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    techSpecs: {
      operatingSystems: ["Linux", "macOS"],
      networkIsolation:
        "In-VM userspace network stack and TOCTOU-safe passthrough/overlay/tmpfs filesystems",
    },
    keyFeatures: [
      "gVisor-style Linux syscall emulation in portable Rust with no guest Linux kernel",
      "Runs real musl and glibc Linux userlands and Docker/OCI roots including Python and Node.js",
      "Multiple execution backends: Linux KVM, macOS Hypervisor.framework, rsemu interpreter, and browser WebAssembly",
      "Supports multi-CPU SMP scheduling, dynamic linking, signals, threads, and overlay/tmpfs/squashfs filesystems",
      "Published on crates.io with live client-side Alpine demo on GitHub Pages",
    ],
    sampleCode: {
      language: "bash",
      filename: "nixvm-install.sh",
      code: `cargo add nixvm
# Force software CPU interpreter instead of KVM / HVF:
NIXVM_INTERP=1 nixvm --help`,
    },
    openSource: true,
    featured: false,
    rating: 3.9,
    status: "beta",
    alternatives: ["gvisor", "wasmkernel"],
    relatedGuideIds: ["firecracker-vs-docker-vs-gvisor", "sandbox-escapes-guide"],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
  {
    id: "unbox",
    name: "UnBox",
    slug: "unbox",
    description:
      "Single-binary Rust headless Wayland desktop and Linux kernel sandbox for AI agents with CLI, 10-tool MCP server, and live GUI preview.",
    overview:
      "UnBox 2.0 is a self-contained Rust binary for Linux combining an embedded headless Wayland compositor (Smithay with headless GLES/dmabuf or Pixman CPU fallback) and a defense-in-depth Linux kernel sandbox (user, mount, PID, IPC, UTS, and default-disabled network namespaces, pivot_root with read-only host /, Landlock LSM filesystem allowlisting, cBPF seccomp filtering, RLIMIT_NPROC, and PR_SET_PDEATHSIG). Host users declare mount and network policies once (--ro, --cow, --rw, --net, --gpu) so the 10-tool MCP server cannot widen access, while copy-on-write overlays and read-only VCS/config protections keep host repositories safe.",
    website: "https://github.com/untemi/UnBox",
    documentation: "https://github.com/untemi/UnBox/blob/main/README.md",
    github: "https://github.com/untemi/UnBox",
    githubStars: 1,
    logo: "UB",
    logoBg: "#7c3aed",
    logoTextColor: "#ffffff",
    productType: "open_source_tool",
    categories: ["Desktop Sandbox", "AI Agent Sandbox", "Self-hosted", "Code Sandbox"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Linux Namespaces + Landlock LSM + cBPF seccomp",
        "Embedded Smithay Wayland Compositor",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: false,
      fork: false,
      gpu: true,
      desktop: true,
      browser: false,
      api: false,
      sdk: false,
      cli: true,
      mcp: true,
      egressControl: false,
      autoSleep: false,
      webhook: false,
    },
    pricing: {
      model: ["Open Source (MIT)"],
      freeTier: true,
      billingUnit: "Free / self-hosted",
      costSummary: "Free and open source (MIT)",
      pricingUrl: "https://github.com/untemi/UnBox/blob/main/LICENSE-MIT",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    techSpecs: {
      operatingSystems: ["Linux"],
      networkIsolation:
        "Network namespace disabled by default (--net to opt in); immutable host policy enforced via namespaces, Landlock LSM, and cBPF seccomp",
    },
    keyFeatures: [
      "Single Rust binary embedding both a headless Wayland compositor (Smithay) and Linux kernel sandbox",
      "Defense-in-depth isolation with namespaces, pivot_root, Landlock LSM, and cBPF seccomp filters",
      "Copy-on-write project overlays (--cow) and read-only protection of .git/hooks, .envrc, and editor configs",
      "10-tool MCP server (session, exec, windows, screenshot, click, type, wait, clipboard, files, batch)",
      "Live GPU-accelerated session viewer (unbox watch) with cursor trails and action ticker",
    ],
    sampleCode: {
      language: "bash",
      filename: "unbox-quickstart.sh",
      code: `unbox start --res 1280x720 --cow ~/project
unbox exec "ls -la ~"
unbox shot --grid 100 --out /tmp/shot.png
unbox stop`,
    },
    openSource: true,
    featured: false,
    rating: 3.8,
    status: "beta",
    alternatives: ["bubblewrap", "safepit"],
    relatedGuideIds: [
      "desktop-environments-guide",
      "ai-agent-sandbox-guide",
      "sandbox-escapes-guide",
    ],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
  {
    id: "hermetarium",
    name: "Hermetarium",
    slug: "hermetarium",
    description:
      "Source-available Go supervisor that runs coding agents as root inside an OCI image behind a Docker or Firecracker wall with Squid as the sole logged egress gate.",
    overview:
      "Hermetarium (part of Hobelbank) boots an OCI image in which an AI coding agent has full root access to shell, packages, and files, while enforcing isolation outside the image through a Go supervisor. Operators choose between a weak wall (Docker/runc) or a strong wall (Firecracker microVM) and route all outbound traffic exclusively through Squid with an operator-supplied ACL that fails closed if unavailable. API keys never enter the container or VM image; Squid injects credentials on egress and records every outbound call in an I/O log. Licensed under the PolyForm Noncommercial License 1.0.0.",
    website: "https://pihme.github.io/hermetarium/",
    documentation: "https://github.com/pihme/hermetarium/blob/main/USAGE.md",
    github: "https://github.com/pihme/hermetarium",
    githubStars: 3,
    logo: "HM",
    logoBg: "#1f8a6a",
    logoTextColor: "#ffffff",
    productType: "source_available",
    categories: ["AI Agent Sandbox", "MicroVM", "Self-hosted", "Code Sandbox"],
    runtime: {
      firecracker: true,
      docker: true,
      gvisor: false,
      other: ["OCI Image + Fail-Closed Squid Egress Gate"],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      browser: false,
      api: false,
      sdk: false,
      cli: true,
      mcp: false,
      egressControl: true,
      autoSleep: false,
      webhook: false,
    },
    pricing: {
      model: ["Source Available (Noncommercial)"],
      freeTier: true,
      billingUnit: "Free for noncommercial self-hosting",
      costSummary: "Free for noncommercial use (PolyForm Noncommercial 1.0.0)",
      pricingUrl: "https://github.com/pihme/hermetarium/blob/main/LICENSE",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    techSpecs: {
      operatingSystems: ["Linux"],
      networkIsolation:
        "Fail-closed Squid egress proxy as sole outbound path with operator ACL, access logging, and host-side API key injection",
    },
    keyFeatures: [
      "Agents operate freely as root inside an OCI image while containment is enforced outside",
      "Selectable isolation walls: Docker/runc (weak wall) or Firecracker microVM (strong wall)",
      "Fail-closed Squid egress gate with operator-supplied ACL and full outbound I/O logging",
      "API keys stay in host-side squid.conf and are injected on egress rather than placed in the guest",
      "Mature versioned releases (hermetarium/v2.7.6) with Nix-pinned CI test suite",
    ],
    sampleCode: {
      language: "bash",
      filename: "hermetarium-usage.sh",
      code: `# Start the Hermetarium supervisor with your OCI habitat and squid.conf gate
hermetarium --help`,
    },
    openSource: false,
    featured: false,
    rating: 4.0,
    status: "active",
    alternatives: ["safepit", "firecracker"],
    relatedGuideIds: ["egress-and-credential-isolation", "firecracker-vs-docker-vs-gvisor"],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
  {
    id: "tartaros",
    name: "TartarOS",
    slug: "tartaros",
    description:
      "Single-binary Rust local OS sandbox for AI coding agents on macOS and Linux with secret isolation, credential brokering, domain-allowlist egress, and rollback.",
    overview:
      "TartarOS (born out of the sandbox-conformance lab) is an Apache-2.0 single-binary Rust sandbox that confines local AI coding agents such as Claude Code and Codex without Docker or VMs. On Linux it combines Landlock LSM, seccomp, cgroup v2 process/memory caps, and optional PID/network namespaces; on macOS it uses Seatbelt (with a Windows backend in preview). It blocks reads of sensitive paths (~/.ssh, ~/.aws, .env), scrubs environment variables while injecting tokens via a capability broker, routes domain-allowlisted egress through an SSRF-hardened proxy, protects git hooks and editor configs from tampering, and supports workspace snapshots and rollbacks.",
    website: "https://carlostapiacl.github.io/tartaros/",
    documentation: "https://github.com/carlostapiacl/tartaros/blob/main/cli/README.md",
    github: "https://github.com/carlostapiacl/tartaros",
    githubStars: 3,
    logo: "TT",
    logoBg: "#334155",
    logoTextColor: "#ffffff",
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "Self-hosted", "Code Sandbox"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: ["Linux Landlock + seccomp + cgroup v2", "macOS Seatbelt"],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: true,
      fork: false,
      gpu: false,
      desktop: false,
      browser: false,
      api: false,
      sdk: false,
      cli: true,
      mcp: false,
      egressControl: true,
      autoSleep: false,
      webhook: false,
    },
    pricing: {
      model: ["Open Source (Apache-2.0)"],
      freeTier: true,
      billingUnit: "Free / local binary",
      costSummary: "Free and open source (Apache-2.0)",
      pricingUrl: "https://github.com/carlostapiacl/tartaros/blob/main/LICENSE",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    techSpecs: {
      operatingSystems: ["Linux", "macOS", "Windows"],
      networkIsolation:
        "Deny-by-default egress with --allow-domain broker, SSRF defense, UDP/ICMP/raw-socket blocking, and Linux network namespace isolation",
    },
    keyFeatures: [
      "Single Rust binary with no Docker, VM, or account required (Landlock/seccomp on Linux, Seatbelt on macOS)",
      "Secret path denial (~/.ssh, ~/.aws, .env), env scrubbing, and host-side credential-injecting broker",
      "Deny-by-default domain allowlist egress proxy with SSRF protection and per-port localhost grants",
      "Protects git hooks, submodules, and agent/editor configs (.mcp.json, .claude) at any directory depth",
      "Workspace --snapshot / rollback, policy explanation (tartaros explain), and fail-closed enforcement",
    ],
    sampleCode: {
      language: "bash",
      filename: "tartaros-run.sh",
      code: `tartaros run --write ./repo --read-deny ~/.ssh --read-deny ~/.aws \
  --allow-domain api.anthropic.com --allow-domain github.com \
  -- claude --dangerously-skip-permissions -p "fix the failing tests"`,
    },
    openSource: true,
    featured: false,
    rating: 4.0,
    status: "beta",
    alternatives: ["bubblewrap", "safepit"],
    relatedGuideIds: [
      "egress-and-credential-isolation",
      "sandbox-escapes-guide",
      "ai-agent-sandbox-guide",
    ],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
  {
    id: "potluck",
    name: "Potluck",
    slug: "potluck",
    description:
      "Open-source Go compute pool by Sengi that turns idle team Macs and Linux machines into fresh Tart VMs or Kata/gVisor container sandboxes for coding agents and CI.",
    overview:
      "Potluck (by Sengi) lets developers and teams pool spare macOS and Linux machines to run coding-agent sandboxes and GitHub Actions jobs in fresh isolated environments, handing machines back when their owners return. Each sandbox (potluck sandbox create) runs via pluggable isolation drivers: Tart VMs on macOS, or Docker with Kata Containers or gVisor on Linux. Machines connect over Tailscale by default or a self-hosted tunnel, with a single per-machine daemon, CLI, Go package, and MCP server.",
    website: "https://potluck.sh",
    documentation: "https://github.com/sengirunners/potluck/blob/main/README.md",
    github: "https://github.com/sengirunners/potluck",
    githubStars: 3,
    logo: "PL",
    logoBg: "#2f6b34",
    logoTextColor: "#ffffff",
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "Self-hosted", "Code Sandbox", "MicroVM"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: true,
      other: ["Tart VMs (macOS)", "Kata Containers (Linux)"],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: true,
    },
    capabilities: {
      persistent: false,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      browser: false,
      api: true,
      sdk: true,
      cli: true,
      mcp: true,
      egressControl: false,
      autoSleep: false,
      webhook: false,
    },
    sdkLanguages: ["Go"],
    pricing: {
      model: ["Open Source (Apache-2.0)"],
      freeTier: true,
      billingUnit: "Free / self-hosted",
      costSummary: "Free and open source (Apache-2.0)",
      pricingUrl: "https://github.com/sengirunners/potluck/blob/main/LICENSE",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    techSpecs: {
      operatingSystems: ["macOS", "Linux"],
      networkIsolation:
        "Fresh per-job Tart VMs on macOS or Kata/gVisor containers on Linux over Tailscale or custom tunnel",
    },
    keyFeatures: [
      "Pools idle team macOS and Linux machines into on-demand isolated sandboxes and CI runners",
      "Pluggable isolation drivers: Tart VMs on macOS and Docker with Kata Containers or gVisor on Linux",
      "Explicit CPU/RAM sharing caps (--share) that return host machines when their owners resume work",
      "Tailscale peer networking by default or self-managed tunnels with no Potluck accounts required",
      "CLI (potluck sandbox create), Go library, and MCP server integration",
    ],
    sampleCode: {
      language: "bash",
      filename: "potluck-sandbox.sh",
      code: `curl -fsSL https://raw.githubusercontent.com/sengirunners/potluck/main/install.sh | sh
potluck doctor
potluck sandbox create`,
    },
    openSource: true,
    featured: false,
    rating: 3.9,
    status: "beta",
    alternatives: ["tart", "gvisor", "daytona"],
    relatedGuideIds: ["self-hosted-vs-cloud", "ai-agent-sandbox-guide"],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
  {
    id: "bloodvm",
    name: "BloodVM",
    slug: "bloodvm",
    description:
      "Experimental Firecracker-compatible microVM monitor written from scratch in Blood, with full and differential snapshots, a jailer, and seccomp filters on Linux KVM and Apple silicon macOS.",
    overview:
      "BloodVM is a virtual machine monitor for microVMs written from scratch in the Blood language, with no dependencies besides Blood's standard library. It speaks Firecracker's API and accepts Firecracker's command line and configuration files, so existing Firecracker tooling can drive it. It runs Linux guests on KVM (x86-64 and arm64) and on Apple silicon macOS, provides virtio block, network, vsock, entropy, balloon, persistent memory and memory hotplug devices, and supports full and differential snapshots restored from a file or by a page fault handler, plus a metadata service, rate limiters, logs and metrics. Seccomp filters are on by default and a jailer is included. The project labels itself experimental, states that it has not had a security audit, and advises against running untrusted guests on it yet; its status document lists CPU templates, PCI and asynchronous block I/O as the largest gaps.",
    website: "https://github.com/Deepam02/bloodvm",
    documentation: "https://github.com/Deepam02/bloodvm/blob/main/docs/architecture.md",
    github: "https://github.com/Deepam02/bloodvm",
    githubStars: 21,
    logo: "BV",
    logoBg: "#7f1d1d",
    logoTextColor: "#ffffff",
    productType: "microvm_hypervisor",
    categories: ["MicroVM", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: ["KVM / Hypervisor.framework MicroVM (Blood VMM, Firecracker-compatible API)"],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: true,
      fork: false,
      gpu: false,
      desktop: false,
      browser: false,
      api: true,
      sdk: false,
      cli: true,
      mcp: false,
      egressControl: false,
      autoSleep: false,
      webhook: false,
    },
    pricing: {
      model: ["Open Source (MIT)"],
      freeTier: true,
      billingUnit: "Free / self-hosted",
      costSummary: "Free and open source (MIT)",
      pricingUrl: "https://github.com/Deepam02/bloodvm/blob/main/LICENSE",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    techSpecs: {
      operatingSystems: ["Linux (x86-64, arm64)", "macOS (Apple silicon)"],
      networkIsolation: "Seccomp filters on by default, a jailer, and virtio network rate limiters",
    },
    keyFeatures: [
      "Firecracker-compatible API, command line, and configuration files",
      "Linux guests on KVM (x86-64 and arm64) and on Apple silicon macOS",
      "Full and differential snapshots restored from a file or by a page fault handler",
      "PUT /snapshot/prepare copies memory while the VM runs to shorten snapshot pauses",
      "Seccomp filters enabled by default plus a jailer; experimental and not security audited",
    ],
    sampleCode: {
      language: "bash",
      filename: "bloodvm-quickstart.sh",
      code: "bloodvm --no-api --config-file vm.json\nbloodvm --api-sock /tmp/bloodvm.sock",
    },
    openSource: true,
    featured: false,
    rating: 3.6,
    status: "beta",
    alternatives: ["firecracker", "kiln"],
    relatedGuideIds: ["firecracker-vs-docker-vs-gvisor", "ai-agent-sandbox-guide"],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },

  {
    id: "jailoc",
    name: "jailoc",
    slug: "jailoc",
    description:
      "Local libkrun microVM per workspace for coding agents on Apple silicon macOS and Linux/KVM, sharing only selected directories and brokering every network connection.",
    overview:
      "jailoc, maintained by Seznam.cz, gives coding agents such as OpenCode, Claude Code, GitHub Copilot CLI, OmO, pi, Antigravity CLI, Mistral Vibe and Freehand their own libkrun microVM per workspace, each with its own kernel. Only the project directories the user shares, plus read-only snapshots of listed files, are visible inside the VM, and a network broker on the host decides every connection: destinations that no allow rule matches are denied apart from the coding agent's own endpoints, and private and reserved IP ranges stay closed unless a rule opens them. With enable_docker the Docker daemon runs inside the workspace VM instead of mounting the host socket, and agents run in detachable sessions attached over SSH. The default image is Ubuntu 26.04 with Node.js, Python 3.14 and language servers. The project documents its limits: shared directories are read-write, Landlock does not confine VMM metadata operations on Linux, and the macOS VMM runs under a deprecated Seatbelt profile.",
    website: "https://seznam.github.io/jailoc/",
    documentation: "https://seznam.github.io/jailoc/",
    github: "https://github.com/seznam/jailoc",
    githubStars: 58,
    logo: "JL",
    logoBg: "#cc0000",
    logoTextColor: "#ffffff",
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "MicroVM", "Self-hosted", "Code Sandbox"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: false,
      other: ["libkrun MicroVM"],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: true,
      browser: true,
      api: false,
      sdk: false,
      cli: true,
      mcp: false,
      egressControl: true,
      autoSleep: false,
      webhook: false,
    },
    pricing: {
      model: ["Open Source (MIT)"],
      freeTier: true,
      billingUnit: "Free / self-hosted",
      costSummary:
        "Free and open source (MIT); release binaries embed a VM runtime with Apache-2.0, LGPL-2.1 and GPL-2.0 components",
      pricingUrl: "https://github.com/seznam/jailoc/blob/main/LICENSE",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    techSpecs: {
      operatingSystems: [
        "macOS (Apple silicon)",
        "Linux amd64 (arm64 experimental) with KVM and Landlock ABI 3+",
      ],
      networkIsolation:
        "Host-side network broker with default-deny egress rules, closed private and reserved ranges, and optional upstream proxy",
    },
    keyFeatures: [
      "One libkrun microVM with its own kernel per workspace",
      "Only explicitly shared directories and read-only file snapshots are visible to the agent",
      "Host network broker enforces default-deny egress and blocks private ranges",
      "Optional Docker daemon inside the workspace VM, with no host socket mounting",
      "Detachable agent sessions over SSH, proxy routes and a browser desktop for workspace apps",
    ],
    sampleCode: {
      language: "bash",
      filename: "jailoc-start.sh",
      code: "brew install --cask seznam/tap/jailoc\ncd my-project && jailoc",
    },
    openSource: true,
    featured: false,
    rating: 4.2,
    status: "active",
    alternatives: ["microsandbox", "libkrun", "docker-sandboxes"],
    builtOn: ["libkrun"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "egress-and-credential-isolation"],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
  {
    id: "fcvm",
    name: "fcvm",
    slug: "fcvm",
    description:
      "Open-source Rust runtime that runs Podman containers inside Firecracker or Cloud Hypervisor microVMs on Linux/KVM, restoring VMs from snapshots and cloning them copy-on-write.",
    overview:
      "fcvm runs Podman containers inside microVMs on Linux with KVM, using the same images and registries as Podman, so each container gets its own guest kernel instead of sharing the host kernel through namespaces. The VMM is Firecracker by default or Cloud Hypervisor with --hypervisor cloud-hypervisor. It is built around snapshots: the first run of an image boots cold and saves a snapshot, later runs restore it, and a running VM can be snapshotted and restored as many clones with copy-on-write disks and memory paged in on demand. fcvm serve exposes a ComputeSDK-compatible HTTP API for creating sandboxes, running code and commands, and managing files and terminals. Kernel profiles add nested virtualization, GPU passthrough through vfio-pci, and Android Emulator guests, and Cloud Hypervisor boots Windows guests. Networking modes are rootless (default, with a transparent egress proxy over vsock), bridged, and routed IPv6. It is dual-licensed MIT or Apache-2.0.",
    website: "https://fcvm.dev/",
    documentation: "https://github.com/ejc3/fcvm#readme",
    github: "https://github.com/ejc3/fcvm",
    githubStars: 24,
    logo: "FV",
    logoBg: "#0f172a",
    logoTextColor: "#38bdf8",
    productType: "open_source_tool",
    categories: ["MicroVM", "AI Agent Sandbox", "Self-hosted", "Code Execution"],
    runtime: {
      firecracker: true,
      docker: true,
      gvisor: false,
      other: ["Cloud Hypervisor", "Podman containers inside microVMs"],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: true,
      desktop: true,
      browser: true,
      api: true,
      sdk: true,
      cli: true,
      mcp: false,
      egressControl: false,
      autoSleep: false,
      webhook: false,
    },
    sdkLanguages: ["TypeScript"],
    pricing: {
      model: ["Open Source (MIT or Apache-2.0)"],
      freeTier: true,
      billingUnit: "Free / self-hosted",
      costSummary: "Free and open source (MIT or Apache-2.0, at your option)",
      pricingUrl: "https://github.com/ejc3/fcvm/blob/main/LICENSE-MIT",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    techSpecs: {
      bootTime:
        "34 ms median from spawning fcvm snapshot run to exec-ready guest (vendor-claimed, Graviton4)",
      operatingSystems: ["Linux with KVM (x86-64, arm64)"],
      networkIsolation:
        "Rootless, bridged, or routed IPv6 networking; rootless outbound IPv4 TCP goes through a transparent egress proxy over vsock",
    },
    keyFeatures: [
      "Podman containers run inside microVMs with their own guest kernel",
      "Snapshot-first startup with copy-on-write clones and on-demand memory paging",
      "Firecracker by default, Cloud Hypervisor optional (Windows guests via UEFI)",
      "GPU passthrough via vfio-pci, Android Emulator guests, and nested virtualization profiles",
      "fcvm serve ComputeSDK-compatible HTTP API and fcvm-playwright browser-in-VM package",
    ],
    sampleCode: {
      language: "bash",
      filename: "fcvm-serve.sh",
      code: "./fcvm serve --port 8090\ncurl -s -X POST localhost:8090/v1/sandboxes -H 'Content-Type: application/json' -d '{\"runtime\":\"python\"}'",
    },
    openSource: true,
    featured: false,
    rating: 4.1,
    status: "beta",
    alternatives: ["firecracker", "cloud-hypervisor", "kata-containers"],
    builtOn: ["Firecracker", "cloud-hypervisor"],
    relatedGuideIds: ["firecracker-vs-docker-vs-gvisor", "ai-agent-sandbox-guide"],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
  {
    id: "gpu-ai-sandboxes",
    name: "GPU.ai Sandboxes",
    slug: "gpu-ai-sandboxes",
    description:
      "On-demand GPU sandboxes where an AI agent or program creates an isolated container on its own dedicated GPU machine through an API, billed per second and wiped when it ends.",
    overview:
      "GPU.ai Sandboxes (also reached via sandboxes.ai) give an AI agent or program an isolated container on its own GPU machine, created through the API, to run shell commands and Python code, move files in and out, and open ports as private HTTPS links. Each sandbox has a whole machine and its GPUs to itself, with no fractional GPUs and no CPU-only sandboxes. Access is through the Python SDK (gpuai-sdk), the TypeScript SDK, the gpu sandboxes CLI, the MCP server, and REST. Sandboxes are billed per second of GPU time at the GPU's hourly price with a three-minute minimum, end after a 10-minute idle timeout by default, and live at most 6 hours (up to 24). The machine is destroyed when the sandbox ends, so nothing is kept; pausing and snapshotting are not supported. The default image includes PyTorch with CUDA, and any public image with /bin/sh works.",
    website: "https://gpu.ai/products/gpu-sandboxes",
    documentation: "https://gpu.ai/docs/sandboxes",
    logo: "GA",
    logoBg: "#111827",
    logoTextColor: "#a3e635",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Code Execution", "Code Sandbox"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: false,
      other: ["Isolated container on a dedicated GPU machine"],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: false,
      fork: false,
      gpu: true,
      desktop: false,
      browser: false,
      api: true,
      sdk: true,
      cli: true,
      mcp: true,
      egressControl: false,
      autoSleep: true,
      webhook: false,
    },
    sdkLanguages: ["Python", "TypeScript"],
    pricing: {
      model: ["Pay as you go"],
      freeTier: false,
      billingUnit: "per second of GPU time at the GPU's hourly price",
      costSummary:
        "Billed per second of GPU time at the selected GPU's hourly price from the normal GPU.ai balance, with a three-minute minimum for a sandbox that ran; a sandbox that fails before it runs is charged only the seconds it held a machine. Hourly GPU prices vary by GPU type and stock.",
      pricingUrl: "https://gpu.ai/pricing",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    lifecycle: {
      sessionLimit: "6h default, up to 24h",
    },
    techSpecs: {
      operatingSystems: ["Linux (GPU container)"],
      networkIsolation:
        "Each sandbox runs on its own GPU machine; ports can be opened as private HTTPS links",
    },
    keyFeatures: [
      "Isolated container on a whole dedicated GPU machine per sandbox",
      "Run shell commands and Python code, transfer files, and open up to 16 ports as private links",
      "Python and TypeScript SDKs, gpu sandboxes CLI, MCP server, and REST API",
      "Per-second GPU billing with a three-minute minimum; machine wiped when the sandbox ends",
      "PyTorch with CUDA default image or any public image with /bin/sh; storage buckets mountable as folders",
    ],
    sampleCode: {
      language: "python",
      filename: "gpuai-sandbox.py",
      code: 'from gpuai_sdk.sandboxes import Sandbox\n\nwith Sandbox.create(gpu="rtx_a6000") as sb:\n    r = sb.run("nvidia-smi")\n    print(r.exit_code, r.stdout)\n    r = sb.run_code("import torch; print(torch.cuda.is_available())")\n    print(r.stdout)',
    },
    openSource: false,
    featured: false,
    rating: 4.0,
    status: "active",
    alternatives: ["modal", "spheron-agent-gpu"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "idle-bill-guide"],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },

  {
    id: "boxcrane",
    name: "BoxCrane",
    slug: "boxcrane",
    description:
      "Native Linux VMs and persistent Ubuntu workspaces for Apple silicon Macs, written in Blood on Virtualization.framework, for builds, tests, Docker containers, and per-agent workspaces.",
    overview:
      "BoxCrane (formerly lazycontainer) runs native Linux VMs and workspaces on Apple silicon Macs so builds, tests and Docker containers run on a Linux ext4 disk without Docker Desktop, Lima, Colima or QEMU. It calls Apple Virtualization.framework directly, boots a custom 16 KB-page Linux kernel with Ubuntu 24.04 ARM64 guests, and is written in the Blood language. Persistent workspaces are driven with bx (import a Git snapshot, run commands, persistent tmux shells, export patches, APFS copy-on-write VM forks, and port forwarding), and bx ws runs multiple coding-agent workspaces inside one shared VM; the project notes that --isolated hides other workspaces through user and mount namespaces but is not a security boundary. bx init installs Claude Code and Codex skills, a built-in MCP server can be limited to throwaway sandboxes, and boxcrane vm boots disposable Alpine VMs. It requires an Apple silicon Mac.",
    website: "https://znz-systems.github.io/boxcrane/",
    documentation: "https://github.com/ZNZ-systems/boxcrane#readme",
    github: "https://github.com/ZNZ-systems/boxcrane",
    githubStars: 15,
    logo: "BC",
    logoBg: "#1e293b",
    logoTextColor: "#f8fafc",
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "Self-hosted", "Code Sandbox"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: false,
      other: ["Apple Virtualization.framework Linux VM"],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: false,
      desktop: false,
      browser: false,
      api: false,
      sdk: false,
      cli: true,
      mcp: true,
      egressControl: false,
      autoSleep: false,
      webhook: false,
    },
    pricing: {
      model: ["Open Source (MIT)"],
      freeTier: true,
      billingUnit: "Free / self-hosted",
      costSummary: "Free and open source (MIT)",
      pricingUrl: "https://github.com/ZNZ-systems/boxcrane/blob/main/LICENSE",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    techSpecs: {
      operatingSystems: ["macOS (Apple silicon only)"],
      networkIsolation:
        "Linux VMs on Apple Virtualization.framework; shared-VM workspaces use user and mount namespaces for accident isolation, not as a security boundary",
    },
    keyFeatures: [
      "Linux VMs on Apple Virtualization.framework with no Docker Desktop, Lima, or QEMU dependency",
      "Persistent Ubuntu 24.04 ARM64 workspaces on ext4 with optional Docker Engine and Compose",
      "APFS copy-on-write VM forks (bx fork) and Git patch export (bx diff)",
      "Shared-VM multi-agent workspaces (bx ws) with --isolated namespace separation",
      "Claude Code and Codex skills, MCP server with sandbox-only mode, and disposable Alpine VMs",
    ],
    sampleCode: {
      language: "bash",
      filename: "boxcrane-workspace.sh",
      code: "brew install pzep1/tap/boxcrane\nbx init\nbx start dev --docker\nbx import dev . && bx run dev -- npm test",
    },
    openSource: true,
    featured: false,
    rating: 3.9,
    status: "beta",
    alternatives: ["apple-containerization", "tart", "docker-sandboxes"],
    builtOn: ["Apple Virtualization.framework"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "self-hosted-vs-cloud"],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
  {
    id: "blinkvm",
    name: "BlinkVM",
    slug: "blinkvm",
    description:
      "E2B-compatible Firecracker microVM sandboxes for AI agents billed per second, with pause, resume and fork, a desktop for computer use, and a self-hostable AGPL-3.0 engine.",
    overview:
      "BlinkVM offers Linux microVM sandboxes for AI agents through an E2B-compatible API: pointing the E2B SDK at E2B_DOMAIN=blinkvm.dev with a BlinkVM key keeps existing code working. Sandboxes support commands, files, terminals, ports and run_code for coding agents, a full desktop with a live view for computer use, forking one running sandbox into up to 20 copies, and pause and resume that keep files and processes, with no compute charge while paused. Official SDKs exist for Python (blinkvm) and TypeScript (@blinkdotnew/blinkvm), plus a sandbox MCP server and LangChain and Mastra integrations. The open-source engine (odr-hostd) runs Firecracker v1.18.0 microVMs on an Ubuntu 24.04 x86-64 KVM host, each with an XFS reflink copy-on-write disk, a dedicated TAP device with nftables rules and a DNS filter. The engine is AGPL-3.0, while the SDKs, CLI and sandbox MCP server are Apache-2.0. BlinkVM also sells GitHub Actions runners.",
    website: "https://blinkvm.dev/sandboxes/",
    documentation: "https://blinkvm.dev/docs/",
    github: "https://github.com/blink-new/blinkvm",
    githubStars: 1,
    logo: "BV",
    logoBg: "#0b0f19",
    logoTextColor: "#22d3ee",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "MicroVM", "Cloud Computer", "Desktop Sandbox", "Self-hosted"],
    runtime: {
      firecracker: true,
      docker: false,
      gvisor: false,
      other: ["Firecracker v1.18.0 microVM (optional patches)"],
    },
    deployment: {
      cloud: true,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: false,
      desktop: true,
      browser: true,
      api: true,
      sdk: true,
      cli: true,
      mcp: true,
      egressControl: true,
      autoSleep: true,
      webhook: false,
    },
    sdkLanguages: ["Python", "TypeScript"],
    pricing: {
      model: ["Free Tier", "Pay as you go", "Subscription"],
      freeTier: true,
      billingUnit: "per second while running",
      costSummary:
        "Free plan $0 with $10 credit (10 sandboxes at once); Pay as you go $0 + usage (100 sandboxes); Team $49/month + usage (500 sandboxes). A 2 vCPU, 2 GiB sandbox is $0.0576/hour, billed per second while running, with no compute charge while paused.",
      pricingUrl: "https://blinkvm.dev/pricing/",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "memory",
    },
    techSpecs: {
      bootTime: "481 ms median create to first command output (vendor-measured)",
      operatingSystems: ["Linux"],
      networkIsolation:
        "Dedicated TAP device per microVM with nftables rules and a DNS filter (self-hosted engine)",
    },
    keyFeatures: [
      "E2B-compatible sandbox API usable with the E2B SDK by changing domain and key",
      "Firecracker microVMs with commands, files, terminals, ports, and run_code",
      "Pause and resume keeping files and processes, and fork into up to 20 copies",
      "Desktop with live view for computer use",
      "Self-hostable AGPL-3.0 Firecracker engine on Linux KVM hosts",
    ],
    sampleCode: {
      language: "python",
      filename: "blinkvm-sandbox.py",
      code: 'from blinkvm import Sandbox  # pip install blinkvm\nwith Sandbox.create("code-interpreter-v1") as sbx:\n    print(sbx.run_code("print(6 * 7)").logs.stdout[0])  # 42',
    },
    openSource: true,
    featured: false,
    rating: 4.1,
    status: "active",
    alternatives: ["e2b", "daytona"],
    builtOn: ["Firecracker"],
    relatedGuideIds: ["e2b-vs-daytona", "ai-agent-sandbox-guide", "idle-bill-guide"],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
  {
    id: "eurobase-sandboxes",
    name: "Eurobase Sandboxes",
    slug: "eurobase-sandboxes",
    description:
      "EU-hosted Linux virtual machine sandboxes for coding agents such as Claude Code, Codex, OpenCode and Gemini CLI, with egress modes, Vault-forwarded secrets, and Python, LangChain and MCP access.",
    overview:
      "Eurobase Sandboxes are part of Eurobase Cloud, which describes itself as built, deployed and run in Europe. A sandbox is a virtual machine where a coding agent works on a copy of a connected GitHub repository: it can install packages and run tests without touching the user's computer, then push a branch and open a pull request. Supported agents are Claude Code, Codex, OpenCode, Gemini CLI and Grok Build, or a sandbox can start without an agent. Sizes range from S (2 cores, 1.5 GB) to XL (4 cores, 11.3 GB). Internet access can be open, allowlisted to up to 100 domains, or closed, and project Vault secrets are forwarded so the sandbox sees only a placeholder. Sandboxes stop after 15 minutes without activity, keep files for 30 days when stopped, and run at most 24 hours. Access is through the eurobase CLI, SSH, an MCP server, sandbox keys, a Python client, a LangChain Deep Agents backend and an OpenAI Agents SDK client. Eurobase describes sandboxes as isolated VMs but does not publish the hypervisor.",
    website: "https://eurobase.dev",
    documentation: "https://eurobase.dev/docs/sandboxes",
    logo: "EB",
    logoBg: "#003399",
    logoTextColor: "#ffcc00",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Cloud Computer", "Code Sandbox"],
    runtime: {
      firecracker: null,
      docker: false,
      gvisor: false,
      other: ["Linux virtual machine (hypervisor not published)"],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: false,
      gpu: false,
      desktop: false,
      browser: false,
      api: true,
      sdk: true,
      cli: true,
      mcp: true,
      egressControl: true,
      autoSleep: true,
      webhook: false,
    },
    sdkLanguages: ["Python"],
    pricing: {
      model: ["Free Tier", "Subscription"],
      freeTier: true,
      billingUnit: "included sandbox hours per month, counted per started minute at size M",
      costSummary:
        "Free EUR 0/month includes 2 sandbox hours and 1 sandbox at a time; Starter EUR 10/month + VAT includes 10 hours and up to 3 at once; Pro EUR 20/month + VAT includes 20 hours and up to 10 at once, counted at size M. Extra sandbox time beyond the included hours cannot be bought yet.",
      pricingUrl: "https://eurobase.dev/pricing",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    lifecycle: {
      pauseRetains: "disk",
      sessionLimit: "24h",
    },
    techSpecs: {
      maxVcpu: "4 vCPU (size XL)",
      maxRam: "11.3 GB (size XL)",
      bootTime: "2-4 s on a reused VM, 22-52 s on a new VM (vendor-measured)",
      operatingSystems: ["Linux"],
      networkIsolation:
        "Egress modes open (except mail ports), allowlist of up to 100 domains over HTTP/HTTPS, or closed; Vault secrets forwarded as placeholders",
    },
    keyFeatures: [
      "Full Linux virtual machines for coding agents working on a copy of a GitHub repository",
      "Claude Code, Codex, OpenCode, Gemini CLI and Grok Build, or no agent",
      "Egress modes open, allowlist, or closed, with Vault secrets forwarded to allowed hosts",
      "Stop keeps files for 30 days; resume on the next command",
      "CLI, SSH, MCP server, sandbox keys, Python client, LangChain Deep Agents and OpenAI Agents SDK integrations",
    ],
    sampleCode: {
      language: "bash",
      filename: "eurobase-sandbox.sh",
      code: "npx eurobase@latest sbx create claude --repo owner/name\neurobase sbx exec <id> -- npm test",
    },
    openSource: false,
    featured: false,
    rating: 4.0,
    status: "active",
    alternatives: ["e2b", "daytona", "vercel-sandbox"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "egress-and-credential-isolation"],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },

  {
    id: "agentfs",
    name: "AgentFS",
    slug: "agentfs",
    description:
      "Turso's SQLite-backed filesystem for AI agents with an agentfs run sandbox that isolates file changes through copy-on-write overlays, plus SDKs, audit timelines and snapshots.",
    overview:
      "AgentFS, from Turso, is a filesystem designed for AI agents that stores files, state and history in a single SQLite database file. Beyond the filesystem itself, the agentfs run command executes a program, including coding agents such as Claude Code, Codex and OpenCode, in a sandboxed copy-on-write environment: on Linux it uses FUSE with an overlay filesystem and user namespaces, and on macOS it uses NFS with an overlay filesystem and Apple's Sandbox. Named sessions persist across runs, --allow grants write access to extra directories, and an experimental --experimental-sandbox mode uses ptrace-based syscall interception on Linux. Every file operation and tool call can be recorded for audit timelines, and the database can be copied to snapshot or restore agent state. The project is in beta and describes itself as complementary to VM or container sandboxes such as Docker Sandboxes.",
    website: "https://www.agentfs.ai",
    documentation: "https://docs.turso.tech/agentfs/guides/sandbox",
    github: "https://github.com/tursodatabase/agentfs",
    githubStars: 3565,
    logo: "AF",
    logoBg: "#1ebca1",
    logoTextColor: "#ffffff",
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "Self-hosted", "Code Sandbox"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Copy-on-write overlay filesystem (FUSE + user namespaces on Linux, NFS + Apple Sandbox on macOS)",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: false,
      gpu: false,
      desktop: false,
      browser: false,
      api: true,
      sdk: true,
      cli: true,
      mcp: true,
      egressControl: false,
      autoSleep: false,
      webhook: false,
    },
    sdkLanguages: ["TypeScript", "Python", "Rust"],
    pricing: {
      model: ["Open Source (MIT)"],
      freeTier: true,
      billingUnit: "Free / self-hosted",
      costSummary: "Free and open source (MIT)",
      pricingUrl: "https://github.com/tursodatabase/agentfs/tree/main/licenses",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    techSpecs: {
      operatingSystems: ["Linux", "macOS"],
      networkIsolation:
        "Filesystem-level copy-on-write isolation; no network egress controls documented",
    },
    keyFeatures: [
      "agentfs run executes coding agents in a copy-on-write sandbox that leaves the source tree untouched",
      "Linux: FUSE + overlay filesystem with user namespaces; macOS: NFS + overlay with Apple's Sandbox",
      "Named sessions shared between agents and terminals",
      "Audit timeline of file operations and tool calls stored in SQLite",
      "TypeScript, Python and Rust SDKs, MCP server, and optional encryption of the delta layer",
    ],
    sampleCode: {
      language: "bash",
      filename: "agentfs-run.sh",
      code: "curl -fsSL https://agentfs.ai/install | bash\nagentfs run --session fix-bug-123 claude",
    },
    openSource: true,
    featured: false,
    rating: 4.0,
    status: "beta",
    alternatives: ["bubblewrap", "docker-sandboxes"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "sandbox-escapes-guide"],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
  {
    id: "agentfront-enclave",
    name: "Enclave (AgentFront)",
    slug: "agentfront-enclave",
    description:
      "Apache-2.0 JavaScript sandbox for code written by AI agents that statically validates an allowlisted JavaScript subset and runs it in a reduced realm with time, iteration and memory limits.",
    overview:
      "Enclave by AgentFront runs AgentScript, the subset of JavaScript that a language model writes to call tools, under the host application's control. A script is checked statically, rewritten so the runtime can enforce limits, and executed where it reaches only the globals and tools it is given. The static layer (@enclave-vm/ast) pre-scans source text and accepts only an allowlist of syntax, globals and property keys. The Node.js runtime (@enclave-vm/core) runs a validated script in a realm holding only allowed globals, behind a membrane, with limits on time, iterations, tool calls and memory; an optional worker pool adds a per-worker heap limit and hard stop. The browser runtime uses nested sandboxed iframes with a strict Content Security Policy. The project states that the Node.js runtime is not process isolation, that its memory limit is an estimate, and that tenants that must not share a process need a process or container each. It is distinct from Eclipse Enclave.",
    website: "https://enclave.agentfront.dev",
    documentation: "https://github.com/agentfront/enclave#readme",
    github: "https://github.com/agentfront/enclave",
    githubStars: 10,
    logo: "EN",
    logoBg: "#e8a045",
    logoTextColor: "#111827",
    productType: "runtime_engine",
    categories: ["Code Execution", "AI Agent Sandbox", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: ["JavaScript interpreter sandbox (static validation + reduced realm)"],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: false,
      fork: false,
      gpu: false,
      desktop: false,
      browser: true,
      api: true,
      sdk: true,
      cli: false,
      mcp: false,
      egressControl: false,
      autoSleep: false,
      webhook: false,
    },
    sdkLanguages: ["TypeScript"],
    pricing: {
      model: ["Open Source (Apache-2.0)"],
      freeTier: true,
      billingUnit: "Free / self-hosted",
      costSummary: "Free and open source (Apache-2.0)",
      pricingUrl: "https://github.com/agentfront/enclave/blob/main/LICENSE",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    techSpecs: {
      operatingSystems: ["Node.js", "Browser"],
      networkIsolation:
        "Scripts reach only the globals and tools the host provides; not process isolation",
    },
    keyFeatures: [
      "Static validation of an allowlisted JavaScript subset (AgentScript) before execution",
      "Reduced realm behind a membrane with only host-provided globals and tools",
      "Limits on time, iterations, tool calls and estimated memory, with optional worker pool",
      "Browser runtime in nested sandboxed iframes with a strict Content Security Policy",
      "Broker, client and React packages for streaming script execution over HTTP",
    ],
    sampleCode: {
      language: "typescript",
      filename: "enclave-run.ts",
      code: "import { Enclave } from '@enclave-vm/core';\n\nconst enclave = new Enclave({\n  securityLevel: 'SECURE',\n  toolHandler: async (name, args) => {\n    if (name === 'getUser') return { id: args.id, name: 'Alice' };\n    throw new Error('Unknown tool: ' + name);\n  },\n});\nconst result = await enclave.run(\"return 6 * 7;\");\nenclave.dispose();",
    },
    openSource: true,
    featured: false,
    rating: 3.8,
    status: "active",
    alternatives: ["deno-sandbox", "bloodjs"],
    relatedGuideIds: ["sandbox-escapes-guide", "ai-agent-sandbox-guide"],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
  {
    id: "winbelt",
    name: "WinBelt",
    slug: "winbelt",
    description:
      "Native Windows runtime for coding agents with a POSIX-style shell, kernel AppContainer isolation, rollback snapshots, ConPTY support and an MCP server.",
    overview:
      "WinBelt is a single Rust executable for Windows 10/11 that gives coding agents Unix-style pipelines, process tools and an MCP server for Claude Code, Codex, Cursor and other clients. Its winbelt box command can run a command inside a Windows kernel AppContainer (--kernel) with networking disabled (--no-net), and can take a source snapshot of the workspace before running a script, with winbelt rollback restoring the latest snapshot. Snapshots cover up to 5,000 files, 5 MiB per file and eight levels of depth, skipping directories such as .git and node_modules. The MCP server exposes 18 tools including winbelt_sandbox_run. The roadmap lists deeper sandbox boundary verification and explicit security model documentation for v0.5.0, so the isolation guarantees are still being documented.",
    website: "https://github.com/LexianLix/WinBelt",
    documentation: "https://github.com/LexianLix/WinBelt#readme",
    github: "https://github.com/LexianLix/WinBelt",
    githubStars: 1,
    logo: "WB",
    logoBg: "#137d73",
    logoTextColor: "#ffffff",
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "Self-hosted", "Code Execution"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: ["Windows AppContainer", "Win32 Job Objects"],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: true,
      fork: false,
      gpu: false,
      desktop: false,
      browser: false,
      api: false,
      sdk: false,
      cli: true,
      mcp: true,
      egressControl: true,
      autoSleep: false,
      webhook: false,
    },
    pricing: {
      model: ["Open Source (MIT)"],
      freeTier: true,
      billingUnit: "Free / self-hosted",
      costSummary: "Free and open source (MIT)",
      pricingUrl: "https://github.com/LexianLix/WinBelt/blob/main/LICENSE",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    techSpecs: {
      operatingSystems: ["Windows 10/11 x64"],
      networkIsolation: "AppContainer execution with optional --no-net network restriction",
    },
    keyFeatures: [
      "Kernel AppContainer isolation for commands via winbelt box --kernel",
      "Optional --no-net network restriction for boxed commands",
      "Workspace source snapshots before running a script, with rollback",
      "Native POSIX-style shell with pure-Rust builtins and output budgets",
      "18-tool MCP server for Claude Code, Codex, Cursor and other clients",
    ],
    sampleCode: {
      language: "powershell",
      filename: "winbelt-box.ps1",
      code: 'winbelt box --kernel --no-net --workspace . "echo ready"\nwinbelt box --snapshot --workspace . "python refactor.py"',
    },
    openSource: true,
    featured: false,
    rating: 3.5,
    status: "beta",
    alternatives: ["windows-365-agents"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "sandbox-escapes-guide"],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
  {
    id: "libresbx",
    name: "LibreSBX",
    slug: "libresbx",
    description:
      "GPL-3.0 CLI that runs coding agents in a persistent local microsandbox microVM with a private copy of a Git project, keeping agent credentials on the host.",
    overview:
      "LibreSBX runs coding agents and ordinary commands in a persistent microsandbox with its own Linux kernel, on macOS 14+ (Apple silicon) and Linux (AMD64 or ARM64). By default, when run from a Git worktree, the sandbox gets its own writable snapshot including untracked and ignored files, so guest edits do not modify the host checkout; committed work returns as remote branches such as sbx/main for review. Built-in templates cover Codex, Claude and OpenCode. Agent authentication made on the host is made available without giving the guest access to the host credential file, and with a ChatGPT login the access token stays on the host. Options disable guest networking (--no-net), enable Docker inside the guest, and open a VNC browser desktop for takeover. It builds on the Microsandbox runtime (msb) and adds Git isolation, credential isolation, templates, sessions and port management.",
    website: "https://github.com/lirazsiri/libresbx",
    documentation: "https://github.com/lirazsiri/libresbx/blob/main/docs/installation.md",
    github: "https://github.com/lirazsiri/libresbx",
    githubStars: 7,
    logo: "LB",
    logoBg: "#14532d",
    logoTextColor: "#ffffff",
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "MicroVM", "Self-hosted", "Code Sandbox"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: false,
      other: ["Microsandbox microVM (libkrun)"],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: false,
      gpu: false,
      desktop: true,
      browser: true,
      api: false,
      sdk: false,
      cli: true,
      mcp: false,
      egressControl: true,
      autoSleep: false,
      webhook: false,
    },
    pricing: {
      model: ["Open Source (GPL-3.0)"],
      freeTier: true,
      billingUnit: "Free / self-hosted",
      costSummary: "Free and open source (GPL-3.0)",
      pricingUrl: "https://github.com/lirazsiri/libresbx/blob/main/LICENSE",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    techSpecs: {
      operatingSystems: ["macOS 14+ (Apple silicon)", "Linux (AMD64, ARM64)"],
      networkIsolation:
        "Guest networking can be disabled per run with --no-net; guest TCP ports published to host loopback by default",
    },
    keyFeatures: [
      "Persistent microsandbox microVM with its own Linux kernel per project",
      "Private writable snapshot of the Git worktree; results return as reviewable remote branches",
      "Host-side credential isolation for Codex and Claude logins",
      "Built-in Codex, Claude and OpenCode templates plus Dockerfile-like custom templates",
      "Optional in-guest Docker, VNC browser desktop takeover, detachable sessions and port publishing",
    ],
    sampleCode: {
      language: "bash",
      filename: "libresbx-run.sh",
      code: "curl -fsSL https://liraz.org/libresbx.sh | sh\ncd ~/src/my-project\nsbx codex",
    },
    openSource: true,
    featured: false,
    rating: 3.9,
    status: "active",
    alternatives: ["microsandbox", "docker-sandboxes", "jailoc"],
    builtOn: ["microsandbox"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "egress-and-credential-isolation"],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
  {
    id: "bloodjs",
    name: "BloodJS",
    slug: "bloodjs",
    description:
      "MIT-licensed JavaScript runtime that runs untrusted scripts with no ambient access, step and memory limits, and resumable snapshots, aimed at AI agent code execution.",
    overview:
      "BloodJS is a JavaScript runtime written in the Blood language that runs untrusted JavaScript with no ambient access: no filesystem, network, process or timers, so scripts can only call the functions the host hands them. A script waiting on a host call can be saved to a small checksummed snapshot and resumed later in another process or on another machine. It offers step and memory limits, timeouts, deterministic replay, and an npm package (bloodjs) that ships the confined VM and snapshots as universal WebAssembly, with an optional JIT package. The README has a section for agentic engineering that proposes giving an agent one tool that runs code, and lists untrusted scripts, AI agents and plugins as uses for the portable VM. The project describes itself as a work in progress that is not yet feature-complete.",
    website: "https://github.com/bona-sh/bloodjs",
    documentation: "https://github.com/bona-sh/bloodjs#readme",
    github: "https://github.com/bona-sh/bloodjs",
    githubStars: 19,
    logo: "BJ",
    logoBg: "#312e81",
    logoTextColor: "#ffffff",
    productType: "runtime_engine",
    categories: ["Code Execution", "AI Agent Sandbox", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: ["JavaScript interpreter VM (Blood, WebAssembly build)"],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: false,
      gpu: false,
      desktop: false,
      browser: false,
      api: true,
      sdk: true,
      cli: true,
      mcp: false,
      egressControl: false,
      autoSleep: false,
      webhook: false,
    },
    sdkLanguages: ["JavaScript", "Blood"],
    pricing: {
      model: ["Open Source (MIT)"],
      freeTier: true,
      billingUnit: "Free / self-hosted",
      costSummary: "Free and open source (MIT)",
      pricingUrl: "https://github.com/bona-sh/bloodjs/blob/main/LICENSE",
      transparency: "official_verified",
      verifiedAt: "2026-12-27",
    },
    techSpecs: {
      bootTime: "about 0.2-0.3 ms fresh sandbox with one host call on Node (vendor-claimed)",
      operatingSystems: ["Node.js", "Cloudflare Workers", "WebAssembly hosts"],
      networkIsolation:
        "No ambient filesystem, network, process or timer access; scripts call only host-provided functions",
    },
    keyFeatures: [
      "Runs untrusted JavaScript with no ambient filesystem, network, process, or timer access",
      "Step and memory limits with timeouts",
      "Pause a script waiting on a host call and resume it from a snapshot elsewhere",
      "Universal WebAssembly npm package plus optional JIT",
      "Deterministic replay for debugging agent runs",
    ],
    sampleCode: {
      language: "typescript",
      filename: "bloodjs-runtime.ts",
      code: 'import { Runtime } from "bloodjs";\n\nconst runtime = Runtime.make({\n  maxSteps: 10_000_000,\n  maxMemoryBytes: 32 * 1024 * 1024,\n  globals: { tools: { getUser: async (id: string) => ({ id, name: "Ada" }) } },\n});\nconst result = await runtime.execute("return (await tools.getUser(\'u_1\')).name;");',
    },
    openSource: true,
    featured: false,
    rating: 3.6,
    status: "beta",
    alternatives: ["agentfront-enclave", "deno-sandbox"],
    relatedGuideIds: ["sandbox-escapes-guide", "ai-agent-sandbox-guide"],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
  {
    id: "bloodbox",
    name: "bloodbox",
    slug: "bloodbox",
    description:
      "Experimental self-hosted sandboxes for AI agents, giving each sandbox its own Linux Firecracker microVM, with an HTTP API, web control panel, CLI, SDKs, and MCP.",
    overview:
      "bloodbox is a self-hosted sandbox server for AI agents. Each sandbox runs its own Linux kernel in a Firecracker microVM on a Debian or Ubuntu server with KVM (x86_64 or arm64). Users can pause and resume sandboxes with their memory and running programs, fork running sandboxes, and start new ones from snapshots. The server offers an HTTP API, a web control panel, a command line, Python and TypeScript SDKs, and an MCP server. The project exists as two interchangeable implementations, in Rust and in Blood; the project recommends Rust for a real server because Blood is pre-alpha. A Docker backend is available for machines without KVM, but only for trusted code. The project describes itself as an experiment that has not had a human security review and advises against using it for anything that matters yet. It has no GPUs, user accounts, or multi-server support.",
    website: "https://bloodbox.vercel.app",
    documentation: "https://github.com/tonychang04/bloodbox#readme",
    github: "https://github.com/tonychang04/bloodbox",
    githubStars: 46,
    logo: "BB",
    logoBg: "#7f1d1d",
    logoTextColor: "#ffffff",
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "MicroVM", "Self-hosted", "Code Execution"],
    runtime: {
      firecracker: true,
      docker: true,
      gvisor: null,
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: null,
      snapshot: true,
      fork: true,
      gpu: false,
      desktop: null,
      browser: null,
      api: true,
      sdk: true,
      cli: true,
      mcp: true,
      egressControl: true,
      autoSleep: true,
      webhook: null,
    },
    sdkLanguages: ["Python", "TypeScript"],
    lifecycle: {
      pauseRetains: "memory",
      resumeTime: "0.08 to 0.18 s (Rust version, vendor-claimed medians)",
      sessionLimit: "30 minutes by default, up to 24 hours; pause on timeout is optional",
    },
    pricing: {
      model: ["Pending audit"],
      freeTier: null,
      costSummary: "Pending audit",
      pricingUrl: "https://github.com/tonychang04/bloodbox",
      transparency: "unverified",
    },
    techSpecs: {
      bootTime:
        "1.0 to 1.2 s to create a sandbox on ext4, 0.7 to 0.8 s on XFS (vendor-claimed medians)",
      maxRam: "16 GB per sandbox (default 512 MB)",
      maxVcpu: "8 CPUs per sandbox (default 1)",
      networkIsolation:
        "Firecracker sandboxes can reach the internet but not the host, other sandboxes, or private networks; optional allow_hosts restricts access to listed hosts through a proxy",
      operatingSystems: ["Linux with KVM (Debian or Ubuntu, x86_64 or arm64)"],
      storageLimit:
        "4 GB disk per sandbox by default; configurable when building a Firecracker image",
    },
    keyFeatures: [
      "One Firecracker microVM with its own Linux kernel per sandbox",
      "Pause and resume with memory and running programs, including optional pause on timeout",
      "Fork running sandboxes or create new sandboxes from snapshots",
      "Live terminal in the browser or through bloodbox shell, plus background programs and secret preview links",
      "Host allowlists and proxy-injected secrets on the Firecracker backend",
      "Custom images defined with a Dockerfile",
      "HTTP API, control panel, CLI, Python and TypeScript SDKs, and MCP",
      "Experimental; MIT licensed",
    ],
    sampleCode: {
      language: "bash",
      filename: "bloodbox-quickstart.sh",
      code: 'id=$(bloodbox create --name demo)\nbloodbox exec "$id" python3 -c \'print(6 * 7)\'\nbloodbox rm "$id"',
    },
    openSource: true,
    featured: false,
    status: "beta",
    alternatives: ["e2b", "fcvm", "firecracker"],
    builtOn: ["Firecracker"],
    relatedGuideIds: ["firecracker-vs-docker-vs-gvisor", "ai-agent-sandbox-guide"],
    createdAt: "2026-12-28",
    updatedAt: "2026-12-28",
  },
  {
    id: "tachyonvm",
    name: "TachyonVM",
    slug: "tachyonvm",
    description:
      "Early C++ microVM monitor for Linux KVM and Apple silicon that boots, pauses, snapshots, and restores Linux guests through a subset of the Firecracker API.",
    overview:
      "TachyonVM is a C++ microVM monitor that runs Linux guests on Linux KVM (x86-64 and ARM64) and on Apple silicon macOS with Hypervisor.framework. It saves a running or paused guest and restores it in a fresh process. Its native C++ HTTP server controls one local VM over a Unix socket and implements 36 of 45 Firecracker v1.19 operations. The API build supports 1 to 8 vCPUs, block drives, persistent memory, vsock, ballooning, and memory hotplug; Linux also supports TAP networking. Some ARM64 register and device behavior draws on BloodVM under the MIT license. The project states that both builds are for trusted workloads: there is no production jailer, and neither build has been independently audited for hostile multi-tenancy.",
    website: "https://github.com/ashleyrudland/TachyonVM",
    documentation: "https://github.com/ashleyrudland/TachyonVM/blob/main/scripts/firecracker.md",
    github: "https://github.com/ashleyrudland/TachyonVM",
    githubStars: 7,
    logo: "TV",
    logoBg: "#0f172a",
    logoTextColor: "#ffffff",
    productType: "microvm_hypervisor",
    categories: ["MicroVM", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: null,
      gvisor: null,
      other: ["KVM / Hypervisor.framework MicroVM (C++ VMM, subset of the Firecracker API)"],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: null,
      snapshot: true,
      fork: null,
      gpu: null,
      desktop: null,
      browser: null,
      api: true,
      sdk: null,
      cli: null,
      mcp: null,
      egressControl: null,
      autoSleep: true,
      webhook: null,
    },
    lifecycle: {
      pauseRetains: "memory",
      resumeTime:
        "15.00 ms p95 from load request to first guest reply (vendor-claimed, x86-64 Linux KVM)",
    },
    pricing: {
      model: ["Pending audit"],
      freeTier: null,
      costSummary: "Pending audit",
      pricingUrl: "https://github.com/ashleyrudland/TachyonVM",
      transparency: "unverified",
    },
    techSpecs: {
      maxRam: "512 MiB base memory, plus up to 2,048 MiB of hotplugged memory",
      maxVcpu: "8 vCPUs",
      networkIsolation:
        "Linux API workers drop capabilities and install a seccomp filter; optional Landlock filesystem restrictions; no production jailer",
      operatingSystems: ["Linux with KVM (x86-64, ARM64)", "macOS (Apple silicon)"],
    },
    keyFeatures: [
      "Linux guests on Linux KVM and Apple silicon Hypervisor.framework",
      "Full snapshots of CPU, memory, and device state, restored in a fresh process",
      "Prepared differential snapshots and working-set hints on Linux",
      "HTTP API over a private Unix socket implementing 36 of 45 Firecracker v1.19 operations",
      "Virtio block, persistent memory, entropy, vsock, balloon, and memory hotplug devices",
      "Intended for trusted workloads; no production jailer or independent isolation audit",
    ],
    sampleCode: {
      language: "bash",
      filename: "tachyonvm-quickstart.sh",
      code: 'make api\nrun_dir=$(mktemp -d)\napi=build/tachyonvm-api\nif [ "$(uname -s)" = Linux ]; then api=build/linux/tachyonvm-api; fi\necho "$run_dir/vm.sock"\n"$api" --api-sock "$run_dir/vm.sock" --id demo',
    },
    openSource: true,
    featured: false,
    status: "beta",
    alternatives: ["bloodvm", "firecracker", "cloud-hypervisor"],
    relatedGuideIds: ["firecracker-vs-docker-vs-gvisor", "ai-agent-sandbox-guide"],
    createdAt: "2026-12-28",
    updatedAt: "2026-12-28",
  },
  {
    id: "efimera",
    slug: "efimera",
    name: "Efimera",
    description:
      "Hosted Python execution API for agents: each job boots a fresh jailed Firecracker microVM running Efimera, a C++26 unikernel with CPython 3.12 built in and no Linux guest, returns stdout and shuts down.",
    logo: "EF",
    logoBg: "#111827",
    logoTextColor: "#FDE68A",
    website: "https://utilitar.io/efimera",
    documentation: "https://utilitar.io/efimera/docs/",
    productType: "commercial_saas",
    categories: ["Code Execution", "AI Agent Sandbox", "MicroVM"],
    runtime: {
      firecracker: true,
      docker: false,
      gvisor: false,
      other: [
        "C++26 unikernel guest with CPython 3.12 linked in; Firecracker boots it directly with no Linux guest",
        "One jailed microVM per job, driven over a private virtio-vsock connection and shut down when the job ends",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: null,
      fork: null,
      gpu: null,
      desktop: null,
      browser: null,
      api: true,
      sdk: null,
      cli: null,
      mcp: null,
      egressControl: false,
      autoSleep: null,
      webhook: null,
    },
    lifecycle: {
      pauseRetains: "none",
      sessionLimit:
        "2 seconds of script execution including sleep and cleanup, inside a separate 5-second worker deadline that includes VM startup",
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://utilitar.io/efimera",
      costSummary:
        "Pending audit — the hosted beta publishes no monetary price. Each account starts with 50 credits once, may use up to 10 executions per UTC day, and shares a ceiling of 100 executions per UTC day; Python errors and timeouts consume a credit, and private deployment is listed as planned, not available.",
      billingUnit: "one credit per dispatched job",
      transparency: "unverified",
    },
    techSpecs: {
      maxRam: "64 MiB of guest RAM per job, shared with the interpreter and runtime",
      maxVcpu: "1 vCPU per job",
      storageLimit: "No persistent disk; each job starts from the read-only guest image",
      networkIsolation:
        "The guest has no network access at all: the script and its output cross a private virtio-vsock connection to the worker, and the project says the beta is experimental rather than a hardened multi-tenant environment.",
      operatingSystems: ["Efimera OS (C++26 unikernel, no Linux guest)"],
    },
    overview:
      "Efimera is a hosted Python execution API from Utilitar.io aimed at agent tools and workflow steps that need to run generated Python outside the calling process. Each POST to /v1/executions carries inline source plus up to 31 string arguments; the worker boots a jailed Firecracker microVM that runs Efimera, a C++26 unikernel with CPython 3.12 linked in, and the guest returns stdout, stderr, an outcome kind and exit code before shutting down. There is no Linux guest, no Python process kept for the next request and no network interface, so a job cannot fetch packages or call external APIs; the bundled standard-library set covers json, csv, math, statistics, decimal, fractions, random, re, string, textwrap, datetime, collections, itertools, functools and array, without pip, NumPy, pandas, requests or sqlite3. A job gets 1 vCPU, 64 MiB of RAM, 2 seconds of script time and 1 MiB of combined output. The hosted service is in public beta with 50 one-time credits, a daily personal limit and a shared daily ceiling, and the project states plainly that it is not a hardened multi-tenant environment and should not receive sensitive data or production workloads; private deployment on your own infrastructure is listed as planned.",
    keyFeatures: [
      "One fresh Firecracker microVM per job, running a C++26 unikernel with CPython 3.12 and no Linux guest",
      "HTTPS JSON API: inline Python plus up to 31 arguments, with stdout, stderr, outcome kind and exit code back",
      "No guest network, no persistent disk and no reused interpreter between jobs",
      "1 vCPU, 64 MiB RAM, 2-second script timeout, 1 MiB combined output",
      "Standard-library modules only; no pip, NumPy, pandas, requests or sqlite3",
      "Public beta with 50 one-time credits and daily limits; private deployment planned",
    ],
    sampleCode: {
      language: "bash",
      filename: "efimera-quickstart.sh",
      code: `printf 'Authorization: Bearer %s\\n' "$EFIMERA_TOKEN" |
curl -sS https://efimera.utilitar.io/v1/executions \\
  -H @- -H 'Content-Type: application/json' \\
  -d '{"code":"print(6 * 7)","args":[]}'`,
    },
    openSource: false,
    featured: false,
    status: "beta",
    alternatives: ["e2b", "piston"],
    builtOn: ["Firecracker"],
    relatedGuideIds: ["firecracker-vs-docker-vs-gvisor", "ai-agent-sandbox-guide"],
    createdAt: "2026-12-29",
    updatedAt: "2026-12-29",
  },
  {
    id: "grov",
    slug: "grov",
    name: "grov",
    description:
      "grov box isolated cloud sandboxes inside a Git, CI and app-hosting platform: per-millisecond billing, $0 while paused, live snapshots, clone fleets of up to 1,000, GPU and macOS-compatible tiers, CLI, HTTP API, five SDKs and MCP.",
    logo: "GV",
    logoBg: "#0B1020",
    logoTextColor: "#A5F3FC",
    website: "https://grov.sh",
    documentation: "https://grov.sh/docs",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Cloud Computer", "Code Execution"],
    runtime: {
      firecracker: null,
      docker: null,
      gvisor: null,
      other: [
        "Isolated cloud sandboxes on ARM64 KVM hosts (c4a-highmem-96-metal, Neoverse V2, virtio-blk NVMe or zram)",
        "The documentation calls grov box an isolated sandbox and does not name the tenant boundary (microVM, container or kernel sandbox)",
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
      gpu: true,
      desktop: null,
      browser: null,
      api: true,
      sdk: true,
      cli: true,
      mcp: true,
      egressControl: null,
      autoSleep: true,
      webhook: null,
    },
    sdkLanguages: ["TypeScript", "Python", "Rust", "Go", "Swift"],
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "memory",
      resumeTime:
        "0.03 ms median warm fork or resume and < 80 ms p50 edge auto-thaw (vendor-claimed benchmarks on production compute)",
      sessionLimit:
        "Clone fleets accept a per-clone TTL; no maximum lifetime is published for a persistent sandbox",
    },
    pricing: {
      model: ["Subscription", "Pay as you go", "Enterprise"],
      freeTier: false,
      pricingUrl: "https://grov.sh/pricing",
      verifiedAt: "2026-12-29",
      costSummary:
        "The grov seat plan is $19.99 per seat per month ($203.88 per year billed annually) with 10,000 pooled credits per seat; grov Cyber is $4,999 per month and Enterprise is custom. grov box bills per active millisecond and $0.00 while paused: burst 0.25 vCPU / 256 MiB $0.00018/min, nano 1 vCPU / 1 GiB $0.00060/min, small 2 vCPU / 4 GiB $0.00186/min, up to 32 vCPU / 128 GiB at $0.03100/min on ARM64. macOS-compatible tiers run $0.02 to $0.2133/min list with a 50% annual beta lock, GPUs are L4 $0.010/min, L40S $0.075/min and H100 $0.100/min, and storage overage is $0.08/GB-month for packages, $0.05/GB-month for CI cache and $0.20/GB-month archived.",
      billingUnit: "per active millisecond; $0.00 while paused",
      transparency: "official_verified",
    },
    techSpecs: {
      maxRam: "128 GiB on Linux tiers and 512 GiB on macOS-compatible tiers",
      maxVcpu: "32 vCPUs on Linux tiers and 64 vCPUs on macOS-compatible tiers",
      storageLimit:
        "32 to 256 GiB of NVMe per macOS-compatible box depending on tier; each box gets a sparse XFS overlay on a virtio-blk volume",
      networkIsolation:
        "Sandboxes run on KVM hosts and can be pinned to eu-only, us, apac or latam residency, with cross-residency clones refused; the docs describe per-cluster overlay networks for exo clusters but do not name the tenant isolation boundary.",
      operatingSystems: ["Linux (arm64, x64)", "macOS-compatible"],
    },
    overview:
      "grov is a Public Beta platform from Keeta, Inc., opened on 2026-12-21, that combines Git hosting, CI, code review, app hosting and isolated cloud sandboxes. The sandbox part is grov box: a CLI, an HTTP API under /grov/v1/boxes and API-key or workspace-token authentication create Linux or macOS-compatible machines that bill strictly per active millisecond and pause to $0.00. A paused box keeps its memory, auto-thaws in under 80 ms at p50 and can be snapshotted and fanned out into 1,000 clones for sharding and evals; a fork or resume is reported at a 0.03 ms median. Linux tiers run from 0.25 vCPU / 256 MiB to 32 vCPU / 128 GiB, macOS-compatible tiers reach 64 vCPU / 512 GiB, and NVIDIA L4, L40S and H100 GPUs are sold per minute. grovKit client libraries exist for TypeScript, Python, Rust, Go and Swift, an MCP endpoint is available, and agents can be connected from a desktop app or CLI. The same account also covers CI runners and hosted agents, which draw on the same credit pool. The limits worth knowing are that the platform is a beta, the docs are candid about benchmarks being vendor-run, and the isolation technology behind a box is not named, so a buyer who needs a hardware-verified boundary should ask before trusting it with hostile code.",
    keyFeatures: [
      "grov box sandboxes billed per active millisecond with $0.00 while paused",
      "Live snapshots and clone fleets of 1 to 1,000 isolated copies for sharding and evals",
      "Linux tiers from 0.25 vCPU / 256 MiB to 32 vCPU / 128 GiB and macOS-compatible tiers up to 64 vCPU / 512 GiB",
      "NVIDIA L4, L40S and H100 GPU tiers and 1:1 MLX / exo cluster support",
      "CLI, HTTP API, TypeScript, Python, Rust, Go and Swift SDKs, and an MCP endpoint",
      "eu-only, us, apac and latam residency with cross-residency clone rejection",
    ],
    sampleCode: {
      language: "bash",
      filename: "grov-box-quickstart.sh",
      code: `grov box start
grov box exec python -c "print(6 * 7)"
grov box snapshot box_01j9k2m3 --label warm-deps
grov box clone snap_01j9abc --count 250 --tier burst -- pytest -q`,
    },
    openSource: false,
    featured: false,
    status: "beta",
    alternatives: ["daytona", "e2b", "modal"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "idle-bill-guide"],
    createdAt: "2026-12-29",
    updatedAt: "2026-12-29",
  },
  {
    id: "gpyou",
    slug: "gpyou",
    name: "GPYou",
    description:
      "Agent computers from Scheduled B.V.: an Ubuntu X11 desktop with Chromium, Playwright, Python, Node and Git, driven over Streamable HTTP MCP with live view, take-control, pause and a 1280x720 screen, billed by the second.",
    logo: "GP",
    logoBg: "#1E1B4B",
    logoTextColor: "#C7D2FE",
    website: "https://gpyou.ai",
    documentation: "https://gpyou.ai/docs",
    productType: "commercial_saas",
    categories: ["Cloud Computer", "AI Agent Sandbox", "Cloud Desktop"],
    runtime: {
      firecracker: null,
      docker: null,
      gvisor: null,
      other: [
        "Ubuntu Linux desktop with X11 at 1280x720 and outbound network access",
        "Isolation technology behind a computer is not documented",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: null,
      fork: null,
      gpu: false,
      desktop: true,
      browser: true,
      api: null,
      sdk: true,
      cli: true,
      mcp: true,
      egressControl: null,
      autoSleep: true,
      webhook: null,
    },
    sdkLanguages: ["Python"],
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      sessionLimit:
        "Auto-pause after 24 hours of continuous use or when the sandbox key reaches its shared monthly spending limit",
    },
    pricing: {
      model: ["Pay as you go"],
      freeTier: false,
      pricingUrl: "https://gpyou.ai/computers",
      verifiedAt: "2026-12-29",
      costSummary:
        "A 2 vCPU / 4 GiB agent computer costs $0.008 per hour, metered by the second, with other sizes billed at $0.04 per vCPU-hour plus $0.01 per GiB-hour. Paused computers cost $0/hour and keep files outside /tmp for seven days by default; starting a paid computer reserves up to one hour of credit. Each top-up of $25 or more before VAT adds 100 free hours, usable on one eligible computer at a time. The service is in public beta with no published SLA.",
      billingUnit: "per second while running; $0/hour while paused",
      transparency: "official_verified",
    },
    techSpecs: {
      maxRam: "512 to 4,096 MiB of RAM",
      maxVcpu: "1, 2 or 4 vCPUs",
      storageLimit:
        "Files outside /tmp are kept for seven days after a pause by default; no separate disk size is published",
      networkIsolation:
        "Computers have outbound network access; the documentation reviewed does not describe the underlying isolation boundary; Scheduled B.V. warns that agent computers may run outside the EU.",
      operatingSystems: ["Ubuntu Linux (X11, 1280x720)"],
    },
    overview:
      "GPYou is an infrastructure provider for AI agents from Scheduled B.V. in Utrecht, and its agent computers are the sandbox-shaped product: a 1280x720 Ubuntu Linux desktop with X11, Chromium with Playwright, Python 3, Node and Git, reachable over a Streamable HTTP MCP endpoint at https://app.gpyou.ai/mcp with a gpy_sb_ sandbox key. The agent gets screenshot, mouse, keyboard, browser and terminal tools, while a human can open Live view, take control of the same screen and press Esc to hand it back. Computers come in 1, 2 or 4 vCPU sizes with 512 to 4,096 MiB of RAM, pause to $0 per hour, keep files outside /tmp for seven days, and auto-pause after 24 hours or when the key's shared monthly limit is reached. A Python SDK and CLI (gpyou sandbox create) sit alongside the MCP surface, and the same prepaid balance covers GPYou's separate GPU, inbox and model-gateway products. The service labels itself public beta with no SLA, does not document how a computer is isolated, and notes that computers may run outside the EU, so teams with data-residency or hostile-code requirements should verify both directly.",
    keyFeatures: [
      "Ubuntu X11 desktop at 1280x720 with Chromium, Playwright, Python 3, Node and Git",
      "Streamable HTTP MCP endpoint with screenshot, mouse, keyboard, browser and terminal tools",
      "Live view and take-control handoff of the same screen",
      "Pause at $0/hour, seven-day file retention, auto-pause after 24 hours or at the spending limit",
      "1 to 4 vCPUs and 512 to 4,096 MiB of RAM, billed per second",
      "Python SDK and CLI; prepaid balance shared with GPYou's GPU and model-gateway products",
    ],
    sampleCode: {
      language: "bash",
      filename: "gpyou-quickstart.sh",
      code: `uv tool install gpyou
gpyou signup
gpyou sandbox create --cpus 2 --memory 4096`,
    },
    openSource: false,
    featured: false,
    status: "beta",
    alternatives: ["e2b", "daytona"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "egress-and-credential-isolation"],
    createdAt: "2026-12-29",
    updatedAt: "2026-12-29",
  },
  {
    id: "clotainer",
    slug: "clotainer",
    name: "clotainer",
    description:
      "macOS app that runs VS Code, the terminal and coding agents in a separate sandbox per Git project and worktree, choosing between macOS sandbox-exec, an Apple container microVM, a Tart macOS VM or no sandbox.",
    logo: "CL",
    logoBg: "#1F2937",
    logoTextColor: "#A7F3D0",
    website: "https://grails.de/clotainer/",
    documentation: "https://grails.de/clotainer/sandbox/",
    github: "https://github.com/cgrail/clotainer",
    githubStars: 2,
    productType: "source_available",
    categories: ["AI Agent Sandbox", "Self-hosted"],
    runtime: {
      firecracker: null,
      docker: null,
      gvisor: null,
      other: [
        "Mac Sandbox mode uses the macOS sandbox (sandbox-exec) with a per-project home folder",
        "Container mode uses Apple's container tool, a Linux microVM with an optional read-only root and no Linux capabilities for the dev user",
        "VM mode runs a Tart-backed macOS 26 or 27 guest with a host-only network when network access is limited",
      ],
    },
    deployment: {
      cloud: false,
      selfHosted: true,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: null,
      fork: null,
      gpu: null,
      desktop: null,
      browser: null,
      api: null,
      sdk: null,
      cli: null,
      mcp: null,
      egressControl: true,
      autoSleep: null,
      webhook: null,
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://grails.de/clotainer/",
      costSummary:
        "Pending audit — the app is distributed as a free .dmg download for Apple silicon macOS 26 or later, and the site publishes no price, paid tier or license terms.",
      billingUnit: "free local macOS app (Pending audit)",
      transparency: "unverified",
    },
    techSpecs: {
      networkIsolation:
        "The container sees only its project folder and, with Network Access set to Limited, reaches only hosts listed in allowed-hosts.txt, the project's network settings and github.com when the GitHub CLI is signed in; the default Mac Sandbox has no firewall and reaches all hosts.",
      operatingSystems: ["macOS 26 or later (Apple silicon only)"],
    },
    overview:
      "clotainer is a macOS application that gives each Git project and each worktree its own sandbox containing VS Code, a terminal and coding agents such as Claude Code. The sandbox card for a folder chooses between four boundaries: Mac Sandbox, the default, which runs programs under the macOS sandbox (sandbox-exec) with a separate home folder, read-only access to installed tools and no access to personal files, other projects or the Keychain; Container, which uses Apple's free container tool to run a Linux microVM where the editor and agent run as an unprivileged user without Linux capabilities, see only the project folder and can be limited to an allowlist of hosts; macOS VM, a Tart-backed macOS 26 or 27 guest used for Xcode-style builds; and Mac, the unsandboxed option. Containers get Debian 12 or 13, Ubuntu 24.04 or 26.04, with Node, pnpm, Python, Java, Maven, Gradle and Make installed at chosen versions, and Claude Code is preinstalled. GitHub access is either the existing gh sign-in or a per-worktree deploy key that can fetch and push only its own repository. Limitations: it is a new project (created 2026-12-28, v0.14.0), it runs only on Apple silicon with macOS 26 or later, the public repository has no license file so the source is not open source, and containers and Mac Sandboxes share the Claude Code sign-in.",
    keyFeatures: [
      "One sandbox and one VS Code window per Git project and worktree",
      "Mac Sandbox mode under sandbox-exec that hides personal files, other projects and the Keychain",
      "Container mode on Apple's container tool, with an optional read-only root, no capabilities and an optional host allowlist",
      "macOS VM mode backed by Tart for builds that need Xcode",
      "Per-worktree GitHub deploy key that can reach only its own repository",
      "Claude Code preinstalled in containers, sharing one sign-in across sandboxes",
    ],
    openSource: false,
    featured: false,
    status: "beta",
    alternatives: ["ai-vault", "straddle"],
    builtOn: ["Apple container", "Tart"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "sandbox-escapes-guide"],
    createdAt: "2026-12-29",
    updatedAt: "2026-12-29",
  },
  {
    id: "cyan",
    slug: "cyan",
    name: "Cyan",
    description:
      "Hosted disposable microVMs for coding agents, driven by a single CLI or an MCP server: copy a project to an ARM Linux VM, run one command or keep the VM for several, watch it live and delete it, billed from prepaid credit at 1 cent a minute.",
    logo: "CY",
    logoBg: "#083344",
    logoTextColor: "#67E8F9",
    website: "https://runcyan.com",
    documentation: "https://docs.runcyan.com",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "MicroVM", "Code Sandbox"],
    runtime: {
      firecracker: null,
      docker: null,
      gvisor: null,
      other: [
        "ARM (aarch64) Linux microVM with its own kernel per VM; the vendor does not name the hypervisor",
        "Runs on AWS, according to the vendor's privacy policy",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: null,
      fork: null,
      gpu: null,
      desktop: null,
      browser: null,
      api: null,
      sdk: null,
      cli: true,
      mcp: true,
      egressControl: false,
      autoSleep: null,
      webhook: null,
    },
    lifecycle: {
      idleBilling: "wall_clock",
      pauseRetains: "none",
      sessionLimit:
        "30 minutes by default, settable from 1 to 480 minutes; a VM is deleted at its limit and paid until deleted",
    },
    pricing: {
      model: ["Pay as you go"],
      freeTier: false,
      pricingUrl: "https://runcyan.com/pricing",
      verifiedAt: "2026-12-30",
      costSummary:
        "A VM costs 1 cent a minute, or $0.60 an hour, paid from prepaid credit with no subscription. The first minute is charged in full and later usage by the second; a VM is billed until it is deleted, whether or not it is busy. Starting one reserves credit for its whole time limit ($0.30 for the default 30 minutes) and the unused part returns on deletion. A VM that fails to start costs nothing. Limits: 2 VMs at a time, $10 per 24 hours by default (adjustable to $1,000), credit top-ups from $5 to $15,000, and projects up to 100 MB compressed.",
      billingUnit: "per second after the first minute; $0.30 reserved per default 30-minute VM",
      transparency: "official_verified",
    },
    techSpecs: {
      maxRam: "2 GB at start, growing to 8 GB when busy",
      maxVcpu: "1 core at start, up to 4 cores when busy",
      storageLimit: "32 GB disk per VM",
      networkIsolation:
        "Each VM has its own Linux kernel and cannot see the host's files, processes or network; nothing on the internet can reach servers on the VM, but the VM can connect to any address, so code on it can send the project elsewhere. The vendor does not document the hypervisor or a multi-tenant isolation audit.",
      operatingSystems: ["Linux on ARM (aarch64); commands run as root in /project"],
    },
    overview:
      "Cyan is a hosted sandbox from Conduit Zero Technologies Inc. that gives a coding agent disposable cloud computers to run code on. There is no SDK; the CLI is the primary interface: cyan run copies the current folder to a fresh VM, runs a command there, streams its output, returns the command's exit code and deletes the VM; cyan new keeps a VM and prints its ID so later cyan exec calls reuse installed packages and files, cyan watch opens a browser page showing commands and output live, and cyan rm deletes the VM. An MCP server at https://mcp.runcyan.com exposes the same operations — run, create_vm, exec, write_files, create_upload_link, list_vms and delete_vm — for agents without a terminal, capped at 3 minutes per command and 30,000 bytes of output. Every VM is a Linux microVM on ARM with its own kernel, 2 GB of RAM growing to 8 GB, 1 to 4 cores and a 32 GB disk, running as root in /project with Rust, Node.js 18, Python 3.9, GCC, Make, Git, curl and tar installed and dnf available for more. Uploads skip .gitignore matches, the .git folder and names starting with .env, a project can be 100 MB compressed and the CLI refuses to run in the home folder. Billing runs from prepaid credit at 1 cent a minute with 2 concurrent VMs and a $10 daily default cap. The vendor states what is and is not isolated: the VM is separate from your computer and other VMs, but the agent itself, secrets in unignored files and the sent project are not protected, and there is no documented egress allowlist.",
    keyFeatures: [
      "One CLI command runs a command on a fresh ARM Linux microVM and deletes it, returning the command's exit code",
      "Keep a VM with cyan new and reuse it through cyan exec, or watch it live in the browser with cyan watch",
      "MCP server at https://mcp.runcyan.com with run, create_vm, exec, write_files, create_upload_link, list_vms and delete_vm",
      "Preinstalled Rust, Node.js 18, Python 3.9, GCC, Make, Git, curl and tar; dnf for anything else",
      "2 GB RAM growing to 8 GB, 1 to 4 cores and a 32 GB disk per VM",
      "Uploads skip .gitignore matches, .git and .env* names; 100 MB compressed project limit",
      "Prepaid credit at 1 cent a minute, 2 concurrent VMs and a $10 daily default spending cap",
      "Vendor publishes what is and is not isolated: the agent stays on your machine, while secrets in uploaded files are sent to the VM",
    ],
    sampleCode: {
      language: "bash",
      filename: "cyan-quickstart.sh",
      code: `curl -fsSL https://runcyan.com/install.sh | sh
cyan login
cyan credit add 5
id=$(cyan new)
cyan exec "$id" npm install
cyan exec "$id" npm test
cyan rm "$id"`,
    },
    openSource: false,
    featured: false,
    status: "active",
    alternatives: ["e2b", "daytona", "modal"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "egress-and-credential-isolation"],
    createdAt: "2026-12-30",
    updatedAt: "2026-12-30",
  },
];
