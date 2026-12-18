import type { Sandbox } from "../types/sandbox";

/**
 * Catalog entries verified from issue #99 (2026-12-18).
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
];
