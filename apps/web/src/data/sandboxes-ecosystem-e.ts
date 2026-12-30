import type { Sandbox } from "../types/sandbox";

/**
 * Catalog entries verified from issue #138 (2026-12-30), the last daily
 * discovery pass of the year.
 *
 * Kept in a separate module so the catalog files stay under Biome's
 * 1 MiB lint limit; spread into ECOSYSTEM_SANDBOXES from
 * sandboxes-ecosystem.ts like the other parts.
 *
 * Every populated field comes from a first-party source: the vendor's site or
 * docs, or the project's own repository. Discovery posts were used only to find
 * candidates. Each entry records the source it was checked against; the shared
 * discovery evidence, the candidates that were left out and the reasons are in
 * the pull request for issue #138.
 */
export const ECOSYSTEM_SANDBOXES_E: Sandbox[] = [
  {
    id: "glassbox",
    slug: "glassbox",
    name: "ByteHooks GlassBox",
    description:
      "Hardware-isolated microVM sandboxes for AI agents booted from any public OCI image, with egress rules, read-only and hidden paths enforced outside the guest, an optional record of processes, files, connections and LLM calls, and pause, resume and live fork, billed per second from prepaid credit.",
    logo: "GB",
    logoBg: "#030712",
    logoTextColor: "#38BDF8",
    website: "https://www.bytehooks.com/glassbox",
    documentation: "https://docs.bytehooks.com",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "MicroVM", "Code Execution"],
    runtime: {
      firecracker: null,
      docker: null,
      gvisor: false,
      other: [
        "Each sandbox is a microVM with its own kernel that boots an OCI image from Docker Hub, GitHub Container Registry or Google's registries; the vendor does not name the hypervisor",
        "Controls are enforced outside the guest, so code inside cannot turn them off",
        "State lasts only as long as the sandbox: there is no persistent volume, but a sandbox can be paused with memory intact or forked; the vendor sells enterprise deployments on the customer's own cloud",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: true,
    },
    capabilities: {
      persistent: false,
      snapshot: false,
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
      mcp: false,
      webhook: null,
    },
    lifecycle: {
      idleBilling: "usage_metered",
      pauseRetains: "memory",
      sessionLimit:
        "60 to 86,400 seconds by default, 3,600 if unset, or always-on until removed; a paused sandbox keeps its lifetime clock stopped and can stay paused for up to 7 days in total",
    },
    sdkLanguages: ["TypeScript", "Rust", "Go"],
    pricing: {
      model: ["Free Tier", "Pay as you go", "Enterprise"],
      freeTier: true,
      pricingUrl: "https://docs.bytehooks.com/concepts/billing/",
      verifiedAt: "2026-12-30",
      costSummary:
        "Every UTC day includes 10 hours of running time for one free-size sandbox of up to 1 vCPU and 512 MiB. Past that, and for every larger size, a running sandbox costs $0.030 per vCPU-hour plus $0.008 per GiB-hour, so 2 vCPU with 4 GiB is $0.092 an hour, billed per second from prepaid credit with a $5 minimum top-up and no subscription. A paused sandbox is billed for memory only, and a fork is billed as a new sandbox. Console sizes are Free (1 vCPU, 512 MiB), Small (1, 2 GiB), Medium (2, 4 GiB), Large (4, 8 GiB) and X-Large (8, 16 GiB); the API accepts 1 to 8 vCPUs and 128 to 16,384 MiB. Invoiced and self-hosted enterprise deployment is quoted on contact.",
      billingUnit: "per second of running time, vCPU-hours plus GiB-hours",
      transparency: "official_verified",
    },
    techSpecs: {
      maxRam: "16,384 MiB",
      maxVcpu: "8 vCPUs",
      storageLimit: "Not published; files can be written up to 16 MiB per upload",
      bootTime: "About 2 seconds from request to a running sandbox (vendor-claimed)",
      networkIsolation:
        "Every sandbox is a microVM with its own kernel and cannot reach the host or other sandboxes, even as root. Egress is public internet with private ranges and cloud metadata endpoints always blocked, a strict allowlist of host names, wildcards, IP addresses or CIDRs, or no network at all; rules can change while the sandbox runs and open connections they no longer allow are closed. Read-only and hidden paths are fixed at create time and enforced outside the VM.",
      operatingSystems: ["Linux guest from any public OCI image"],
    },
    overview:
      "GlassBox is the sandbox product of ByteHooks, a vendor that also sells agent and model benchmarks. A sandbox is a microVM booted from an OCI image, with its own kernel, 1 to 8 vCPUs and 128 to 16,384 MiB of memory, created from a console at platform.bytehooks.com, a JSON HTTP API at glassbox-api.bytehooks.com/glassbox or the TypeScript, Rust and Go SDKs, with a bearer API key. Commands run through exec and streamed exec as an unprivileged user unless the sandbox was created as root; files can be listed, read and written up to 16 MiB per upload; and the network policy can be replaced while the sandbox runs, with a list of the connections it blocked. Three controls sit outside the guest: egress rules, read-only paths and hidden paths removed from the image before boot, so code inside cannot disable them. Activity capture is optional and records the process tree with exit codes and peak memory, file reads and writes, outbound and listening connections, HTTPS requests and LLM calls with model and token counts, retrievable as JSON or as OTLP traces sent to an OpenTelemetry endpoint. Pause suspends the VM with its memory and running processes kept and bills memory only, and a sandbox created as forkable can be forked into an exact copy that starts from the same memory and files on the same host. Limits: a sandbox cannot be restarted once removed and takes its files with it, so there is no persistent volume; there is no snapshot beyond pause and fork; GPU, desktop and browser workloads are sold as separate ByteHooks products, AIDex and Webnomads, rather than GlassBox options; enterprise deployments on the customer's own cloud are quoted on contact; and the vendor names neither the hypervisor nor a storage limit.",
    keyFeatures: [
      "A microVM with its own kernel per sandbox, booted from any public Docker Hub, GHCR or Google registry image",
      "Egress modes public, allowlist or none, with private ranges and metadata endpoints always blocked",
      "Network rules can be changed while the sandbox runs, and blocked connections are listed",
      "Read-only and hidden paths enforced outside the VM and fixed for the sandbox's life",
      "Optional activity record of processes, files, connections, HTTPS calls and LLM tokens, exportable as OTLP",
      "Pause keeps memory and processes and bills memory only; forkable sandboxes can be forked live",
      "TypeScript, Rust and Go SDKs over a JSON HTTP API",
      "10 free sandbox-hours a day on 1 vCPU / 512 MiB, then $0.030 per vCPU-hour plus $0.008 per GiB-hour billed per second",
    ],
    sampleCode: {
      language: "bash",
      filename: "glassbox-quickstart.sh",
      code: `API=https://glassbox-api.bytehooks.com/glassbox
AUTH="Authorization: Bearer $GLASSBOX_API_KEY"

ID=$(curl -s -H "$AUTH" -H 'Content-Type: application/json' \\
  -d '{"image":"python:3.12-slim"}' $API/sandboxes | jq -r .sandbox.id)

# Poll until "running"
curl -s -H "$AUTH" $API/sandboxes/$ID | jq -r .sandbox.status

curl -s -H "$AUTH" -H 'Content-Type: application/json' \\
  -d '{"command":"python3","args":["-c","print(6 * 7)"]}' \\
  $API/sandboxes/$ID/exec | jq .outcome

curl -s -X DELETE -H "$AUTH" $API/sandboxes/$ID`,
    },
    openSource: false,
    featured: false,
    status: "active",
    alternatives: ["e2b", "daytona", "modal"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "egress-and-credential-isolation",
      "idle-bill-guide",
    ],
    createdAt: "2026-12-30",
    updatedAt: "2026-12-30",
  },
  {
    id: "openpangu-sandbox-system",
    slug: "openpangu-sandbox-system",
    name: "openPangu Sandbox System",
    description:
      "Apache-2.0 unified sandbox execution platform for multiple Kubernetes clusters: one control plane plus worker clusters run Linux containers on x86, arm64 and Ascend NPU, Firecracker microVMs, Windows sandboxes and OpenHarmony emulators behind a project-scoped API key, with lease TTLs, runtime warm pools and a Python SDK that also speaks an E2B-style facade.",
    logo: "OP",
    logoBg: "#111827",
    logoTextColor: "#F87171",
    website: "https://gitcode.com/openpangu/openPangu-sandbox-system",
    documentation: "https://gitcode.com/openpangu/openPangu-sandbox-system/blob/main/README_EN.md",
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "Self-hosted", "Code Execution"],
    runtime: {
      firecracker: true,
      docker: true,
      gvisor: false,
      other: [
        "Linux container sandboxes on x86 or arm64 Kubernetes workers, with an Ascend NPU variant (required_accelerator) scheduled through device plugins",
        "Firecracker microVM sandboxes on x86-only workers that expose KVM, run through an AgentENV sandbox cluster and using only the platform's built-in system disk",
        "Windows sandbox guests driven by a Go guest agent, and OpenHarmony emulator sandboxes with VNC and HDC channels",
        "Signed data-plane routes: the control plane issues a route credential and the worker's cluster ingress forwards requests to the sandbox agent",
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
      fork: false,
      gpu: null,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: null,
      autoSleep: null,
      api: true,
      sdk: true,
      cli: false,
      mcp: false,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      sessionLimit:
        "Per-sandbox lease TTL in seconds, renewed by the SDK's lease renewal call and reclaimed by the control plane when it expires",
    },
    sdkLanguages: ["Python"],
    pricing: {
      model: ["Open Source (Apache-2.0)"],
      freeTier: true,
      pricingUrl: "https://gitcode.com/openpangu/openPangu-sandbox-system/blob/main/LICENSE",
      verifiedAt: "2026-12-30",
      costSummary:
        "Apache-2.0 and free to self-host; there is no hosted service or vendor rate card. The cost is the Kubernetes clusters behind it, including worker nodes that expose /dev/kvm for the Firecracker microVM, Windows and OpenHarmony sandbox runtimes, plus the container registry, Harbor with Rook-Ceph storage bundle, observability stack and operator time. Configurable per-project quotas are enforced by the control plane through the project API key.",
      billingUnit: "your own Kubernetes clusters",
      transparency: "official_verified",
    },
    techSpecs: {
      maxRam:
        "Set per sandbox template as Kubernetes memory requests and limits, e.g. 2Gi to 4Gi in the shipped example",
      maxVcpu:
        "Set per sandbox template as Kubernetes CPU requests and limits, e.g. 1 to 2 in the shipped example",
      storageLimit:
        "Persistent volumes and SFS Turbo shares per worker cluster; snapshots capture only the container writable layer",
      networkIsolation:
        "Each worker cluster applies sandbox namespace NetworkPolicy; the project documents signed route verification, per-project API keys and quotas and project-level authentication as the access controls, and lists finer worker ingress authentication and multi-tenant namespace rules as still to be completed.",
      operatingSystems: [
        "Linux containers (x86-64, arm64, Ascend NPU)",
        "Linux microVM guests on Firecracker",
        "Windows",
        "OpenHarmony emulator",
      ],
    },
    overview:
      "openPangu-sandbox-system is Huawei's openPangu take on a multi-tenant agent sandbox: rather than one runtime, it is a control plane and data plane for sandboxes across many Kubernetes clusters. The main cluster runs the controlplane and an OpenResty gateway for sandbox lifecycle, cluster onboarding and capability discovery, placement, signed route issuance, authentication, quotas and state; each worker cluster runs a cluster ingress and the sandbox workloads, registers through a kubeconfig, and receives traffic on routes the control plane signs. Four sandbox kinds share one chain from SDK to control plane, ingress, sandbox agent and runtime: Linux containers on x86, arm64 and Ascend NPU workers, Firecracker microVMs on x86 workers with KVM, Windows guests through a Go guest agent, and OpenHarmony emulators with VNC and HDC. The Python package, published as omni_env_sdk because the identifiers predate the rename, covers synchronous and asynchronous create, wait-ready, exec, streaming exec, background handles, file read, write, upload and download, TCP tunnels and container filesystem snapshots, and also ships an E2B-style AsyncSandbox facade. Operational features include project-scoped X-API-Key authentication with quotas, lease TTL renewal and garbage collection, runtime warm pools and image prewarming, and bundled observability, BuildKit image building and Harbor with Rook-Ceph. It is a platform to deploy, not a service to sign up for: the quick deployment guide expects kubectl, Helm and a kind or real Kubernetes cluster, production installs run declaratively inside an ops-toolbox container with the omni-ops CLI, microVM, Windows and emulator runtimes need /dev/kvm on the worker nodes, and the project's own roadmap still lists full Windows chain closure, worker ingress authentication and multi-tenant isolation rules. There is no GitHub mirror, so the repository lives on GitCode and its English README is the documentation source.",
    keyFeatures: [
      "One control plane governing sandboxes across many worker Kubernetes clusters through signed routes",
      "Linux container sandboxes on x86, arm64 and Ascend NPU workers",
      "Firecracker microVM sandboxes on KVM-enabled x86 workers, using AgentENV sandbox clusters",
      "Windows sandbox guests through an injected Go guest agent, and OpenHarmony emulator sandboxes with VNC and HDC",
      "Project-scoped X-API-Key authentication and quotas with lease TTL renewal and reclamation",
      "Runtime warm pools and image prewarming",
      "Python SDK omni_env_sdk with sync and async facades, streaming exec, file transfer, TCP tunnels and snapshots",
      "E2B-style AsyncSandbox compatibility facade over the platform API",
      "Bundled observability stack, BuildKit image builder and Harbor + Rook-Ceph deployment bundle",
      "Production installs declaratively through the omni-ops CLI inside an ops-toolbox container",
    ],
    sampleCode: {
      language: "python",
      filename: "openpangu_quickstart.py",
      code: `import asyncio
from env_sdk import create_sandbox, close_sandbox


async def main():
    client = await create_sandbox(
        template_name="x86_cpu",
        path="config.yaml",
        sandbox_id_prefix="quickstart",
        wait_until_ready=True,
    )
    try:
        print("sandbox_id:", client.sandbox_id)
        print(client.exec_command("echo hello-openPangu-sandbox-system"))
        client.write_file(remote_path="workdir/hello.txt", content="hello")
        print(client.read_file(remote_path="workdir/hello.txt"))
    finally:
        await close_sandbox(client=client)


asyncio.run(main())`,
    },
    openSource: true,
    featured: false,
    status: "beta",
    alternatives: ["e2b", "opensandbox", "coder"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "self-hosted-vs-cloud",
      "how-to-build-agent-environment",
    ],
    createdAt: "2026-12-30",
    updatedAt: "2026-12-30",
  },
  {
    id: "polaris",
    slug: "polaris",
    name: "Polaris",
    description:
      "Cloud coding-agent workspace from plrs.sh: every session gets a separate Linux virtual machine with a terminal, browser, desktop, previews and SSH, driven by Claude Code, Codex, Antigravity or Pi on the user's own subscription or API key, going to sleep free when idle and billed per second of awake machine time from a monthly usage allowance.",
    logo: "PO",
    logoBg: "#1E1B4B",
    logoTextColor: "#A5B4FC",
    website: "https://plrs.sh",
    documentation: "https://plrs.sh/docs",
    productType: "commercial_saas",
    categories: ["Cloud Computer", "AI Agent Sandbox", "Cloud Desktop"],
    runtime: {
      firecracker: null,
      docker: null,
      gvisor: false,
      other: [
        "Each Machine is a separate virtual machine with its own files, processes and memory; the vendor does not name the hypervisor",
        "Runs on AWS in the USA (mostly Oregon); EU hosting is stated as in progress",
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
      desktop: true,
      mobile: false,
      browser: true,
      egressControl: false,
      autoSleep: true,
      api: false,
      sdk: false,
      cli: true,
      mcp: null,
      webhook: null,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      sessionLimit:
        "No published session cap; a Machine sleeps about 5 minutes after the agent finishes and sleeps for free, with files intact",
    },
    pricing: {
      model: ["Subscription", "Pay as you go"],
      freeTier: true,
      pricingUrl: "https://plrs.sh/pricing",
      verifiedAt: "2026-12-30",
      costSummary:
        "Plans are monthly subscriptions that include an equal amount of usage: Pro $20, Pro Plus $50, Power $100 and Max $200 a month plus tax, each with $20, $50, $100 or $200 of machine time included and a limit of 5, 8, 12 or 20 awake Standard Machines. A Standard machine (4 CPU, 16 GB RAM, 128 GB disk) costs $0.40 an hour awake, Large (8 CPU, 32 GB) $0.80 and Large memory (8 CPU, 64 GB) $1.20; custom sizes cost $0.05 per CPU and $0.0125 per GB of memory an hour. Usage is billed by the second of awake time only: a sleeping Machine costs nothing, and idle machines sleep about 5 minutes after the agent finishes (15 minutes after the last interaction if the session stays open). A 7-day trial includes $12 of usage. Model usage is not charged by Polaris: agents run on the customer's own Claude, ChatGPT or Google subscription or API key.",
      billingUnit: "per second of awake machine time, drawn from a monthly plan allowance",
      transparency: "official_verified",
    },
    techSpecs: {
      maxRam: "64 GB on Power and Max, 32 GB on Pro Plus and on Large, 16 GB on Pro",
      maxVcpu: "8 vCPUs on Pro Plus, Power and Max; 4 on Pro",
      storageLimit: "128 GB of disk per Machine",
      bootTime: "Not published",
      networkIsolation:
        "Each Machine is a separate virtual machine with its own files, processes and memory, and the vendor says its tests found no way for one Machine to reach another or the provider metadata service. The agent has root on its own Machine and open internet access; secrets can be brokered so real keys never reach the Machine, GitHub access uses short-lived scoped tokens, and no egress allowlist is documented.",
      operatingSystems: ["Linux cloud Machines"],
    },
    overview:
      "Polaris, from plrs.sh, packages coding-agent work as a shared cloud workspace: a project is a connected GitHub repository, a session is a task, and every session starts on its own cloud Machine with the repository checked out, the workspace setup applied, and a terminal, browser, desktop, previews and SSH beside it. Agents are the customer's own — Antigravity, Claude Code, Codex or Pi on a personal or team subscription or API key — so Polaris bills machine time rather than model tokens. Machines keep working after the laptop closes, sleep automatically when the agent has nothing to do, wake from a message or a scheduled check-in, and lose nothing while asleep because the disk persists. It goes beyond a bare sandbox in the orchestration around it: parallel sessions on one Machine, subagents that can run on their own Machines, side chats and forks that copy a Session's conversation onto the same files, previews of a running app, pull-request and CI watches, scheduled check-ins, webhooks, Slack and Linear entry points, a CLI that runs sessions and copies one locally, brokered secrets that reach the network but never the VM, and short-lived credential vending for AWS. The security page states that each Machine is a separate virtual machine that cannot reach other Machines or the metadata service, that data sits mostly in AWS Oregon with EU hosting in progress, and that SOC 2 Type 2 is in progress. Limits: the agent has root and open internet on its Machine with no documented egress allowlist, so isolation protects other tenants rather than the code or credentials that reach the model; the Mac app needs iOS 27 or later for the phone companion; and it is a workspace people drive or agents start through its own web app and CLI rather than a documented general-purpose sandbox API that other programs call per execution.",
    keyFeatures: [
      "One cloud Machine per session, a separate virtual machine with its own files, processes and memory",
      "Terminal, browser, desktop, previews and SSH beside every session",
      "Runs Antigravity, Claude Code, Codex and Pi on the customer's own subscription or API key",
      "Machines sleep about 5 minutes after the agent finishes and cost nothing while asleep, with files kept",
      "Parallel sessions on one Machine, plus subagents that can run on their own Machines",
      "Forks and side chats copy a Session's conversation while keeping the same Machine and files",
      "Brokered secrets that reach the network but never the Machine, plus short-lived AWS credentials",
      "Scheduled check-ins, webhook watches, Slack and Linear entry points, a CLI and a phone app",
      "Machine time billed per second of awake time from a monthly plan allowance, $0.40 per Standard hour upwards",
    ],
    sampleCode: {
      language: "bash",
      filename: "polaris-cli.sh",
      code: `# macOS or Linux, x64 or arm64
curl -fsSL https://plrs.sh/install.sh | sh
export PATH="$HOME/.local/bin:$PATH"

polaris version
polaris auth login
polaris sessions
polaris config show`,
    },
    openSource: false,
    featured: false,
    status: "active",
    alternatives: ["coder", "exe-dev", "github-codespaces"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "idle-bill-guide"],
    createdAt: "2026-12-30",
    updatedAt: "2026-12-30",
  },
  {
    id: "fireproject",
    slug: "fireproject",
    name: "FireProject",
    description:
      "Self-hosted workspace service that gives every project its own Firecracker microVM with a persistent Debian disk, exposed through a scoped-token HTTP API for files and declarative pipelines plus an admin console with an interactive terminal, with per-project egress filtering.",
    logo: "FP",
    logoBg: "#0B1220",
    logoTextColor: "#50F9D4",
    website: "https://github.com/relev-ai/FireProject",
    documentation: "https://github.com/relev-ai/FireProject#readme",
    github: "https://github.com/relev-ai/FireProject",
    githubStars: 0,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "Self-hosted", "MicroVM"],
    runtime: {
      firecracker: true,
      docker: false,
      gvisor: false,
      other: [
        "One Firecracker microVM per project, launched by a privileged runner container that owns KVM and TUN while the API container stays unprivileged",
        "The API and runner share only a private Unix control socket; no Docker socket and no host directory is shared with guests",
        "The runner reaches each guest over virtio-vsock for files, terminals and pipelines, and filters egress by address and port with private and metadata ranges blocked",
        "Docker Compose is the deployment packaging for the two containers, not the isolation boundary",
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
      cli: false,
      mcp: false,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      sessionLimit:
        "No published session cap or idle reaper; a project VM runs until it is stopped through the API, with four concurrent VMs by default (MAX_VMS)",
    },
    sdkLanguages: [],
    pricing: {
      model: ["Open Source (Apache-2.0)"],
      freeTier: true,
      pricingUrl: "https://github.com/relev-ai/FireProject/blob/main/LICENSE",
      verifiedAt: "2026-12-30",
      costSummary:
        "Apache-2.0 and free to self-host; the repository publishes no hosted service or rate card. The cost is an x86-64 Linux server with virtualization enabled, KVM, TUN/TAP, cgroups v2, nftables and Docker with Compose, plus operator time to run the two containers and back up the registry and disk volumes. On a cloud VM the provider must expose nested virtualization.",
      billingUnit: "your own KVM-capable server",
      transparency: "official_verified",
    },
    techSpecs: {
      maxRam: "2,048 MiB per project VM by default (VM_MEMORY)",
      maxVcpu: "2 vCPUs per project VM by default (VM_CPUS)",
      storageLimit: "10 GiB reserved per project disk by default, configurable from 4 to 256 GiB",
      networkIsolation:
        "Projects get filtered egress when internet access is enabled: public DNS plus configurable TCP ports (80 and 443 by default), with private, link-local and metadata ranges blocked and extra CIDRs deniable, enforced by nftables in the runner outside the guest. A deployment can force every VM offline with VM_ALLOW_INTERNET=false. The isolation boundary is the project: processes inside one VM share its disk.",
      operatingSystems: ["Debian guest with a persistent ext4 disk"],
    },
    overview:
      "FireProject, maintained by RELEVAI SL, turns a single KVM-capable Linux server into a multi-project workspace service. Each project is a Firecracker microVM with its own persistent Debian disk holding its files, installed packages and history, and the only ways in are a scoped-token HTTP API and an admin console, so an agent can drive a real Linux workspace without being handed shell access to the host. The project API covers files (read, write with optimistic version checks, copy, move, directory operations, revision history, diffs and API-level read-only protections), a change feed and declarative YAML pipelines with parallel steps, typed inputs and outputs, bounded waits, job inspection and cancellation. The same operations plus a file search and an interactive terminal session over WebSocket sit behind the administrator token in the console at /admin. Architecturally it is deliberately two containers: the unprivileged API owns the project registry, per-project keys and the console, and the privileged runner owns KVM and TUN and launches one microVM per started project; they share only a private control socket, and guests talk to the runner over virtio-vsock. Egress is filtered by address and port with private and metadata ranges blocked, and each project can be taken fully offline. Limits: this is the first public release (v0.16.0, created 2026-12-30, no stars at review time), there are no snapshots, forks or client SDKs, the scoped-token API and the admin console are the only interfaces (the packaged fireproject command just boots the server), the console and API are published on loopback only by default, and the host must expose /dev/kvm and /dev/net/tun, which many cloud VMs only do with nested virtualization enabled. An --unsafe-local development mode exists and executes commands on the host itself, so it must not be used for untrusted work.",
    keyFeatures: [
      "One Firecracker microVM per project with a persistent Debian ext4 disk",
      "Scoped-token HTTP API for files and pipelines instead of host shell access",
      "Per-project API keys and per-pipeline visibility",
      "Declarative YAML pipelines with parallel steps, typed inputs and outputs and cancellation",
      "Per-project network policy: offline or filtered egress with private and metadata ranges blocked",
      "Unprivileged API container separate from the privileged KVM and TUN runner, joined by a private socket",
      "Admin console and per-project studio at /admin with a WebSocket terminal, file search and change feed",
    ],
    sampleCode: {
      language: "bash",
      filename: "fireproject-quickstart.sh",
      code: `git clone https://github.com/relev-ai/FireProject
cd FireProject
docker compose up -d --build --wait
docker compose exec api cat /app/data/state/admin.token

# Open http://127.0.0.1:8202/admin with that token, create a project and
# copy its wkfs_ key, then call the project-scoped API with that key.
curl -H "Authorization: Bearer $PROJECT_KEY" \\
  http://127.0.0.1:8202/api/v1/files?path=`,
    },
    openSource: true,
    featured: false,
    status: "beta",
    alternatives: ["e2b", "opensandbox", "firecracker"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "self-hosted-vs-cloud",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-30",
    updatedAt: "2026-12-30",
  },
  {
    id: "firebrowse",
    slug: "firebrowse",
    name: "FireBrowse",
    description:
      "Self-hosted browser-automation service: a REST API and web console drive real Chromium browsers over tabs, navigation, clicks, typing, screenshots and downloads, with every browser running isolated in its own Firecracker microVM and per-user tokens and resource budgets.",
    logo: "FB",
    logoBg: "#2A1210",
    logoTextColor: "#FF6B4A",
    website: "https://github.com/relev-ai/FireBrowse",
    documentation: "https://github.com/relev-ai/FireBrowse#readme",
    github: "https://github.com/relev-ai/FireBrowse",
    githubStars: 1,
    productType: "open_source_tool",
    categories: ["Browser Sandbox", "Self-hosted", "AI Agent Sandbox"],
    runtime: {
      firecracker: true,
      docker: false,
      gvisor: false,
      other: [
        "One Firecracker microVM per browser, launched by a privileged runner container with /dev/kvm and /dev/net/tun",
        "The unprivileged API container owns the REST API, console and auth and forwards lifecycle work to the runner over a private Unix socket, so it never touches KVM",
        "Per-VM iptables policy with allow and deny CIDR lists, deny taking precedence",
        "Docker Compose runs the published API and runner images; it is not the isolation boundary",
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
      browser: true,
      egressControl: true,
      autoSleep: null,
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
        "4 hours per browser session by default (MAX_SESSION_SECONDS), with idle browsers reclaimed after 30 minutes (IDLE_TIMEOUT_SECONDS)",
    },
    sdkLanguages: [],
    pricing: {
      model: ["Open Source (Apache-2.0)"],
      freeTier: true,
      pricingUrl: "https://github.com/relev-ai/FireBrowse/blob/main/LICENSE",
      verifiedAt: "2026-12-30",
      costSummary:
        "Apache-2.0 and free to self-host; the repository publishes no hosted service or rate card. The cost is an x86-64 Linux host with /dev/kvm and /dev/net/tun (nested virtualization works) and Docker with the Compose plugin, plus the images pulled from GitHub Container Registry and operator time. Each concurrent browser holds its own microVM, so memory and KVM slots set the practical ceiling; four browsers run at once by default.",
      billingUnit: "your own KVM-capable host",
      transparency: "official_verified",
    },
    techSpecs: {
      maxRam: "1,536 MiB per browser microVM by default (VM_MEMORY_MIB)",
      maxVcpu: "2 vCPUs per browser microVM by default (VM_VCPUS)",
      storageLimit:
        "No persistent browser disk; downloads are captured with a per-file and per-quota cap",
      networkIsolation:
        "Each browser runs in its own Firecracker microVM with a per-VM iptables policy. Control, link-local, metadata, cross-VM and non-unicast ranges are always blocked, deny CIDRs override allow CIDRs, and public TCP ports default to 80 and 443. The API container never touches KVM and the runner is reachable only over a private Unix socket, not published.",
      operatingSystems: ["Linux host with KVM; Chromium guest browser driven by Playwright"],
    },
    overview:
      "FireBrowse, maintained by Relev AI, is a self-hosted browser service built for multi-tenant agent use. Through a REST API or the web console you drive real Chromium browsers end to end: tabs, navigation, clicks, typing, screenshots and file downloads. An admin token creates users, each with a browser token plus CPU, memory, tab and network budgets, and an admin can watch or take over any live session in the viewer. The isolation design is the reason it belongs in this catalog: every browser runs in its own Firecracker microVM, launched by a privileged runner that owns /dev/kvm and /dev/net/tun, while the public-facing API container is unprivileged and never touches KVM. The two are separate container images joined by a private Unix socket, with per-VM iptables rules and allow and deny CIDR lists for networking. Downloads stream through a bounded relay that never follows redirects, and the service publishes an agent-oriented OpenAPI schema beside the human one. Sessions are bounded: an idle browser is reclaimed after 30 minutes by default and a session is capped at 4 hours, both configurable, and four browsers run at once by default. Limits: the project is new (v0.1.0, created 2026-12-29, one star at review time), the public API is pre-1.0 and may change between minor versions, there is no client SDK or MCP server, the REST API and web console are the only interfaces (the packaged firebrowse command just boots the API), and the host must expose /dev/kvm and /dev/net/tun.",
    keyFeatures: [
      "One Firecracker microVM per Chromium browser",
      "REST API for tabs, navigation, clicks, typing, screenshots and downloads",
      "Admin console to create users and issue per-user browser tokens",
      "Per-user CPU, memory, tab and network budgets",
      "Live viewer with the ability to take over a running session",
      "Per-VM iptables policy with allow and deny CIDR lists, deny overriding allow",
      "Idle reclaim after 30 minutes and a 4-hour default session cap",
      "Unprivileged API container separated from the privileged KVM runner",
    ],
    sampleCode: {
      language: "bash",
      filename: "firebrowse-quickstart.sh",
      code: `git clone https://github.com/relev-ai/FireBrowse
cd FireBrowse
cp .env.example .env        # set SUPERADMIN_TOKEN
docker compose up -d

# Admin console: http://localhost:8080/admin
# API reference: http://localhost:8080/docs

curl -H "Authorization: Bearer $BROWSER_TOKEN" \\
  http://localhost:8080/v1/browser/tabs`,
    },
    openSource: true,
    featured: false,
    status: "beta",
    alternatives: ["browserless", "browserbase", "browser-use"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "egress-and-credential-isolation",
      "firecracker-vs-docker-vs-gvisor",
    ],
    createdAt: "2026-12-30",
    updatedAt: "2026-12-30",
  },
];
