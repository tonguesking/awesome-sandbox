import type { Sandbox } from "../types/sandbox";

/**
 * Catalog entries verified from issue #91 (2026-12-17).
 *
 * Kept in a separate module so the catalog files stay under Biome's
 * 1 MiB lint limit; spread into ECOSYSTEM_SANDBOXES from
 * sandboxes-ecosystem.ts like the other parts.
 */
export const ECOSYSTEM_SANDBOXES_C: Sandbox[] = [
  {
    id: "yass",
    slug: "yass",
    name: "yass",
    description:
      "Open-source (Apache-2.0) self-hosted agent sandbox for Ubuntu or Debian servers: gVisor-isolated Linux sandboxes per AI coding agent, a 33-tool MCP server, snapshots and forks, browser and desktop control, a model-key proxy that keeps API keys out of sandboxes, and step-by-step Agent Playback.",
    logo: "YA",
    logoBg: "#1C1917",
    logoTextColor: "#F97316",
    website: "https://yass.prlabs.si/",
    documentation: "https://github.com/PRLabsInc/yass#readme",
    github: "https://github.com/PRLabsInc/yass",
    githubStars: 3,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "Self-hosted", "Code Sandbox"],
    runtime: {
      firecracker: false,
      docker: true,
      gvisor: true,
      other: [
        "The default runtime is gVisor (runsc) on Docker or containerd with nerdctl, with all Linux capabilities dropped except those package installs need, no privilege escalation and a process limit; a hardened container runtime is the fallback when gVisor cannot be installed",
        "A Cloud Hypervisor microVM backend with copy-on-write disks is implemented and unit-tested but not yet run on real KVM hardware",
        "Runs on any Ubuntu or Debian server (x86_64 or arm64) reachable over SSH; yassd listens on the server's loopback and the laptop connects over a single SSH tunnel",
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
      desktop: true,
      mobile: false,
      browser: true,
      egressControl: true,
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
      sessionLimit:
        "No fixed maximum session lifetime; sandboxes with an idle timeout configured are stopped and marked paused by a 30-second reaper, and the container's writable layer keeps its files while live processes do not survive",
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/PRLabsInc/yass",
      verifiedAt: "2026-12-17",
      costSummary:
        "Apache-2.0 open source with no plan, hosted edition or licence fee published: yass is installed from the public repository onto a server you own or rent, the Mac app is a free download, and the site states there is no yass cloud or account, so the costs are your server host and model-provider usage.",
      billingUnit: "your own Ubuntu or Debian server",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu:
        "Not documented; bounded by the server's CPU and memory, with the site's sizing estimate reserving 10% of server memory (at least 2 GB) for the server itself",
      maxRam: "Not documented; sandboxes run on the server you provide",
      storageLimit: "Not documented; sandbox storage lives on the host server's disk",
      bootTime:
        "Median 546 ms, p90 572 ms, min 528 ms and max 766 ms across 20 alpine:latest sandbox starts on an AWS EC2 t3.small (2 vCPU, 2 GB, Ubuntu 24.04) with gVisor, December 2026; ready-pooled browser sandboxes were ready in 0.13 to 0.14 s across five runs on a 2 vCPU arm64 VM with gVisor",
      networkIsolation:
        "On the gVisor and container runtimes sandboxes cannot reach each other or the server except for the model and secret proxy, and the cloud metadata address is blocked; --network deny gives a sandbox no route to the internet while it still reaches its model through the proxy; browser sandboxes are reached through SSH forwarding unless a port is shared with --public",
      operatingSystems: ["Linux"],
    },
    overview:
      "yass installs a single server daemon, yassd, on an Ubuntu or Debian machine you control and runs one isolated Linux sandbox per AI coding agent, driven by Claude Code, Codex or Cursor through a local stdio MCP server with 33 tools. The default runtime is gVisor on Docker or containerd, with a hardened container fallback where runsc is unavailable, and a Cloud Hypervisor microVM backend that the repository describes as implemented and unit-tested but not yet run on real KVM hardware. Model credentials are encrypted on the server and never enter a sandbox: agents receive a scoped token that only works through the yass proxy, which also handles other API secrets for allowed hosts, and rate-limited requests back off and retry the same key. Every command sent through yass is recorded with output, exit code and changed files, and Agent Playback lets you or a second agent inspect which step wrote a given line. Snapshots and forks share a warmed dependency image, a ready pool keeps browser sandboxes pre-started, and browser sandboxes add Chromium element-level MCP tools plus a watchable desktop. The server exposes an HTTP API on loopback port 7742 with an OpenAPI description; Python and TypeScript single-file clients exist under sdk/ but are not yet published as packages. A free Mac app for Apple silicon shows sandboxes and Playback. Version v0.1.12 is current; the README lists what it does not do yet: no fleet across servers, no public HTTPS URLs, and no recording of interactive SSH or browser actions.",
    keyFeatures: [
      "One gVisor-isolated Linux sandbox per agent on your own Ubuntu or Debian server",
      "33-tool MCP server for Claude Code, Codex and Cursor, including snapshot, fork, browser and desktop tools",
      "Model keys stay encrypted on the server; sandboxes use a scoped token through the yass proxy",
      "--network deny sandboxes have no internet route yet still reach their model",
      "Agent Playback records every command with output, exit code and file changes, with per-line blame",
      "Snapshots and forks from a warmed image, plus a ready pool for browser sandboxes",
      "Browser sandboxes add element-level browser tools, live desktop viewing, CDP access and yass verify",
      "HTTP API on loopback 7742 with an OpenAPI description and HMAC-signed webhooks",
      "Free Mac app (Apple silicon, macOS 14+) for live sandbox status and Playback",
      "Apache-2.0 licensed; version v0.1.12",
    ],
    sampleCode: {
      language: "bash",
      filename: "yass.sh",
      code: `curl -fsSL https://yass.prlabs.si/install.sh | sh
  
  yass init user@your-server
  yass setup
  yass status
  
  yass new box --network deny
  yass exec box "uname -a"
  yass playback box
  yass snapshot save box ready
  yass fork ready box-2
  yass rm box
  
  # connect Claude Code
  claude mcp add --scope user yass -- yass mcp`,
    },
    openSource: true,
    featured: false,
    rating: 3.4,
    status: "active",
    alternatives: ["microsandbox", "opensandbox", "sandswap", "dummie"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "self-hosted-vs-cloud",
      "egress-and-credential-isolation",
      "sandbox-escapes-guide",
    ],
    createdAt: "2026-12-17",
    updatedAt: "2026-12-17",
  },
  {
    id: "liveterminal",
    slug: "liveterminal",
    name: "LiveTerminal",
    description:
      "Early-access managed cloud computer (VPS) for AI developers and coding agents: a persistent Linux machine with its own disk, processes and optional Ubuntu/Chrome desktop, driven by Claude, Codex and other agents over a hosted MCP server, with sleep that preserves memory, disk snapshots, cloning, a secret relay and monthly plans from $4.99.",
    logo: "LT",
    logoBg: "#0B0F19",
    logoTextColor: "#FDE68A",
    website: "https://liveterminal.ai",
    documentation: "https://docs.liveterminal.ai",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Cloud Computer"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Each machine is described as a Linux VPS in the cloud with its own disk, software, processes and screen; the virtualization technology is not named",
        "Every machine can run an Ubuntu desktop with Chrome drawn by the machine without a GPU, needing about 2 GB of memory",
        "An optional KVM class at $1.99 per machine per 30 days exposes /dev/kvm so a machine can run its own VMs",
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
      egressControl: false,
      autoSleep: true,
      api: false,
      sdk: false,
      cli: true,
      mcp: true,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "memory",
      resumeTime:
        "Sleep saves the machine's memory and stops it; a wake takes a few seconds and the first connection waits for it",
      sessionLimit:
        "No fixed lifetime; plans renew every 30 days, a sleeping or stopped machine keeps its files, and deleted machines remain restorable for 7 days",
    },
    pricing: {
      model: ["Subscription"],
      freeTier: true,
      pricingUrl: "https://liveterminal.ai/pricing",
      verifiedAt: "2026-12-17",
      costSummary:
        "Four monthly plans with shared limits across machines: Mini $4.99 for 1 machine (2 vCPU, 4 GB RAM, 15 GB disk), Lite $24.99 for up to 2 machines (4 vCPU, 8 GB, 35 GB), Starter $59.99 for up to 4 machines (8 vCPU, 16 GB, 75 GB) and Team $149.99 for up to 10 machines (16 vCPU, 32 GB, 200 GB). Extras are billed by the second or month: CPU $0.000012 per vCPU-second (about $0.043/h), RAM $0.000004 per GB-second (about $0.014/h), disk $0.07 per GB-month, KVM class $1.99 per machine per 30 days and a dedicated IPv4 $4.99 per month. A 30-day free trial offers Mini limits after identity verification where offered, and a no-card Friends plan gives 1 machine with 1 vCPU, 4 GB RAM and 15 GB disk for 30 days in eligible countries.",
      billingUnit: "monthly plan plus per-second extras",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu:
        "16 vCPUs included on the Team plan; extra CPU can be bought beyond plan limits with usage-based billing enabled",
      maxRam:
        "32 GB included on the Team plan; extra RAM can be bought beyond plan limits with usage-based billing enabled",
      storageLimit:
        "200 GB included on the Team plan; extra storage costs $0.07 per GB-month and total account storage is capped at 5 TiB",
      bootTime:
        "Not published; a sleeping machine wakes in a few seconds, and the desktop installs on first use in about a minute then starts in a few seconds",
      networkIsolation:
        "Each machine has its own disk, processes and screen, and an agent inside can read anything on that machine; secrets are injected by a relay outside the machine only for bound HTTPS origins; dedicated IPv4 addresses and shared or per-port access are documented, but underlying network isolation is not named",
      operatingSystems: ["Linux"],
    },
    overview:
      "LiveTerminal gives an AI app a persistent Linux machine in the cloud (its own disk, processes and screen) rather than a throwaway sandbox: Claude, Codex and other agents connect once to the hosted MCP server at app.liveterminal.ai/mcp through a browser sign-in, then create machines, run terminal sessions, drive the screen and set up SSH. Claude Code and Codex are preinstalled on every machine, terminal sessions persist between AI calls like tmux, and an optional Ubuntu desktop with Chrome can be watched live and shared for handoff. Sleep saves memory and stops the machine with no compute charge, waking in a few seconds with programs and shells intact; stopped machines keep files, snapshots copy the whole disk (with hourly restore points kept up to 7 days), and clones copy the disk into a new VPS. Secrets are stored once and injected by a relay outside the machine into exact HTTPS origins. A team can share machines with Connect or Manage roles, run GitHub and GitLab CI jobs, and push images to a team registry. Docs describe the product as in early access with invitation-based sign-up, and plans range from Mini at $4.99/month to Team at $149.99/month with per-second extra CPU and RAM beyond plan limits.",
    keyFeatures: [
      "Persistent Linux VPS per developer or agent, created and driven by AI over a hosted MCP server",
      "Claude Code and Codex preinstalled on every machine",
      "Optional Ubuntu desktop with Chrome drawn without a GPU and watchable live",
      "Sleep saves memory and stops compute; wake restores programs and shells in a few seconds",
      "Whole-disk snapshots, free hourly restore points for 7 days, and disk clones",
      "Secret relay injects API keys outside the machine for bound HTTPS origins",
      "Scale CPU and RAM live without interrupting the machine; pay only for plan overage by the second",
      "Plans from $4.99 to $149.99 per month with 1 to 10 machines and shared vCPU, RAM and disk",
      "Team roles, shared machines, CI runners and a private container registry",
      "Optional KVM class for running VMs inside a machine at $1.99 per 30 days",
    ],
    sampleCode: {
      language: "bash",
      filename: "liveterminal.sh",
      code: `curl -fsSL https://get.liveterminal.ai/install.sh | sh
  
  # connect Claude Code to the hosted MCP server
  claude mcp add --scope user --transport http liveterminal https://app.liveterminal.ai/mcp
  
  # or manage machines from the CLI
  lt auth login
  lt vps create --name dev --wait
  lt vps screen dev
  lt vps hibernate dev`,
    },
    openSource: false,
    featured: false,
    rating: 3.1,
    status: "beta",
    alternatives: ["e2b", "daytona", "flyio-sprites", "exe-dev"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "desktop-environments-guide", "idle-bill-guide"],
    createdAt: "2026-12-17",
    updatedAt: "2026-12-17",
  },
  {
    id: "disposable-computer",
    slug: "disposable-computer",
    name: "Disposable Computer",
    description:
      "Pay-by-the-minute cloud computers for AI agents: each computer is its own Ubuntu 26.04 virtual machine with root access, its own disk and network, a REST API and built-in MCP server, optional desktop (Firefox), Chromium/CDP browser or coding-agent images, idle pause with memory kept, and a timer that deletes the machine when its work is done.",
    logo: "DC",
    logoBg: "#111827",
    logoTextColor: "#A3E635",
    website: "https://disposable.computer",
    documentation: "https://disposable.computer/docs",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Cloud Computer", "Desktop Sandbox"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Each computer is its own virtual machine with Ubuntu 26.04, root access, its own disk and its own network slice; the hypervisor technology is not named",
        "Optional desktop image with Firefox, browser-only image with Chromium and CDP on 127.0.0.1:9222, or coding image with Claude Code, Codex, Gemini CLI, opencode and Pi preinstalled",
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
      fork: true,
      gpu: false,
      desktop: true,
      mobile: false,
      browser: true,
      egressControl: true,
      autoSleep: true,
      api: true,
      sdk: false,
      cli: false,
      mcp: true,
      webhook: true,
    },
    lifecycle: {
      idleBilling: "usage_metered",
      pauseRetains: "memory",
      resumeTime:
        "Under a second for the first hour asleep while memory stays in host RAM; a few seconds after memory is saved to disk",
      sessionLimit:
        "A timer defaults to 1 hour and can run from 60 seconds to 30 days or never; at expiry the computer deletes itself by default or can be set to stop and keep its disk",
    },
    pricing: {
      model: ["Pay as you go"],
      freeTier: true,
      pricingUrl: "https://disposable.computer/#pricing",
      verifiedAt: "2026-12-17",
      costSummary:
        "Per-minute billing from a prepaid USD balance topped up from $5: $0.0035 per vCPU-hour, $0.002 per GB memory-hour and $0.0001 per GB disk-hour. Small (1 vCPU, 2 GB, 20 GB) is $0.0095/h, medium (2 vCPU, 4 GB, 40 GB) $0.019/h, large (4 vCPU, 8 GB, 80 GB) $0.038/h and xlarge (8 vCPU, 16 GB, 100 GB) $0.076/h. A desktop or browser screen costs nothing extra; a stopped computer pays for disk only and a paused one pays disk plus saved memory at the disk rate. Saving a card once adds $5.00 trial credit; before the first payment an account is limited to 2 computers up to 2 vCPU, 4 GB memory and 40 GB disk, with public ports, websites, embeds, upload links, shared previews and API live-screen or terminal links closed. There are no plans, seats or monthly fees and internet egress is listed at $0.00 per GB.",
      billingUnit: "per minute from a prepaid balance",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu:
        "8 vCPUs per computer (1 to 8 configurable); 5 computers and 150 GB total disk per account by default",
      maxRam: "16 GB per computer (1 to 16 GB configurable)",
      storageLimit:
        "100 GB SSD per computer (10 to 100 GB configurable); 150 GB total disk per account by default",
      bootTime:
        "A create is usually running in under a second when a paused computer of the same image is waiting, otherwise it boots in a few seconds; wait=true holds the API answer up to 45 seconds",
      networkIsolation:
        "Each computer runs in its own VM on its own network slice, with outbound mail and Windows file-sharing ports and common mining ports closed; an exit-server-enforced allowed_hosts list of up to 64 hostnames limits internet egress, and lockdown cuts all network access except commands, files, screen and terminal; private networks run over a second NIC at up to 1 Gbit/s; each computer gets up to 100 Mbit/s down and 30 Mbit/s up",
      operatingSystems: ["Linux"],
    },
    overview:
      "Disposable Computer sells short-lived Linux virtual machines made to be created and discarded by agents. One REST call or MCP tool creates a computer with the requested size, image and time to live; API and MCP cover commands, file transfer, screenshots, mouse and keyboard input, screen text recognition, live screen streaming with H.264 video, screen recording, ports, previews, domains, private networks, upload links, schedules and webhooks. Four images are documented: a base Ubuntu 26.04 machine with Node.js, Python, Rust, git and build tools, a desktop image with Firefox, a browser image with Chromium and CDP, and a coding image with Claude Code, Codex, Gemini CLI, opencode and Pi installed. Computers pause themselves after 15 idle minutes by default and keep their saved memory, wake on the next API call or visit to anything they serve, and can be duplicated disk-only in about a second or with running memory in 10 to 25 seconds. Egress is controlled by an allowed-hosts list and a lockdown endpoint, and a secrets mechanism substitutes placeholders at an exit server for HTTPS requests to exact hosts. Billing is per minute from a prepaid balance at $0.0035 per vCPU-hour, $0.002 per GB memory-hour and $0.0001 per GB disk-hour, with a 5-computer, 150 GB default account limit and no backups.",
    keyFeatures: [
      "One VM per computer with Ubuntu 26.04, root access, its own disk and network slice",
      "REST API with OpenAPI 3.1 at /api/v1/openapi.json and MCP server at /api/mcp",
      "Per-minute billing, no plans or seats: $0.0035/vCPU-h, $0.002/GB RAM-h, $0.0001/GB disk-h",
      "Small computer from $0.0095/h and medium from $0.019/h; $5 minimum top-up and $5 trial credit",
      "Images for headless coding, Firefox desktop, Chromium with CDP, or preinstalled coding agents",
      "Default 15-minute idle pause keeping memory; wake under a second in the first hour, a few seconds after",
      "Duplicate a running or paused computer with its memory in 10 to 25 seconds, or disk-only in about a second",
      "Timer defaults to 1 hour and can delete or stop the computer, up to 30 days or never",
      "Egress allowed-hosts list (64 hosts), lockdown, secrets relay and private networks up to 1 Gbit/s",
      "Desktop and browser computers support screenshots, OCR screen text, live streaming, input and MP4 recording",
      "Webhooks for computer and schedule events with HMAC-SHA256 signatures",
      "Limits: up to 8 vCPU, 16 GB RAM and 100 GB disk per computer; 5 computers and 150 GB disk per account by default",
    ],
    sampleCode: {
      language: "bash",
      filename: "disposable-computer.sh",
      code: `curl https://disposable.computer/api/v1/computers \\
    -H "Authorization: Bearer $DC_API_KEY" \\
    -H "Content-Type: application/json" \\
    -d '{"size": "medium", "ttl_seconds": 3600, "wait": true}'
  
  curl https://disposable.computer/api/v1/computers/$COMPUTER_ID/exec \\
    -H "Authorization: Bearer $DC_API_KEY" \\
    -H "Content-Type: application/json" \\
    -d '{"command": "uname -a"}'
  
  curl -X DELETE https://disposable.computer/api/v1/computers/$COMPUTER_ID \\
    -H "Authorization: Bearer $DC_API_KEY"`,
    },
    openSource: false,
    featured: false,
    rating: 3.7,
    status: "active",
    alternatives: ["e2b", "daytona", "runloop", "flyio-sprites"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "desktop-environments-guide",
      "egress-and-credential-isolation",
      "idle-bill-guide",
    ],
    createdAt: "2026-12-17",
    updatedAt: "2026-12-17",
  },
  {
    id: "bruny",
    slug: "bruny",
    name: "Bruny",
    description:
      "Beta per-second billed Debian 13 Linux machines for coding agents, with a browser desktop, persistent terminal session, proxied SSH, pause with memory and disk retained, tokenized public links and an E2B-compatible API subset.",
    logo: "BR",
    logoBg: "#15132E",
    logoTextColor: "#F6F3EC",
    website: "https://bruny.dev",
    documentation: "https://docs.bruny.dev/",
    productType: "commercial_saas",
    categories: ["Cloud Computer", "AI Agent Sandbox", "Cloud Desktop"],
    runtime: {
      other: [
        "Linux virtual machine (Debian 13 with a Linux desktop); the hypervisor is not named in the published docs",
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
      resumeTime: "Not published; the docs say a resume or auto-wake waits a few seconds",
      sessionLimit:
        "Dashboard and CLI machines have no timeout; E2B API sandboxes take a 1 to 86,400 second timeout (300 by default) and a running sandbox is deleted at its timeout while a paused sandbox is kept until killed",
    },
    pricing: {
      model: ["Free Tier", "Pay as you go", "Subscription", "Enterprise"],
      freeTier: true,
      pricingUrl: "https://bruny.dev/#pricing",
      verifiedAt: "2026-12-17",
      costSummary:
        "Billed by the second while a machine runs, rounded up to a whole second; a paused machine keeps its memory and disk and is not charged. Machine rates per hour: Tiny (2 GB, 1 vCPU) $0.018, Small (4 GB, 2 vCPU) $0.033, Medium (8 GB, 4 vCPU) $0.072, Large (16 GB, 8 vCPU) $0.168; X-Large (32 GB, 16 vCPU) is listed as coming soon with its price to come. Trial is free plus usage: personal accounts get $1 in credit, enough for about 30 hours on a Small machine (Google sign-ups get it immediately; email sign-ups get it after saving a card at no charge; organization accounts never), with up to 3 machines at once. Work is $20/month including $25 of usage, up to 25 machines at once and spending caps per team and per agent; overage is billed by the second. Company is custom committed usage with a choice of region, single sign-on and setup help. Every plan has a hard spending cap; a machine starts only when the balance covers its first hour, and if credit runs out running machines are paused rather than deleted.",
      billingUnit: "per second while a machine runs; monthly plan includes usage credit",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "16 vCPU (X-Large, listed as coming soon); 8 vCPU on the largest available size",
      maxRam: "32 GB (X-Large, listed as coming soon); 16 GB on the largest available size",
      storageLimit:
        "Not published; each machine has a disk of its own, and the E2B API example reports diskSizeMB 20480 for a 1 vCPU / 2,048 MB machine",
      bootTime:
        "Not published; an E2B API create answers when a sandbox is running, usually within a few seconds",
      networkIsolation:
        "Not fully published. A machine's ports are not opened to the internet; SSH and the terminal go through Bruny, and a port can be exposed through a tokenized HTTPS public link (up to 10 per machine). The E2B-compatible API refuses network and allow_internet_access parameters and exposes no egress allowlist; the homepage advertises setting boundaries on what each agent can reach, but the published docs do not describe the mechanism.",
      operatingSystems: ["Debian 13 with a Linux desktop"],
    },
    overview:
      "Bruny rents small Linux computers for AI agents, one machine per agent, and is explicitly in beta. Each machine is Debian 13 with a desktop and its own disk, created from the dashboard, the `bruny` CLI or a JSON API at app.bruny.dev/v1, and controlled from regions such as Kuala Lumpur (kul1) and Singapore. A machine has a persistent terminal session that survives closing the tab, a desktop viewable in a browser tab, proxied SSH with generated OpenSSH config for VS Code or Cursor Remote-SSH, push and pull file copying, and tokenized public links for HTTP and WebSockets. Claude Code, Codex, pi and the Antigravity CLI are installed on new machines and can be signed in once under Agents so every new machine starts authenticated; starter packages install toolchains for Laravel, TypeScript/JavaScript, Java, motion graphics or marketing. Paid Work machines auto-pause after an idle time of 10 to 60 minutes (30 by default) with auto-wake, keeping memory and disk, and a paused machine is not charged; Trial machines cannot auto-pause. The API also serves the core of E2B's API at /e2b-api with envd 0.12.1, so current E2B Python and TypeScript SDKs can create, pause, resume, kill and run commands and files, but custom templates, snapshots, forks, metrics, timeout changes, extra port addresses and network limits are refused or unsupported. Gaps: the docs do not name the hypervisor, publish boot times, describe an egress allowlist or document the homepage's boundary claim, and the site links to Security and About pages that currently return 404.",
    keyFeatures: [
      "Debian 13 Linux machine with a browser-viewable desktop and persistent terminal session",
      "Billed per second while running; paused machines keep memory and disk and are not charged",
      "Auto-pause after 10 to 60 minutes idle (default 30) with auto-wake; disabled on Trial",
      "Dashboard, `bruny` CLI, JSON API at app.bruny.dev/v1 and an E2B-compatible API subset",
      "Claude Code, Codex, pi and Antigravity CLI preinstalled with saved sign-ins from Agents",
      "OpenSSH and VS Code Remote-SSH through `bruny ssh-config`, with no open port on the machine",
      "Tokenized HTTPS public links for ports, up to 10 per machine",
      "Regions such as Kuala Lumpur (kul1) and Singapore, fixed when the machine is created",
      "Hard monthly spending caps per team or per agent",
      "No custom templates, snapshots, forks or egress limits on the E2B-compatible API",
    ],
    sampleCode: {
      language: "bash",
      filename: "bruny.sh",
      code: `curl -fsSL https://bruny.dev/install | sh
bruny login
bruny create my-box --size small
bruny ssh my-box
bruny pause my-box`,
    },
    openSource: false,
    featured: false,
    rating: 3.4,
    status: "beta",
    sdkLanguages: ["Python", "TypeScript"],
    alternatives: ["e2b", "exe", "morph"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "e2b-vs-daytona", "idle-bill-guide"],
    createdAt: "2026-12-17",
    updatedAt: "2026-12-17",
  },
  {
    id: "teenytiny",
    slug: "teenytiny",
    name: "teenytiny",
    description:
      "Beta subscription cloud Linux VMs, created from a browser, CLI or HTTP API, with Debian sandbox, XFCE desktop and Hermes agent images, disk checkpoints and images, SSH access, host-list network policy and guarded secrets.",
    logo: "TT",
    logoBg: "#141413",
    logoTextColor: "#F7F7F5",
    website: "https://teenytiny.computer/",
    documentation: "https://teenytiny.computer/docs",
    productType: "commercial_saas",
    categories: ["Cloud Computer", "AI Agent Sandbox", "Cloud Desktop"],
    runtime: {
      other: [
        "Linux VM in the cloud; the hypervisor is not named in the published docs",
        "Custom VMs run the teenytiny agent (/sbin/teenytiny-agent) as PID 1",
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
      browser: false,
      egressControl: true,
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
        "Not published; the docs say a VM starts in seconds while the homepage says milliseconds",
      sessionLimit:
        "1 hour by default; adjustable with --timeout (30m, 3h, 2d or never); a hermes image VM stops only when stopped; an ephemeral VM can also be stopped by teenytiny at any time",
    },
    pricing: {
      model: ["Subscription"],
      freeTier: false,
      pricingUrl: "https://teenytiny.computer/docs#billing",
      verifiedAt: "2026-12-17",
      costSummary:
        "Monthly subscription per workspace, with any number of members and one plan per workspace: Hobby $15/month (4 CPUs, 4 GB memory, 50 GB disk, 10 checkpoints, 320 ephemeral hours), Pro $30/month (8 CPUs, 8 GB, 100 GB, 20 checkpoints, 640 ephemeral hours), Scale $60/month (16 CPUs, 16 GB, 200 GB, 40 checkpoints, 1,280 ephemeral hours). CPUs and memory count only for running VMs; disk counts for all VMs including stopped ones; checkpoints and images count against the plan, except the automatic checkpoint saved by a stop; ephemeral hours are consumed only by ephemeral VMs, at 1 hour per hour for mini, 4 hours for micro, 15 minutes for small, 7.5 minutes for medium and 3.75 minutes for large. Unused ephemeral hours do not roll over. After a cancel the plan stays to the end of the paid month, then VMs stop and their files stay for 30 days; a failed payment gives 72 more hours.",
      billingUnit: "per workspace per month",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "16 vCPU (large); custom sizes as cpu:memory_gb:disk_gb are accepted",
      maxRam: "16 GB (large); custom sizes are accepted",
      storageLimit:
        "5 to 80 GB root disk by size (micro 5 GB, mini 10 GB, small 20 GB, medium 40 GB, large 80 GB), plus a 10 GB /scratch disk that is emptied on each start and does not count in the plan",
      bootTime:
        "Homepage claims Linux VMs that start in milliseconds; the docs say a VM starts in seconds and that a built custom image starts in seconds after its first build",
      networkIsolation:
        "Per-VM network policy set to open, closed or a comma-separated allowlist of hosts, wildcards, host:port entries, CIDR ranges and package groups (@pip, @npm, @apt, @github); IPv4 only. A VM cannot reach 169.254.169.254, teenytiny's own hosts or other VMs. Guarded secrets stay out of the VM and are injected only into HTTPS requests to listed hosts, with requests to other hosts blocked. Private ports require a signed-in workspace member or owner; public ports are opt-in with :public, and private ports reject cross-site WebSocket or POST requests.",
      operatingSystems: [
        "Debian Linux (base image with apt)",
        "sandbox image adds Python, Node.js, Bun, Rust, compilers and Git",
        "desktop image adds XFCE and Chromium",
      ],
    },
    overview:
      "teenytiny sells subscription Linux VMs in the cloud, in beta, usable from a browser dashboard, a macOS/Linux CLI (`teenytiny`, short name `tt`), SSH or an HTTP API at api.teenytiny.computer/v1/vms. Four stock images cover clean Debian (base), build and agent tooling (sandbox), a desktop with XFCE and Chromium, and an always-on Hermes Agent by Nous Research; own disks, named images, disk checkpoints and custom VMs built from public Git Dockerfiles or container images are supported, without memory snapshots. Sizes range from micro (0.25 CPU, 256 MB, 5 GB) to large (16 CPU, 16 GB, 80 GB), plus custom cpu:memory:disk sizes, and a plan pools the workspace's CPUs and memory across running VMs while disk and checkpoints count even when stopped. A default 1-hour timeout stops VMs automatically and preserves their files and the last disk checkpoint; ephemeral VMs keep nothing after a stop and draw on monthly ephemeral hours instead of the plan pool. Networking is first-class: open/closed/host-list egress policy, guarded secrets injected only into requests to listed hosts, private HTTPS port addresses with optional public exposure, port forwarding, services and SSH/Remote-SSH on <vm>.teenytiny.dev. Workspaces add viewer, member and owner roles. Gaps: the hypervisor and resume latency are not published; there is no first-party SDK or MCP server; checkpoints capture the disk only; the homepage's millisecond claim is not stated in the docs; and there is no documented free tier.",
    keyFeatures: [
      "Linux VM sizes from micro (0.25 CPU, 256 MB, 5 GB) to large (16 CPU, 16 GB, 80 GB), plus custom cpu:memory:disk sizes",
      "Images: base (Debian), sandbox (build/agent toolchain), desktop (XFCE and Chromium), hermes (Hermes Agent)",
      "Browser dashboard, terminal, SSH (<vm>.teenytiny.dev), VS Code Remote-SSH, scp and rsync",
      "Disk checkpoints and named images; import public container images or Git Dockerfiles as custom VMs",
      "Network policy open, closed or host/CIDR allowlist; guarded secrets injected only to listed hosts",
      "Private and public HTTPS port addresses, port forwarding and services",
      "Timeout from 30m to never (1 hour default), ephemeral VMs with monthly hours, workspaces with roles",
      "HTTP API at api.teenytiny.computer/v1/vms and macOS/Linux CLI (teenytiny, tt)",
    ],
    sampleCode: {
      language: "bash",
      filename: "teenytiny.sh",
      code: `curl -fsSL https://teenytiny.computer/install.sh | sh
teenytiny vm create --name api --image sandbox --size mini
teenytiny vm exec api -- python3 --version
teenytiny vm shell api
teenytiny vm delete api --yes`,
    },
    openSource: false,
    featured: false,
    rating: 3.2,
    status: "beta",
    alternatives: ["e2b", "exe", "daytona"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "desktop-environments-guide",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-17",
    updatedAt: "2026-12-17",
  },
  {
    id: "bead",
    slug: "bead",
    name: "bead",
    description:
      "Prepaid-credit Firecracker microVMs for AI agents with an E2B-compatible API at api.bead.run, live forks, memory-preserving pause and snapshots, nested KVM, cloud Git worktrees, swarms, CI runners, a CLI and MCP servers.",
    logo: "BD",
    logoBg: "#141413",
    logoTextColor: "#F4F1EA",
    website: "https://bead.run",
    documentation: "https://docs.bead.run/",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "MicroVM", "Cloud Computer"],
    runtime: {
      firecracker: true,
      docker: false,
      gvisor: false,
      other: [
        "Nested KVM available inside a microVM on request (--nested-kvm)",
        "Docker Engine with Buildx and Compose starts on first use in GitHub Actions runner machines",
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
      webhook: true,
    },
    lifecycle: {
      idleBilling: "usage_metered",
      pauseRetains: "memory",
      resumeTime:
        "Not published; the docs say a wake takes some time and advise keeping a machine running if an immediate answer is needed",
      sessionLimit:
        "Default 300 seconds; the deadline can be moved with bead timeout; restores and forks take 1 to 86,400 seconds (24 hours); an auto-pause machine stays paused, paying storage, until woken or deleted",
    },
    pricing: {
      model: ["Pay as you go"],
      freeTier: true,
      pricingUrl: "https://bead.run/pricing",
      verifiedAt: "2026-12-17",
      costSummary:
        "Prepaid USD credit only; no plans, subscriptions or monthly fees, top-ups from $0.50 to $100.00 at a time. Busy CPU is $0.0045 per vCPU-hour measured in microseconds, configured memory is $0.0035 per GiB-hour while running, and kept storage is $0.06 per GiB-month (730 hours) measured in byte-milliseconds; there is no minimum billable duration. Idle CPU is free; a paused machine and a snapshot pay storage only (disk plus memory checkpoint). Tariff competitive-2026-11-14, effective 2026-11-14. Size rates per hour, idle CPU to all vCPUs busy (vCPU / memory / usable disk): xs 1 / 2 GiB / 20 GiB $0.007 to $0.0115; small 2 / 4 GiB / 40 GiB $0.014 to $0.023; medium 4 / 8 GiB / 40 GiB $0.028 to $0.046; large 8 / 16 GiB / 80 GiB $0.056 to $0.092; xlarge 16 / 32 GiB / 160 GiB $0.112 to $0.184. A new organization can claim one free trial of $100 credit for 30 days on xs and small machines with at most 2 running at once, no card; $20 of own top-ups lifts both limits. GitHub Actions runner rates: bead-small $0.003/min, bead (medium) $0.006/min, bead-large $0.012/min, bead-xlarge $0.024/min.",
      billingUnit:
        "metered per busy vCPU-hour, configured GiB-hour and retained GiB-month; charged from prepaid USD credit",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "16 vCPU (xlarge)",
      maxRam: "32 GiB (xlarge)",
      storageLimit:
        "20 to 160 GiB usable disk by size (xs 20, small 40, medium 40, large 80, xlarge 160 GiB); kept bytes are billed at $0.06 per GiB-month",
      bootTime:
        "250 ms median (p50) create to first command, 331 ms p95 over 100 samples, measured by bead with the open-source sandbox-bench harness",
      networkIsolation:
        "IPv4 internet access on by default; at create a machine can turn it off or set allowOut and denyOut CIDR lists (up to 256 entries each, allowOut wins), with DNS blocked when internet access is off. Per-host HTTPS request-header transforms can inject credentials outside the machine. Domain allowlists and egressProxy are not offered. Machines are blocked from bead's own endpoints; inbound traffic arrives only through tokenized port URLs or an organization private network. Nested KVM is available per machine.",
      operatingSystems: [
        "Linux; the base template is Debian (with Rust, Node.js, Python, git and build-essential per the CI runner documentation)",
        "Custom templates from Debian 12, Debian 13 or Ubuntu 24.04 container images",
      ],
    },
    overview:
      "bead sells cloud Linux machines for AI agents as Firecracker microVMs, billed from prepaid USD credit with no plans or monthly fees. Machines are driven by the official E2B JavaScript and Python SDKs pointed at E2B_DOMAIN=bead.run, by an E2B-compatible HTTP API at api.bead.run, by the `bead` CLI or by MCP (hosted at /mcp or the local bead-mcp server). The defining operations are full-state: a pause writes memory to disk and keeps files and running processes (a wake takes some time); snapshots capture disk, memory and device state; a fork copies a running machine with its processes intact; and auto-pause with idle timeout and auto-resume turns a machine off when unused while keeping only storage billing. Idle CPU is free while a machine runs but configured memory keeps billing until it pauses. Five sizes run from 1 vCPU / 2 GiB (xs) to 16 vCPU / 32 GiB (xlarge), nested KVM can run inner VMs, network controls cover IPv4 allow/deny lists and per-host HTTPS header injection, and lifecycle webhooks and events are signed and cursor-paged. Higher-level tooling includes cloud Git worktrees, detached agent runs, command swarms, snapshot templates, GitHub Actions runners, and Claude Code and Codex sessions with connected coding subscriptions. The vendor's benchmark publishes 250 ms p50 create-to-first-command. Gaps: the homepage advertises desktop and browser machines but the documentation index only covers the Linux base image, templates and remote Orca desktops; no GPU option, domain allowlist or self-hosted/BYOC deployment is documented; and the product source is not public.",
    keyFeatures: [
      "Firecracker microVM per machine, driven by official E2B JavaScript and Python SDKs",
      "Pause keeps disk, memory and running processes; paused machines and snapshots pay storage only",
      "Live fork of a running machine with processes intact, plus disk+memory snapshots and restore",
      "Auto-pause at a deadline or after an idle timeout (300 to 86,400 s) with auto-resume",
      "Sizes from 1 vCPU / 2 GiB / 20 GiB to 16 vCPU / 32 GiB / 160 GiB",
      "Nested KVM inside a machine on request",
      "IPv4 allow/deny egress lists, internet-off mode and per-host HTTPS header transforms",
      "CLI, HTTP API, hosted and local MCP servers, lifecycle events and signed webhooks",
      "Cloud Git worktrees, command swarms, snapshot templates and GitHub Actions runners",
      "Claude Code and Codex support with connected coding subscriptions",
    ],
    sampleCode: {
      language: "bash",
      filename: "bead.sh",
      code: `curl -fsSL https://bead.run/install.sh | bash
bead enroll
bead trial
id=$(bead create --size small --timeout 1800)
bead exec "$id" -- uname -a
bead fork "$id"
bead pause "$id"
bead kill "$id"`,
    },
    openSource: false,
    featured: false,
    rating: 3.8,
    status: "active",
    sdkLanguages: ["Python", "TypeScript"],
    alternatives: ["e2b", "daytona", "modal"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "firecracker-vs-docker-vs-gvisor",
      "e2b-vs-daytona",
      "idle-bill-guide",
    ],
    createdAt: "2026-12-17",
    updatedAt: "2026-12-17",
  },
  {
    id: "autosana-sandboxes",
    slug: "autosana-sandboxes",
    name: "Autosana Sandboxes",
    description:
      "Cloud iOS Simulators, Android Emulators, real iPhone and Android devices, and Chrome, Chromium or Edge browsers that a coding agent drives with the autosana CLI, with live watch and replay, saved device images and per-second device-time billing.",
    logo: "AS",
    logoBg: "#0B1220",
    logoTextColor: "#F97316",
    website: "https://autosana.ai/sandboxes",
    documentation: "https://docs.autosana.ai/sandboxes",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Mobile", "Browser Sandbox"],
    runtime: {
      firecracker: null,
      docker: null,
      gvisor: null,
      other: [
        "Managed cloud iOS Simulators, Android Emulators, real iPhone and Android devices, and Chrome, Chromium or Edge browsers; the host and virtualization stack is not published",
        "A sandbox starts with a chosen device model and OS version (latest by default), an optional device image, workspace environment variables and pre-granted app permissions; sandbox lifecycle is driven through the autosana CLI or dashboard rather than a VM or container API",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: false,
    },
    capabilities: {
      persistent: false,
      snapshot: true,
      fork: false,
      gpu: false,
      desktop: false,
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
    lifecycle: {
      idleBilling: "wall_clock",
      pauseRetains: "none",
      resumeTime: "Not published",
      sessionLimit:
        "A sandbox ends 30 minutes after its last command and lasts at most 12 hours; autosana sandbox extend 1h holds it longer, and real devices have shorter idle and total limits.",
    },
    pricing: {
      model: ["Free Tier", "Pay as you go", "Subscription", "Enterprise"],
      freeTier: true,
      pricingUrl: "https://autosana.ai/pricing",
      verifiedAt: "2026-12-17",
      billingUnit:
        "Per device-minute, billed by the second: browser $0.03, Android emulator $0.09, iOS simulator $0.09, real phone $0.27; sandbox commands are free",
      transparency: "official_verified",
      costSummary:
        "Starter costs $0 with $25 a month in plan credit ($100 a month with a saved card, once per company), then prepaid funds or auto-reload; a sandbox needs $0.50 available to start and open sandboxes end when the balance runs out. Team is $500 a month with $650 a month in plan credit and card billing past credit; Enterprise is custom and billed by invoice. Device time is charged from when the sandbox is ready until it ends, at $0.03/min for browsers, $0.09/min for Android emulators and iOS simulators and $0.27/min for real phones (billed by the second); sandbox commands are free. Starter includes 3 browser, 2 Android emulator and 2 iOS simulator devices at once and no real phones; Team includes 50 browsers, 16 Android emulators, 16 iOS simulators and 5 real phones.",
    },
    techSpecs: {
      maxVcpu: "Not published: managed cloud devices and browsers rather than configurable VMs",
      maxRam: "Not published",
      storageLimit:
        "No fixed sandbox disk size published; Android emulator and web sandboxes can be saved as versioned device images that later runs start from",
      bootTime: "Not published",
      networkIsolation: "Not published",
      operatingSystems: ["iOS", "Android"],
    },
    overview:
      "Autosana is an AI end-to-end testing platform for mobile apps and websites, and Sandboxes is its standalone cloud-device product: a sandbox is a cloud iOS Simulator, Android Emulator, real iPhone or Android device, or Chrome, Chromium or Edge browser that a coding agent drives through the autosana CLI. The agent starts a sandbox with a device model and OS version or a saved device image, uploads a .app/.zip, .ipa or .apk build or opens a URL, then acts through commands such as tap, swipe, type, scroll, open, launch, look, forward and web click, with each step saving a screenshot and optional description. Logs, network failures (iOS Simulator only), per-step memory/CPU and thermal metrics, and up to five-minute screen recordings are captured; people can watch live, take over the device or browser, extend it, or replay steps after it ends. Sandboxes end 30 minutes after their last command and at most 12 hours after start, with idle and total limits shorter on real devices; device time is billed by the second from ready until end while commands are free. Android emulator and web sandboxes can be saved from a live session as device images to reuse apps, sign-ins and extensions on fresh copies. The public REST API lists a workspace's sandboxes, while lifecycle commands are exposed through the CLI; an MCP server exists for test, flow and documentation management but its documented tools do not include sandbox control.",
    keyFeatures: [
      "Cloud iOS Simulators, Android Emulators and real iPhone/Android devices",
      "Cloud Chrome, Chromium or Edge browsers with extensions and tabs",
      "Coding-agent CLI (autosana sandbox start/look/tap/type/web/open/forward/video)",
      "Live watch, human takeover and step-by-step replay with screenshots and video",
      "Device images saved from live Android emulator and web sandboxes",
      "App logs, iOS Simulator failed-request network log and per-step performance",
      "Launch env vars, stored-secret typing and pre-granted app permissions",
      "Port forwarding to a local dev server, Metro or Flutter hot reload",
      "12-hour maximum session, 30-minute idle end and 1-hour extend",
      "Per-second device-time billing with browser, emulator/simulator and real-phone rates",
    ],
    sampleCode: {
      language: "bash",
      filename: "autosana-sandbox.sh",
      code: `curl -fsSL https://get.autosana.ai | sh
cd path/to/your-project
autosana login

# lease a device, install the app and drive it from the agent
autosana sandbox start --platform ios --upload MyApp.zip
autosana sandbox look
autosana sandbox end`,
    },
    openSource: false,
    featured: false,
    rating: 3.8,
    status: "active",
    alternatives: ["appetize", "browserstack", "lambdatest"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "mobile-sandboxes-guide"],
    createdAt: "2026-12-17",
    updatedAt: "2026-12-17",
  },
  {
    id: "anclav",
    slug: "anclav",
    name: "anclav",
    description:
      "Open-source (AGPL-3.0-only) private Linux microVM workspaces for coding agents on macOS Apple Silicon and Linux KVM: ~0.5 s cold boots, a fail-closed network exit per profile, a built-in Camoufox browser, RAM-only secrets and a host MCP bridge.",
    logo: "AN",
    logoBg: "#111827",
    logoTextColor: "#F97316",
    website: "https://anclav.sh",
    documentation: "https://docs.anclav.sh",
    github: "https://github.com/anclav-dev/anclav",
    githubStars: 38,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "MicroVM", "Self-hosted", "Browser Sandbox"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Each local profile runs in its own anclav-vmm process linked against a patched libkrun runtime: Apple Hypervisor.framework on macOS 15+ Apple Silicon and native KVM (/dev/kvm) on Linux x86_64 and arm64",
        "Every profile boots its own Debian 13 (trixie) kernel and ext4 rootfs with zero host filesystem mounts and vsock-only host contact; remote KVM microVMs or Direct VPS mode (1 VPS = 1 profile, no KVM) run the same profiles on Linux servers",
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
      mobile: false,
      browser: true,
      egressControl: true,
      autoSleep: true,
      api: false,
      sdk: false,
      cli: true,
      mcp: true,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "disk",
      resumeTime:
        "~0.5 s cold boot per profile on Apple Silicon or Linux KVM (documented; the site's example output shows 0.48 s); no separate pause-resume latency is published",
      sessionLimit:
        "Named profiles persist until stopped; a profile idle for 1800 s with no active SSH, browser view or task auto-stops. Disposable anclav run microVMs auto-delete on exit or an optional --ttl unless --keep is set.",
    },
    pricing: {
      model: ["Free Tier", "Enterprise"],
      freeTier: true,
      pricingUrl: "https://anclav.sh/pricing/",
      verifiedAt: "2026-12-17",
      billingUnit: "local machine or self-hosted Linux server; commercial licence by quote",
      transparency: "official_verified",
      costSummary:
        "Free and open source under AGPL-3.0-only for local and self-hosted use, with no account, paywall or app telemetry: the cost is the Mac or Linux host you run it on. A dual commercial licence, team rollouts and network-policy consulting are offered by quote; no hosted SaaS rate card is published.",
    },
    techSpecs: {
      maxVcpu: "8 vCPU (auto-scale range 1–8, default 4, minimum 1)",
      maxRam: "16 GiB (auto-scale range 1–16 GiB, default 4096 MiB, minimum 512 MiB)",
      storageLimit:
        "256 GiB virtual disk cap (auto-scale range 16–256 GiB, default 64 GiB sparse and auto-trimmed, minimum 8 GiB); optional AES-256 encrypted disk and encrypted .anclav bundles",
      bootTime:
        "~0.5 s cold boot per profile on Apple Silicon or Linux KVM (documented; the site's sample output shows 0.48 s)",
      networkIsolation:
        "Each VM routes through a userspace smoltcp TCP/IP stack inside anclav-vmm with no host bridge or host firewall rules, IPv6 disabled, LAN and localhost dropped, Fake-IP DNS and telemetry blocking. Seven fail-closed exits (offline, system, Tor, HTTP CONNECT, SOCKS5, SSH, WireGuard) halt traffic on drop with no host fallback, with optional ExitPin; SSH runs over virtio-vsock with zero listening TCP ports.",
      operatingSystems: ["Linux", "macOS", "Debian 13 (guest)"],
    },
    overview:
      "anclav gives each coding-agent profile its own hardware-virtualized Debian 13 microVM on Apple Silicon macOS or Linux KVM, with ~0.5 s cold boots and roughly 79 MiB per idle profile from copy-on-write disks and 16 KiB page reclaim. Profiles persist across sessions and can be AES-256 encrypted, snapshotted or cloned; disposable anclav run sessions sync a directory and auto-delete on exit or TTL. The guest gets no host mounts and no listening TCP ports: SSH and editors connect over virtio-vsock, code syncs two-way with BLAKE3 while risky .git/hooks, .mcp.json and editor tasks wait for review, and secrets are delivered from a host vault into guest RAM so API keys stay off guest disk. Networking is a per-VM userspace smoltcp stack with seven fail-closed exit modes, pinned exits, Fake-IP DNS and telemetry filtering; if a tunnel drops, traffic halts with zero fallback to the host. A built-in Camoufox browser runs on the profile's own network with per-profile device identity, subscription logins and host-side 2FA autofill, and can be driven by host MCP clients over native RFB/X11 without WebDriver or CDP. The same profiles can run 24/7 on a remote Linux VPS in KVM microVM mode or Direct VPS mode, and the CLI and desktop app ship as AGPL-3.0-only source with a dual commercial licence available. Current release is v0.3.7 (2026-12-16).",
    keyFeatures: [
      "One Debian 13 microVM per profile with ~0.5 s cold boot and ~79 MiB idle footprint",
      "Patched libkrun on Apple Hypervisor.framework and native Linux KVM",
      "Per-profile userspace smoltcp stack with seven fail-closed exit modes",
      "Zero host mounts, vsock-only SSH and zero guest listening TCP ports",
      "AES-256 encrypted disks, APFS CoW snapshots, clones and .anclav bundles",
      "Built-in Camoufox browser with per-profile identity and Session Transfer v2",
      "0 B API keys on guest disk via host vault and per-profile TOTP vault",
      "2-way BLAKE3 project sync with review queue for .git/hooks and .mcp.json",
      "Host MCP server with 7 tools and opt-in RFB/X11 browser control",
      "Remote KVM microVMs, Direct VPS mode and Thin Client; AGPL-3.0-only + commercial",
      "Idle auto-stop after 1800 s; disposable run sessions with TTL",
    ],
    sampleCode: {
      language: "bash",
      filename: "anclav-quickstart.sh",
      code: `curl -fsSL https://anclav.sh/install.sh | sh

anclav new work --encrypted
anclav set work --exit wireguard:work.conf --exit-pin country
anclav start work && anclav probe work
anclav ssh work`,
    },
    openSource: true,
    featured: false,
    rating: 3.9,
    status: "active",
    alternatives: ["sandswap", "e2b", "microsandbox", "instabox"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "self-hosted-vs-cloud",
      "egress-and-credential-isolation",
      "sandbox-escapes-guide",
    ],
    createdAt: "2026-12-17",
    updatedAt: "2026-12-17",
  },
  {
    id: "felucca",
    slug: "felucca",
    name: "Felucca",
    description:
      "MIT-licensed self-hosted Firecracker microVM platform for AI workloads: a Go control plane and Rust node agent with snapshot sleep/wake, copy-on-write fork, warm pools, tenant-isolated nftables networking, usage metering and a TypeScript SDK.",
    logo: "FE",
    logoBg: "#0F172A",
    logoTextColor: "#38BDF8",
    website: "https://github.com/Sodoko-dev/felucca",
    documentation: "https://github.com/Sodoko-dev/felucca/tree/main/docs",
    github: "https://github.com/Sodoko-dev/felucca",
    githubStars: 2,
    productType: "open_source_tool",
    categories: ["AI Agent Sandbox", "MicroVM", "Self-hosted"],
    runtime: {
      firecracker: true,
      docker: false,
      gvisor: false,
      other: [
        "feluccad (Go) is the REST control plane and scheduler; one felucca-agent (Rust) per worker spawns one Firecracker process per running sandbox and drives its unix-socket REST API",
        "felucca-guest (Rust) runs in the Ubuntu base rootfs on vsock port 52 for buffered and streaming exec and fork re-IP/re-MAC; warm pools hold paused Firecracker VMs per template and a gateway handles ingress and auto-wake",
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
      autoSleep: true,
      api: true,
      sdk: true,
      cli: false,
      mcp: false,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
      pauseRetains: "memory",
      resumeTime:
        "Snapshot wake p50 75 ms wall-clock (api wake_ms p50 62 ms, n=10) in the project's lab benchmark; docs/ARCHITECTURE.md cites ~70 ms measured on the lab",
      sessionLimit:
        "No hard maximum: tenants and sandboxes can set idle_sleep_s and asleep_delete_s (0 = off), and a 15 s control-plane sweep auto-sleeps idle sandboxes and deletes sleeping ones past their TTL; stop discards a sleeping snapshot.",
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/Sodoko-dev/felucca",
      billingUnit: "self-hosted Linux hosts with KVM",
      transparency: "unverified",
      costSummary:
        "MIT-licensed and self-hosted only: the source is free and no hosted edition, plan or rate card is published, so the cost is the Linux/KVM hardware you provide. Any vendor charge is Pending audit.",
    },
    techSpecs: {
      maxVcpu: "16 vCPU template cap; default warm-pool shape is 1 vCPU",
      maxRam: "32,768 MiB template cap; default warm-pool shape is 256 MiB",
      storageLimit:
        "128 GB per-sandbox disk cap; disk_gb defaults to the image size and per-tenant max_disk_gb quotas are enforced",
      bootTime:
        "Cold boot is a fresh Firecracker InstanceStart with no published cold-boot figure; snapshot wake measured p50 75 ms wall-clock and 62 ms api wake_ms (n=10) in the lab benchmark, with ~70 ms cited in ARCHITECTURE.md",
      networkIsolation:
        "Per-worker bridge felucca0 with a tap per VM, per-tenant nftables isolation, a guest-to-host input fence, per-tap anti-spoofing, bridge L2 and IPv6 fences; optional WireGuard overlay for control-plane and agent traffic, and a gateway that exposes services on node ports.",
      operatingSystems: ["Linux", "Ubuntu (guest rootfs)"],
    },
    overview:
      "Felucca, renamed from Hearth in September 2026, is a self-hosted microVM platform for AI workloads built as two static binaries with no Kubernetes on the control path: a Go control plane, feluccad, that holds tenants, API keys, usage events and templates in SQLite WAL, and a Rust node agent, felucca-agent, that drives Firecracker processes over their unix-socket API. Sandboxes support cold start, pause/resume, snapshot sleep and wake, and copy-on-write fork from a running, paused or sleeping parent; a warm pool of pre-restored VMs serves the default 1 vCPU / 256 MiB shape, and the project's lab benchmark puts snapshot wake at a 75 ms wall-clock p50. A Rust guest agent on vsock provides buffered and streaming exec with timeouts up to 300,000 ms and re-IP/re-MAC on fork. Networking uses a per-worker bridge with a tap per VM and per-tenant nftables isolation, with an optional WireGuard overlay between control plane and agents and a gateway for exposed services and auto-wake. Lifecycle policies can auto-sleep idle sandboxes and delete sleeping ones after a TTL, usage events are meterable per tenant, and a zero-dependency TypeScript SDK wraps the REST API. Deployment is Linux hosts with KVM and a Caddy or nginx TLS proxy; the repository includes a production deployment guide, systemd units, firewall scripts and a conformance suite. The project is lab-verified through v3.1 on Lima VMs, with 104 commits, 2 GitHub stars and no tagged GitHub release.",
    keyFeatures: [
      "Firecracker microVMs with a Go control plane and Rust node agent",
      "No Kubernetes on the control plane; SQLite WAL state and per-tenant API keys",
      "Snapshot sleep and wake with ~70 ms measured wake (75 ms p50 wall-clock benchmark)",
      "Copy-on-write fork from running, paused or sleeping parents",
      "Warm pools of pre-restored 1 vCPU / 256 MiB VMs",
      "Vsock guest agent for buffered/streaming exec and fork re-IP/re-MAC",
      "Per-tenant nftables isolation and optional WireGuard control-plane overlay",
      "Idle auto-sleep and asleep auto-delete policies with a 15 s sweep",
      "REST API, Prometheus metrics and zero-dependency @felucca/sdk (TypeScript)",
      "Templates up to 16 vCPU, 32,768 MiB RAM and 128 GB disk; MIT licensed",
    ],
    sampleCode: {
      language: "bash",
      filename: "felucca-install.sh",
      code: `git clone https://github.com/Sodoko-dev/felucca
cd felucca

# Build feluccad (go/) and felucca-agent (rust/agent/), then on the control-plane host:
sudo bash deploy/install.sh control-plane

# On each worker with /dev/kvm, using the token printed by the control-plane install:
FELUCCA_TOKEN=<fleet-token> FELUCCA_CONTROL_PLANE_IP=<control-plane-ip> \\
  sudo -E bash deploy/install.sh worker

curl -s http://127.0.0.1:8080/healthz`,
    },
    openSource: true,
    featured: false,
    rating: 3.2,
    status: "beta",
    alternatives: ["e2b", "sandswap", "northflank", "firecracker"],
    builtOn: ["firecracker"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "self-hosted-vs-cloud",
      "firecracker-vs-docker-vs-gvisor",
      "idle-bill-guide",
    ],
    createdAt: "2026-12-17",
    updatedAt: "2026-12-17",
  },
  {
    id: "vajra",
    slug: "vajra",
    name: "Vajra",
    description:
      "Linux security layer for CLI coding agents: confines Claude Code, Codex and OpenCode to one project folder with bubblewrap, Landlock, seccomp and a restricted egress proxy. Experimental v0.0.1.",
    logo: "V",
    logoBg: "#080808",
    logoTextColor: "#E7E5E4",
    website: "https://vajra.sh",
    documentation: "https://vajra.sh/docs/overview",
    github: "https://github.com/codekalakaars/vajra",
    githubStars: 0,
    productType: "open_source_tool",
    categories: ["Self-hosted", "AI Agent Sandbox"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "bubblewrap filesystem view built only from allowlisted paths",
        "Landlock kernel file rules read from .vajra.json",
        "seccomp system-call filter refusing escape calls",
        "private network namespace with an egress proxy allowlisting exact host:443 entries",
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
      cli: true,
      mcp: false,
      webhook: false,
    },
    lifecycle: {
      idleBilling: "idle_free",
    },
    pricing: {
      model: ["Free Tier"],
      freeTier: true,
      pricingUrl: "https://github.com/codekalakaars/vajra",
      verifiedAt: "2026-12-17",
      costSummary:
        "Apache-2.0 CLI, installed from npm as @codekalakaars/vajra or built from source. Everything runs on the developer's Linux machine, so there is no vendor rate or paid plan.",
      billingUnit: "not applicable; local open source tool",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "Not documented (local process on the host CPU)",
      maxRam: "Not documented (local process on the host RAM)",
      storageLimit:
        "One project folder; Landlock rules in .vajra.json control read, write, delete and create per path. Outside the project only the chosen agent's state, a per-project package cache and a private temporary directory are writable.",
      bootTime:
        "Not published; each command is wrapped on the host in bubblewrap, Landlock, seccomp and a private network namespace rather than booting a VM.",
      networkIsolation:
        "Private network namespace with no direct route out. Traffic reaches only exact host:443 entries through a host egress proxy that resolves names itself, rejects loopback and private answers and pins a checked address. The balanced default allows the agent's model API and registries detected in the project; every other host is refused and named.",
      operatingSystems: ["Linux"],
    },
    overview:
      "Vajra is a Linux command-line tool that confines one CLI coding agent — Claude Code, OpenCode or Codex — to a single project folder. It stacks four boundaries: a bubblewrap filesystem view built only from allowlisted paths, Landlock rules read from .vajra.json (read, write, delete and create per path), a seccomp filter that refuses escape system calls such as ptrace, mount, namespace changes and terminal injection, and a private network namespace where only exact host:443 entries pass a host egress proxy. Without a policy file, the balanced default keeps the project read-only, allows new files in its root, hides detected secrets and filters the environment, while allowing only the agent's model API and project registries. Each session writes an activity record outside the sandbox — files changed, hosts reached or refused, and optionally commands — and vajra ui can allow a refused host or edit rights for the next start. Vajra refuses to start when a layer cannot be enforced. Version 0.0.1 is experimental; the project states it is a sandbox on the same kernel and user account, not a virtual machine, so kernel exploits and a malicious developer are outside its scope.",
    keyFeatures: [
      "Confines Claude Code, OpenCode and Codex to one project folder",
      "bubblewrap filesystem view built only from allowlisted paths",
      "Landlock per-path read, write, delete and create rules from .vajra.json",
      "seccomp filter refusing ptrace, mount, namespace and terminal-injection calls",
      "Private network namespace with exact host:443 egress allowlist",
      "Default balanced policy: read-only project, root file creation, hidden secrets, filtered environment",
      "Activity record outside the sandbox listing files changed and hosts reached or refused",
      "Local vajra ui dashboard, learn mode and vajra trust policy floor",
      "Refuses to start when any isolation layer cannot be enforced",
      "Experimental v0.0.1, Apache-2.0, Linux kernel 6.2+ with bubblewrap and Node 22+",
    ],
    sampleCode: {
      language: "bash",
      filename: "vajra-quickstart.sh",
      code: `npm install -g @codekalakaars/vajra
vajra doctor
cd /path/to/project
vajra init
vajra claude`,
    },
    openSource: true,
    featured: false,
    rating: 3.3,
    status: "beta",
    alternatives: ["agent-safehouse", "nono", "landrun"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "sandbox-escapes-guide",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-17",
    updatedAt: "2026-12-17",
  },
  {
    id: "runseal",
    slug: "runseal",
    name: "Runseal",
    description:
      "Local sandbox runner for AI agent code and evals that returns a verifiable AER-1 receipt on every run, sealed with Ed25519 and checkable offline; Python and JavaScript in fresh Linux namespaces, not a microVM.",
    logo: "RS",
    logoBg: "#1A2938",
    logoTextColor: "#3EF2B2",
    website: "https://runseal.tech",
    documentation: "https://runseal.tech/docs/",
    github: "https://github.com/zambodotdev/runseal",
    githubStars: 0,
    productType: "open_source_tool",
    categories: ["Self-hosted", "AI Agent Sandbox", "Code Execution"],
    runtime: {
      firecracker: false,
      docker: false,
      gvisor: false,
      other: [
        "Local process isolation: Python and JavaScript run in a subprocess inside fresh PID, mount and network namespaces on Linux",
        "Ed25519 signer runs in a separate host-side process outside the guest's namespaces",
        "No guest network access: fresh network namespace with no route",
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
      sdk: true,
      cli: true,
      mcp: true,
      webhook: false,
    },
    sdkLanguages: ["Python"],
    lifecycle: {
      idleBilling: "idle_free",
      sessionLimit:
        "60 seconds per run by default, up to 3600 seconds, in runsealtech 0.6.8; freeze and resume is listed as coming with the hosted service.",
    },
    pricing: {
      model: ["Free Tier", "Subscription"],
      freeTier: true,
      pricingUrl: "https://runseal.tech/sandbox-pricing-compared",
      verifiedAt: "2026-12-17",
      costSummary:
        "Hobby is free with the first 25 sealed runs in your own workflow, no card; a 72-hour watched-record trial covers the first project's first 25 receipts. Paid plans are Starter $12/month (500 sealed runs a month, up to 25 monitored receipts), Pro $49/month (5,000 sealed runs a month, up to 10 collection pages and 500 monitored receipts; $490 for a year) and Eval $299/month (unlimited sealed runs, 10,000 monitored receipts, daily completeness re-checks). Paid tiers add the hosted watched record with daily re-verification; verifying receipts and the public registry are free at every tier, and the local runner ships as runsealtech 0.6.8. Receipts record per-run metering computed at $0.040 per vCPU-hour and $0.012 per GiB-hour.",
      billingUnit:
        "monthly subscription per plan; receipts record metering at $0.040 per vCPU-hour and $0.012 per GiB-hour",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "2 vCPU standard shape recorded in every receipt",
      maxRam: "4 GiB standard shape recorded in every receipt",
      storageLimit:
        "Outputs collected with hashes and sizes; content too large to carry is truncated and flagged in the receipt; no persistent disk between runs.",
      bootTime:
        "Not published; runs a local subprocess in fresh PID, mount and network namespaces rather than booting a VM.",
      networkIsolation:
        "Guest gets no network access at all: a fresh network namespace with nowhere for a socket to go, so packages cannot be installed mid-run and outputs cannot phone home. The egress policy and record are sealed into the receipt.",
      operatingSystems: ["Linux"],
    },
    overview:
      "Runseal is a local code-execution sandbox built for AI evals and agent runs, shipped as the Python package runsealtech 0.6.8. Each run executes Python or JavaScript in a subprocess inside fresh PID, mount and network namespaces on Linux and returns an AER-1 receipt that commits the code, inputs, environment fingerprint, outputs, egress record and metering under one output hash. An Ed25519 signer in a separate host-side process seals the receipt and chains it into a local transparency log; anyone can verify or replay it offline without an account. The guest has no network access, so tests and graders cannot fetch answers or install packages mid-run; sealed evals run the grader host-side after the guest finishes and bind the verdict into the receipt. An MCP server exposes run_code and verify_receipt over stdio, the CLI runs, verifies and replays files, and adapters cover promptfoo, Inspect, DeepEval and lm-eval-harness. The local runner is explicitly namespaces, not a microVM, and shares the host kernel; a Firecracker-backed hosted runner is listed as coming. Paid plans fund the hosted watched record that re-verifies enrolled receipts daily, while the first 25 runs are free.",
    keyFeatures: [
      "Verifiable AER-1 receipt on every run",
      "Ed25519 signer in a host-side process outside the guest's namespaces",
      "Offline verification and replay with a pinned signer key",
      "Python and JavaScript in fresh PID, mount and network namespaces on Linux",
      "No guest network access; egress record and policy hash sealed into the receipt",
      "Sealed evals run the grader host-side after the guest finishes",
      "Completeness proofs and a 12-case redteam corpus",
      "MCP server with run_code and verify_receipt tools over stdio",
      "Adapters for promptfoo, Inspect, DeepEval and lm-eval-harness",
      "GitHub Action CI gate and free receipt registry; hosted Firecracker runner marked coming",
      "runsealtech 0.6.8 needs Python 3.10+ on Linux; no TypeScript SDK or npm package yet",
    ],
    sampleCode: {
      language: "bash",
      filename: "runseal-quickstart.sh",
      code: `pip install runsealtech
python3 -m runseal run task.py --inputs '{"rows": 1200}' --out receipt.json
python3 -m runseal verify receipt.json
python3 -m runseal replay receipt.json`,
    },
    openSource: true,
    featured: false,
    rating: 3.5,
    status: "active",
    alternatives: ["e2b", "microsandbox", "sandswap"],
    relatedGuideIds: ["ai-agent-sandbox-guide", "sandbox-escapes-guide", "self-hosted-vs-cloud"],
    createdAt: "2026-12-17",
    updatedAt: "2026-12-17",
  },
];
