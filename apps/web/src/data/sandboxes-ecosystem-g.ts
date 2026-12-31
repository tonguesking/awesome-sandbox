import type { Sandbox } from "../types/sandbox";

/**
 * Catalog entries verified from issue #142 (2026-12-31), the January 1, 2027
 * discovery pass.
 *
 * Kept in a separate module so the catalog files stay under Biome's 1 MiB lint
 * limit; spread into ECOSYSTEM_SANDBOXES from sandboxes-ecosystem.ts like the
 * other parts.
 *
 * Every populated field comes from a first-party source: the vendor's site or
 * documentation, or the project's own repository. Discovery posts on X and
 * Hacker News were used only to find candidates and are not evidence for any
 * field. Claims that the first-party pages do not make (Gaara's hypervisor and
 * regions, Clusterbase's microVM monitor, hsh's license, the isolation of
 * either hosted product's guests beyond what each page states) are left out.
 * The pull request for issue #142 records the evidence for each field and the
 * reason Spawnix is deferred.
 */
export const ECOSYSTEM_SANDBOXES_G: Sandbox[] = [
  {
    id: "gaara",
    slug: "gaara",
    name: "Gaara",
    description:
      "Hosted Linux virtual machines for AI agents, each with its own kernel, that pause after five idle minutes with memory and programs intact and are billed per second from a monthly plan balance or prepaid credit.",
    logo: "GA",
    logoBg: "#111827",
    logoTextColor: "#F9FAFB",
    website: "https://gaara.sh",
    documentation: "https://docs.gaara.sh",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Code Sandbox", "Cloud Computer"],
    runtime: {
      firecracker: null,
      docker: false,
      gvisor: null,
      other: [
        "Every sandbox is a full virtual machine with its own Linux kernel, memory and disk; the vendor names neither the hypervisor nor a microVM monitor",
        "The image is Ubuntu 24.04 with Python 3.12, Node.js 26, git, gcc, make, curl and jq, plus Chromium, Firefox and a desktop; the docs state there is no Docker inside a VM",
        "Commands run as an unprivileged user that owns /workspace and has passwordless sudo, or as root with `gaara exec --root`",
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
      desktop: true,
      mobile: false,
      browser: true,
      egressControl: true,
      autoSleep: true,
      api: true,
      sdk: true,
      cli: true,
      mcp: true,
      webhook: true,
    },
    lifecycle: {
      idleBilling: "usage_metered",
      pauseRetains: "memory",
      resumeTime:
        "A paused VM keeps its memory, files and running programs and wakes on the next command; a VM saved to disk after four paused hours takes a few seconds to wake",
      sessionLimit:
        "Standby pauses a VM after 5 idle minutes, settable up to the plan's longest auto-pause (30 minutes on Starter, 60 on the others); a continuous run is paused at the plan's longest run (24 hours on Starter, 72 hours on Pro, 7 days on Scale, 30 days on Enterprise). A dashboard sandbox is deleted 5 minutes after creation unless another time is chosen, up to 30 days; one made with the command or API stops after 1 hour and is deleted after 7 days",
    },
    sdkLanguages: ["Python", "TypeScript"],
    pricing: {
      model: ["Subscription", "Pay as you go"],
      freeTier: false,
      pricingUrl: "https://docs.gaara.sh/plans",
      verifiedAt: "2026-12-31",
      costSummary:
        "A running hour costs $0.009 for Small (2 vCPU, 4 GB, 25 GB disk), $0.018 for Medium (4 vCPU, 8 GB, 50 GB) and $0.036 for Large (8 vCPU, 16 GB, 100 GB) when drawn from a plan balance, or $0.011 / $0.022 / $0.044 from credit. Time is counted per second and not rounded up, with no minimum charge and no fee to start, pause or wake. Plans are monthly and their balance is spent only while a VM runs: Starter $20 ($20 balance, 200 GB of paused storage and snapshots, Small and Medium, 20 snapshots), Pro $100 ($105 balance, 1 TB, Large allowed, 75 snapshots), Scale $500 ($550 balance, 5 TB, 300 snapshots) and Enterprise $2,000 ($2,300 balance, 20 TB, 1,200 snapshots); when the balance is gone, prepaid credit pays at the higher rate and unused credit does not expire. Paused and stopped VMs are not charged the hourly price, and from 2027-01-30 storage above the plan's free amount costs $0.05 per GB a month. Traffic is free in both directions. A GPU sandbox, one NVIDIA H100 with 16 vCPU, 64 GB and 200 GB of disk, costs $3.50 per running hour from credit only and never uses plan balance.",
      billingUnit: "per second while running, plus storage for kept state above the plan allowance",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "8 vCPUs (Large)",
      maxRam: "16 GB",
      storageLimit:
        "25 GB of disk on Small, 50 GB on Medium and 100 GB on Large; paused storage and snapshots share a free allowance of 200 GB to 20 TB depending on the plan, with $0.05 per GB a month above it from 2027-01-30",
      bootTime: "Not published",
      networkIsolation:
        "Each VM runs its own kernel with separate memory and a separate disk copy, and it cannot start a second VM inside. New VMs have internet access by default, where only replies to connections the VM opens can return; connections to private and special addresses, the VM server and other VMs are blocked, there is no IPv6, and outgoing mail on ports 25, 465, 587 and 2525 is blocked. A VM can instead be created with no internet. Per environment, network rules choose what a sandbox can reach (anywhere, only the listed hosts and addresses, or only Gaara) and who can connect to it (anyone, only listed addresses, or only Gaara); a VM can hold 4,096 open connections and open 200 a second.",
      operatingSystems: ["Ubuntu 24.04 LTS"],
    },
    overview:
      "Gaara sells one product in three sizes: a whole Linux virtual machine that belongs to one agent, created from the dashboard, the `gaara` command or the HTTP API and reached through Python and TypeScript client packages. The design puts the pause at the centre. In the default Standby mode a VM pauses after five idle minutes, keeps its memory, running programs and files, stops the hourly charge, and the next command wakes it; paused VMs are held in memory for up to four hours and then saved to disk, and waking from disk takes a few seconds. Snapshots save a VM to reuse later, and a direct copy, or a snapshot used with the copy-running-programs option, forks the state. Control surface beyond the CLI includes per-port preview links on gaara.run that are private to the workspace or public to anyone with the address, port forwarding to the local machine, a browser desktop with Chromium and Firefox, a remote MCP server, webhooks signed with a secret, OpenTelemetry export, audit logs, workspaces, environments and scoped API keys. Billing is per second while a VM runs, drawn from a monthly plan balance at a lower rate and then from prepaid credit, and CI jobs have their own published prices. The limits matter as much as the feature list: the vendor publishes no hypervisor, microVM runtime, region or data-centre location, no compliance attestation, no self-hosted or bring-your-own-cloud option, and no Docker inside a VM, so agents that need containers must install something else; each VM also lives on a single server with no second copy, which the docs state as a reason to keep results outside the VM. A GPU sandbox is a fixed H100 size that never pauses, cannot be snapshotted and has no desktop. The catalog therefore records only what the docs state and leaves the hypervisor and region fields unclaimed.",
    keyFeatures: [
      "Full Linux VM per agent with its own kernel, memory and disk rather than a shared container",
      "Pauses after five idle minutes with memory and programs kept, and no hourly charge while paused or stopped",
      "Snapshots plus direct copies that can include running programs",
      "Per-second billing from a monthly plan balance first, then prepaid credit",
      "Environment network rules that set what sandboxes may reach and who may connect to them",
      "Private and public preview links on gaara.run, plus port forwarding over the CLI",
      "`gaara` CLI, HTTP API, Python and TypeScript clients, and a remote MCP server",
      "Desktop with Chromium and Firefox, webhooks, OpenTelemetry export and audit logs",
    ],
    sampleCode: {
      language: "python",
      filename: "gaara_first.py",
      code: `# pip install gaara-sh
# export GAARA_API_KEY=<your workspace API key>
from gaara_sh import Gaara, GaaraError

client = Gaara()
try:
    box = client.create("first")
    try:
        box.files.write("note.txt", "hello from Gaara\\n")
        result = box.run("cat note.txt")
        print(result["stdout"], end="")
        print("Exit code", result["exit_code"])
    finally:
        box.delete()
except GaaraError as error:
    print(error.code, error.message)`,
    },
    openSource: false,
    featured: false,
    status: "active",
    alternatives: ["e2b", "daytona", "instabox", "agent37"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "idle-bill-guide", "desktop-environments-guide"],
    createdAt: "2026-12-31",
    updatedAt: "2026-12-31",
  },
  {
    id: "clusterbase",
    slug: "clusterbase",
    name: "Clusterbase",
    description:
      "Hosted sandboxes on the Clusterbase platform, launched from templates by a CLI, HTTP API or TypeScript SDK with a fixed lifetime, a pause that keeps the disk and suspends processes, a graphical desktop template and per-second billing at published hourly rates.",
    logo: "CB",
    logoBg: "#0F172A",
    logoTextColor: "#93C5FD",
    website: "https://clusterbase.ai",
    documentation: "https://clusterbase.ai/docs/platform/sandboxes",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "MicroVM", "Code Execution"],
    runtime: {
      firecracker: null,
      docker: null,
      gvisor: false,
      other: [
        "The product page calls a Sandbox a microVM with its own kernel where untrusted code runs and stays inside it; the platform docs say only 'isolated VM' and name neither the hypervisor nor the microVM monitor",
        "Built-in templates are `development`, `coding-agents` (Cluster Build, Codex and Claude Code preinstalled) and `desktop` (a graphical Linux desktop with a browser); a custom template is a base plus packages, a setup step and declared ports",
        "The platform around it sells serverless functions, long-running Compute services, managed Postgres and managed agents, all behind one `ccp` CLI, HTTP API and console",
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
      desktop: true,
      mobile: false,
      browser: true,
      egressControl: null,
      autoSleep: true,
      api: true,
      sdk: true,
      cli: true,
      mcp: null,
      webhook: null,
    },
    lifecycle: {
      idleBilling: "usage_metered",
      pauseRetains: "memory",
      resumeTime:
        "Not published; a paused Sandbox wakes without running a command or on its next command, and resuming starts a new runtime session",
      sessionLimit:
        "Each Sandbox has a lifetime fixed at creation, set with ttl_seconds from 60 to 86,400 or 0 for no expiry through the API and with --ttl (15 minutes by default) on the CLI; built-in templates pause after 15 minutes without activity, and pausing or idling never extends the lifetime",
    },
    sdkLanguages: ["TypeScript"],
    pricing: {
      model: ["Pay as you go"],
      freeTier: null,
      pricingUrl: "https://clusterbase.ai/pricing",
      verifiedAt: "2026-12-31",
      costSummary:
        "Sandbox runtime is billed by the second, rounded up to a whole second, at published hourly rates: Micro (1 shared vCPU, 256 MiB) $0.03, Starter (1 shared vCPU, 512 MiB) $0.03, Standard (2 vCPU, 1 GiB) $0.06, Pro (4 vCPU, 2 GiB) $0.11 and Ultra (4 vCPU, 4 GiB) $0.21 an hour; the development VM and desktop run at the Ultra rate of $0.21 an hour for 4 vCPU and 4 GiB by default. A paused Sandbox stops runtime billing and pays $0.47 per GiB per 30 days for its root disk until it wakes, expires or is deleted; a verified offload replaces that with snapshot storage at $0.085 per GB per 30 days. Public HTTP responses are free up to a monthly allowance of 10 GiB to 1 TiB by plan and cost $0.02 per GiB above it, and inbound traffic is free. Usage draws from the workspace's plan credit first and then from prepaid extra credit, which is bought from $10 or refilled automatically from $0.50. The Free, Pro and Max subscription tiers on the same page describe the Cluster app, not a sandbox allowance, and the sandbox limits are not tied to them in the docs.",
      billingUnit: "per second (rounded up) while running, plus root-disk storage while paused",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "4 vCPUs (Ultra, and the default development VM and desktop)",
      maxRam: "4 GiB",
      storageLimit:
        "Root disk size is chosen at creation with --root-disk-gib or root_disk_gib within what the template supports; a paused disk costs $0.47 per GiB per 30 days",
      bootTime:
        "Not published; a create answers 201 when the Sandbox is running or 202 when it was accepted and is still starting",
      networkIsolation:
        "Declared HTTP and WebSocket services are always private: they are reachable only through a scoped bearer token that expires in 1 second to 1 hour and never outlasts the Sandbox, and undeclared ports are not reachable from outside. The development and desktop templates also publish a public preview service on port 8000 that anyone with the link can open, and ports a template declares itself stay private. Sandbox egress is not described with an allowlist in the platform docs.",
    },
    overview:
      "Clusterbase is the platform brand of Clusterbase Inc., and its sandboxes are one product among serverless functions, long-running Compute services, managed Postgres, object storage and managed agents, so the sandbox should be read as the isolated-execution tier of a wider cloud rather than as a specialist agent-sandbox vendor. A Sandbox is created from a built-in template (`development`, `coding-agents` or `desktop`) or from a custom template that pins a base image, packages, a setup step and ports, through the `ccp` command line, the HTTP API at api.clusterbase.dev or the TypeScript SDK. Every Sandbox has an absolute lifetime set at creation and is deleted with its contents when that lifetime ends; the built-in templates pause after 15 minutes without activity, keep their files and suspend their processes, and resume on the next command or on an explicit wake, while the runtime bill stops during the pause and root-disk storage is charged instead. Access to a declared service is deliberately narrow: a short-lived scoped token rather than a public port, with the public preview on port 8000 as the documented exception for the `development` and `desktop` templates. The `desktop` template adds a graphical Linux desktop with a browser, viewable in the browser through a local link, and `coding-agents` ships Cluster Build, Codex and Claude Code preinstalled. The honest limits: the marketing page calls a Sandbox a microVM with its own kernel, but the platform documentation says only 'isolated VM' and never names the hypervisor, so the catalog records the claim without naming a runtime; no snapshot, fork or clone API appears in the sandbox docs; egress filtering is not documented; and the pricing page mixes the Cluster app's Free/Pro/Max subscriptions with the per-second platform rates, so the entry lists the compute and storage rates and does not treat the app plans as sandbox allowances.",
    keyFeatures: [
      "On-demand Sandboxes from `development`, `coding-agents` and `desktop` templates, or a custom template with packages, setup and ports",
      "Fixed lifetime per Sandbox with automatic deletion, plus an idle pause after 15 minutes on the built-in templates",
      "Pause keeps files and suspends processes, with the runtime bill replaced by root-disk storage",
      "Private scoped-token access to declared HTTP and WebSocket services; public preview on port 8000 for the development and desktop templates",
      "`ccp` CLI, HTTP API at api.clusterbase.dev, TypeScript SDK and a Herdr plugin",
      "Per-second billing at published hourly rates from $0.03 (Micro) to $0.21 (Ultra)",
      "Graphical desktop template driven from the browser, with browser control over the DevTools protocol",
    ],
    sampleCode: {
      language: "bash",
      filename: "clusterbase_sandbox.sh",
      code: `# Launch the coding-agents template for one hour through the Sandboxes API.
# Get a token with: ccp auth print-access-token
curl -X POST https://api.clusterbase.dev/api/v1/sandboxes \\
  -H "Authorization: Bearer $CLUSTERBASE_ACCESS_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"template_id":"coding-agents","ttl_seconds":3600}'

# Or from the command line:
ccp sandbox create --template coding-agents --ttl 1h`,
    },
    openSource: false,
    featured: false,
    status: "active",
    alternatives: ["e2b", "daytona", "railway-sandboxes"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "idle-bill-guide"],
    createdAt: "2026-12-31",
    updatedAt: "2026-12-31",
  },
  {
    id: "hsh",
    slug: "hsh",
    name: "hsh",
    description:
      "Local developer sandbox for coding agents: an OCI image runs in rootless Linux containers with gVisor isolation, outgoing HTTPS passes through a proxy that injects secrets bound to a host, and sessions can be detached and resumed.",
    logo: "HSH",
    logoBg: "#1E1B4B",
    logoTextColor: "#C7D2FE",
    website: "https://hshrun.org",
    documentation: "https://github.com/infinitelogic-pbc/hsh#readme",
    github: "https://github.com/infinitelogic-pbc/hsh",
    githubStars: 3,
    productType: "source_available",
    categories: ["AI Agent Sandbox", "Self-hosted", "Code Execution"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: true,
      other: [
        "Sessions start from an OCI image unpacked by Podman into a rootless Linux container, isolated with gVisor; the site says VM-like isolation with gVisor rather than a virtual machine",
        "The project site says it is Linux only today, with native macOS and Windows builds planned",
        "An hsh proxy terminates outgoing HTTPS, applies dynamic egress rules and injects secrets bound to a host, so the agent's environment never holds the value",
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
      browser: null,
      egressControl: true,
      autoSleep: false,
      api: false,
      sdk: false,
      cli: true,
      mcp: null,
      webhook: false,
    },
    lifecycle: {
      sessionLimit:
        "Not published; a session can be detached and later resumed with `hsh resume`, and the docs describe running, detached and exited states",
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      costSummary:
        "Free to download and run locally. The source is public on GitHub, but the repository carries no license file, so no reuse rights are granted. There is no hosted service or vendor rate card: the cost is your own Linux machine with Podman and gVisor.",
      billingUnit: "self-hosted (no license published)",
      pricingUrl: "https://github.com/infinitelogic-pbc/hsh",
      transparency: "official_verified",
      verifiedAt: "2026-12-31",
    },
    techSpecs: {
      networkIsolation:
        "The container is attached to a virtual network whose only exit is the hsh proxy, which enforces dynamic egress rules and can add a secret to HTTPS requests bound to a named host and header, so the credential stays out of the container. The project describes the goal as protecting against moderate dangers such as credential exfiltration and local filesystem damage, not as a boundary for adversarial code.",
    },
    overview:
      "hsh is a single Go binary for the developer's own machine that wraps an agent harness in a sandbox. `hsh run` downloads an OCI image such as its Pi image, unpacks it into a rootless Podman container filesystem, builds a virtual network whose only exit is the hsh egress proxy, and launches the agent in a terminal it monitors; sessions appear in `hsh ls` as running, detached or exited and can be resumed. The security model has two moving parts. gVisor gives the container a Linux-compatible kernel boundary instead of sharing the host kernel, which the project calls VM-like rather than a VM. The proxy handles credentials: a secret is stored once and bound to a host and a header, and the HTTPS request is modified in flight so the agent can call the API without ever seeing the key. The site is explicit about maturity: hsh is an early prototype, Linux only, with an approval and review workflow, a rules-engine API and trace capture listed as future work, and the project carries no license file, so the source is readable but not reusable under an OSI license. The catalog therefore records it as source-available rather than open source, with free self-hosted pricing and no claim about hosted service, SDK, API or desktop. It fits a developer who wants a local, disposable container for Claude Code, Codex or another harness with egress control and secret injection, and who is willing to run a prototype.",
    keyFeatures: [
      "One Go binary that runs an agent from an OCI image in a rootless container",
      "gVisor isolation instead of a shared host kernel",
      "Outgoing HTTPS passes through a proxy that injects secrets bound to a host and header",
      "Dynamic egress rules plus a permission review and approval workflow",
      "Detachable sessions that can be listed and resumed",
      "Linux only; macOS and Windows builds planned",
    ],
    openSource: false,
    featured: false,
    status: "beta",
    alternatives: ["agentopo", "clotainer", "ai-jail"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "egress-and-credential-isolation"],
    createdAt: "2026-12-31",
    updatedAt: "2026-12-31",
  },
  {
    id: "firecracker-macos",
    slug: "firecracker-macos",
    name: "Firecracker for macOS",
    description:
      "Firecracker 1.19.0 adapted to run as native processes on Apple silicon through Hypervisor.framework, with the same API, devices, snapshot code and an in-process network, for local development rather than multi-tenant isolation.",
    logo: "FM",
    logoBg: "#0B1220",
    logoTextColor: "#F97316",
    website: "https://github.com/exoharness/firecracker-macos",
    documentation: "https://github.com/exoharness/firecracker-macos#readme",
    github: "https://github.com/exoharness/firecracker-macos",
    githubStars: 8,
    productType: "microvm_hypervisor",
    categories: ["MicroVM", "Self-hosted"],
    runtime: {
      firecracker: true,
      docker: false,
      gvisor: false,
      other: [
        "Firecracker 1.19.0 with its KVM crate replaced by one that makes the same requests to Apple's Hypervisor.framework, so each VM is one `firecracker` process on macOS",
        "Firecracker's API, virtio devices and snapshot code are kept; a small network stack inside the process replaces TAP devices and nftables",
        "Built for Exo and supporting the parts of Firecracker Exo uses; the vendor's README says to run it for local development only",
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
      fork: null,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: null,
      egressControl: true,
      autoSleep: false,
      api: true,
      sdk: false,
      cli: null,
      mcp: null,
      webhook: false,
    },
    pricing: {
      model: ["Open Source (Apache-2.0)"],
      freeTier: true,
      costSummary:
        "Free and open source under Apache-2.0. It needs a Mac with Apple silicon and macOS 15 or newer, and its README says to run it for local development only, because the binary has no jailer and no seccomp filters.",
      billingUnit: "Free / self-hosted",
      pricingUrl: "https://github.com/exoharness/firecracker-macos/blob/main/LICENSE",
      transparency: "official_verified",
      verifiedAt: "2026-12-31",
    },
    techSpecs: {
      bootTime: "Not published",
      networkIsolation:
        "The firecracker process carries its own network stack because macOS has no TAP devices or nftables. A per-interface JSON file holds the gateway, guest and host addresses plus nftables-style firewall rules; without rules the network blocks all traffic, and a rule the implementation cannot honour makes it reject the whole set. Only TCP and UDP over IPv4 are carried and only the gateway answers pings. Guest traffic leaves through ordinary macOS sockets. There is no jailer and no seccomp, so the process is not confined the way Linux Firecracker confines it; the README says Exo limits it with Seatbelt.",
    },
    overview:
      "Firecracker for macOS is a port, not a new hypervisor: it takes Firecracker 1.19.0 and swaps the crates that talk to KVM for equivalents built on Apple's Hypervisor.framework, keeping Firecracker's control API, virtio devices and snapshot implementation so the same code that drives Firecracker on Linux drives it on a Mac. The pieces that cannot be reused are replaced in-process: vhost-user, io_uring, host PCI devices, huge pages and cross-process page fault handling are listed as unsupported, a network stack inside the process replaces TAP devices and nftables, and snapshots taken on macOS do not load on Linux or the reverse. A VM is one `firecracker` process, so there is no per-VM jailer and no seccomp filter, and the README says to use it for local development only; the project was built for Exo and supports the parts of Firecracker Exo uses. It is released as an aarch64 binary at v1.19.0-1, with a build script that downloads Firecracker's source, applies the patch and signs the result for hypervisor use. The catalog records it as a microVM hypervisor for development on Apple silicon, not as a multi-tenant sandbox: the missing jailer and seccomp and the development-only warning are the vendor's own, and no vendor claim about hostile-code isolation is repeated here.",
    keyFeatures: [
      "Firecracker 1.19.0 API, virtio devices and snapshots on Apple silicon",
      "One `firecracker` process per VM on Hypervisor.framework, no Linux host VM needed",
      "In-process network with nftables-style rules replacing TAP devices",
      "Released aarch64 binary at v1.19.0-1 plus a reproducible build script",
      "No jailer or seccomp, and snapshots are not portable to Linux: development only",
    ],
    openSource: true,
    featured: false,
    status: "beta",
    alternatives: ["firecracker", "tachyonvm", "bloodvm"],
    relatedGuideIds: ["firecracker-vs-docker-vs-gvisor"],
    createdAt: "2026-12-31",
    updatedAt: "2026-12-31",
  },
  {
    id: "bloodboxer",
    slug: "bloodboxer",
    name: "Bloodboxer",
    description:
      "Standalone x86-64 Linux microVM monitor written in Blood that boots Linux directly on KVM, runs, snapshots and restores one VM from a single executable, and serves its own control API.",
    logo: "BBR",
    logoBg: "#450A0A",
    logoTextColor: "#FECACA",
    website: "https://github.com/Shelter41/bloodboxer",
    documentation: "https://github.com/Shelter41/bloodboxer/blob/main/docs/guide.md",
    github: "https://github.com/Shelter41/bloodboxer",
    githubStars: 7,
    productType: "microvm_hypervisor",
    categories: ["MicroVM", "Self-hosted"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "A standalone VMM written in Blood with a C layer for the Linux ABI, booting Linux guests directly on KVM; it needs no cluster and no other VMM",
        "virtio-block storage, one virtio-vsock stream and one virtio-net interface on a host TAP device; no Docker or container layer",
        "The README labels the project a developer alpha and says it makes no production isolation guarantee",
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
      fork: null,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: null,
      egressControl: null,
      autoSleep: false,
      api: true,
      sdk: false,
      cli: null,
      mcp: null,
      webhook: false,
    },
    pricing: {
      model: ["Open Source (Apache-2.0)"],
      freeTier: true,
      costSummary:
        "Free and open source under Apache-2.0. The README describes it as a developer alpha for trusted guests on an isolated test host, with no production isolation guarantee, so the running cost is your own x86-64 Linux machine with KVM.",
      billingUnit: "Free / self-hosted",
      pricingUrl: "https://github.com/Shelter41/bloodboxer/blob/main/LICENSE",
      transparency: "official_verified",
      verifiedAt: "2026-12-31",
    },
    techSpecs: {
      maxVcpu: "8 vCPUs",
      maxRam: "16 GiB",
      bootTime:
        "Not published; the project's own benchmark reports a 16 GiB guest launching to a disk-backed agent ready in 101.25 ms median",
      networkIsolation:
        "One virtio-net interface backed by a host TAP device. Networking is limited to that interface, TAP and vsock state cannot be snapshotted, and the README says to run trusted guests on an isolated test host because there is no production isolation guarantee.",
    },
    overview:
      "Bloodboxer is a microVM monitor rather than an agent sandbox. One executable boots a Linux guest on KVM, serves a Firecracker-shaped control API over a Unix socket, and saves and restores snapshots, so it is the layer an agent-sandbox platform could be built on rather than an end-user product. The device set is deliberately small: one virtio-block drive with online capacity growth, one guest-initiated virtio-vsock stream and one virtio-net interface on a host TAP device. Snapshots can be full and sparse, incremental saves are opt-in, Intel and AMD snapshots are portable on an experimental basis, and a paused guest can resume while the save runs; live memory resize through virtio-mem and opt-in memory autoscaling are also supported. The project benchmarks itself against Firecracker 1.19.0 on the same host and publishes the results, including cases where Firecracker wins. The maturity warning is unambiguous: the README calls it a developer alpha with no production isolation guarantee, the Blood compiler is pre-alpha, and the first release is v0.1.0-alpha.1, so it belongs on a test host with trusted guests. The catalog lists it as an Apache-2.0 microVM hypervisor with snapshot and API support and does not claim container runtimes, egress control or agent features it does not ship. The same authors run Guplet, a hosted agent-sandbox product already in the catalog, and the README points to it for hosted use.",
    keyFeatures: [
      "Single executable runs the VM, serves the control API and saves snapshots",
      "Linux guests on KVM with 1 to 8 vCPUs and 256 MiB to 16 GiB of RAM",
      "Full, sparse and incremental snapshots, plus experimental portable Intel/AMD snapshots",
      "Live memory grow and shrink with virtio-mem and optional memory autoscaling",
      "Clear developer-alpha warning: no production isolation guarantee",
    ],
    openSource: true,
    featured: false,
    status: "beta",
    alternatives: ["firecracker", "bloodvm", "tachyonvm"],
    relatedGuideIds: ["firecracker-vs-docker-vs-gvisor"],
    createdAt: "2026-12-31",
    updatedAt: "2026-12-31",
  },
];
